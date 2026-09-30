// Invoices new Association members: reads confirmed signups from the MailerLite
// "Association members" group, creates the client and a tier invoice in
// InvoiceNinja, emails it (Stripe link included), and marks the subscriber with
// `invoiced_year` so nobody is billed twice.
//
// First invoices only. Anyone with an `invoiced_year` is skipped, so renewals
// never go out by accident; they are a separate decision. Imported members and
// signups without a tier (anything before the native form) are skipped too.
//
// It is a dry run unless told otherwise. `--live` needs `--only` (these emails)
// or `--all` (every eligible signup, for the scheduled workflow), and refuses to
// run at all if more than MAX_PER_RUN invoices would go out at once.
//
// Usage:
//   node scripts/invoice-members.mjs                                 dry run: print what would happen
//   node scripts/invoice-members.mjs --live --only a@x.org,b@y.org   invoice exactly these members
//   node scripts/invoice-members.mjs --live --all                    invoice every eligible signup
//
// Env (read from .env locally, secrets in CI): MAILERLITE_API_KEY,
// INVOICENINJA_URL, INVOICENINJA_TOKEN.

import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT_DIR = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
try {
  process.loadEnvFile(path.join(ROOT_DIR, ".env"));
} catch {
  // No .env: fall back to the process environment (GitHub Actions secrets).
}

const MEMBERS_GROUP = "152591363527935878"; // MailerLite "Association members"

// `member_type` as written by app/components/CMembershipSignup.vue, mapped to the
// InvoiceNinja product keys. Keep in sync with `code` in content/association.yml.
const TIER_PRODUCTS = {
  1: "Students COMPAS Association membership fee",
  2: "Natural Persons COMPAS Association membership fee",
  3: "Organizations COMPAS Association membership fee",
};
// The InvoiceNinja client custom field "Membership type" (custom_value2). These are
// its dropdown options verbatim, so the CFO can filter clients without MailerLite.
const TIER_LABELS = {
  1: "Student (CHF 10 / year)",
  2: "Natural Persons (CHF 100 / year)",
  3: "Organizations (CHF 1'000 / year)",
};
const ORGANIZATION_TIER = 3;
// A normal day brings a handful of signups. More than this in one run means
// something upstream changed (a bulk import, a field edited in MailerLite), and a
// person should look before anyone is billed.
const MAX_PER_RUN = 10;

const args = process.argv.slice(2);
const LIVE = args.includes("--live");
const ALL = args.includes("--all");
const onlyArg = args.includes("--only") ? args[args.indexOf("--only") + 1] : "";
const ONLY = new Set(
  (onlyArg || "")
    .split(",")
    .map((e) => e.trim().toLowerCase())
    .filter(Boolean),
);
const YEAR = new Date().getFullYear();

if (LIVE && ONLY.size === 0 && !ALL) {
  console.error("--live needs --only <emails> or --all. Refusing to guess who to invoice.");
  process.exit(1);
}
if (ALL && ONLY.size) {
  console.error("Pass --only or --all, not both.");
  process.exit(1);
}

const env = (name) => {
  const value = process.env[name];
  if (!value) {
    console.error(`Missing ${name}.`);
    process.exit(1);
  }
  return value;
};
const ML_KEY = env("MAILERLITE_API_KEY");
const IN_URL = env("INVOICENINJA_URL").replace(/\/$/, "");
const IN_TOKEN = env("INVOICENINJA_TOKEN");

async function request(url, init, label) {
  const res = await fetch(url, init);
  const text = await res.text();
  if (!res.ok) throw new Error(`${label} ${init?.method || "GET"} ${url} -> ${res.status}: ${text.slice(0, 300)}`);
  return text ? JSON.parse(text) : null;
}

const ml = (p, init = {}) =>
  request(
    `https://connect.mailerlite.com/api${p}`,
    {
      ...init,
      headers: {
        Authorization: `Bearer ${ML_KEY}`,
        "Content-Type": "application/json",
        Accept: "application/json",
      },
    },
    "MailerLite",
  );

const ninja = (p, init = {}) =>
  request(
    `${IN_URL}/api/v1${p}`,
    {
      ...init,
      headers: {
        "X-API-TOKEN": IN_TOKEN,
        "X-Requested-With": "XMLHttpRequest",
        "Content-Type": "application/json",
      },
    },
    "InvoiceNinja",
  );

async function confirmedSignups() {
  const out = [];
  let cursor = "";
  do {
    const page = await ml(
      `/groups/${MEMBERS_GROUP}/subscribers?filter[status]=active&limit=100${cursor ? `&cursor=${cursor}` : ""}`,
    );
    out.push(...page.data);
    cursor = page.meta?.next_cursor || "";
  } while (cursor);
  // Imported members predate the signup form and are billed by hand.
  return out.filter((s) => s.source !== "import");
}

let countries;
async function countryId(name) {
  if (!name) return undefined;
  countries ??= (await ninja("/statics")).countries;
  const needle = name.trim().toLowerCase();
  const hit = countries.find((c) =>
    [c.name, c.full_name, c.iso_3166_2, c.iso_3166_3].some((v) => v && v.toLowerCase() === needle),
  );
  return hit ? String(hit.id) : undefined;
}

// House convention in InvoiceNinja: individuals get an empty client name (the
// contact's name shows instead) with their affiliation in custom_value1
// ("Organization"); organizations are named after themselves.
async function findOrPlanClient(sub) {
  const f = sub.fields;
  const tier = Number(f.member_type);
  const existing = (await ninja(`/clients?email=${encodeURIComponent(sub.email)}&per_page=5`)).data.filter(
    (c) => !c.is_deleted,
  );
  if (existing.length) return { client: existing[0], create: null };
  return {
    client: null,
    create: {
      name: tier === ORGANIZATION_TIER ? f.company || "" : "",
      custom_value1: f.company || "",
      custom_value2: TIER_LABELS[tier],
      address1: f.address || "",
      address2: f.address_line_2 || "",
      city: f.city || "",
      state: f.state || "",
      postal_code: f.z_i_p || "",
      country_id: await countryId(f.country),
      contacts: [{ first_name: f.name || "", last_name: f.last_name || "", email: sub.email, send_email: true }],
    },
  };
}

async function alreadyInvoiced(clientId, productKey) {
  const invoices = (await ninja(`/invoices?client_id=${clientId}&per_page=100`)).data;
  return invoices.find(
    (i) =>
      !i.is_deleted && i.date?.startsWith(String(YEAR)) && i.line_items.some((l) => l.product_key === productKey),
  );
}

async function plan(sub, productByKey) {
  const f = sub.fields;
  const email = sub.email.toLowerCase();
  const tier = Number(f.member_type);
  const product = productByKey[TIER_PRODUCTS[tier]];

  if (f.invoiced_year) return { skip: `already invoiced (${f.invoiced_year})` };
  if (!product) return { skip: `member_type is ${JSON.stringify(f.member_type)}, not 1/2/3` };
  if (ONLY.size && !ONLY.has(email)) return { skip: "not in --only" };

  const { client, create } = await findOrPlanClient(sub);
  if (client) {
    const dup = await alreadyInvoiced(client.id, product.product_key);
    if (dup) return { skip: `invoice ${dup.number} already covers ${YEAR}` };
  }
  const label = TIER_LABELS[tier];
  const fixLabel = !!client && client.custom_value2 !== label;
  const notes = [];
  if (create && f.country && !create.country_id) notes.push(`country "${f.country}" not matched`);
  const who = client
    ? `existing client ${client.id}${fixLabel ? ` (membership type "${client.custom_value2}" -> "${label}")` : ""}`
    : `new client "${create.name || `${f.name} ${f.last_name}`}" (${label})`;
  return { sub, product, client, create, label, fixLabel, who, notes };
}

async function invoice({ sub, product, client, create, label, fixLabel }) {
  const clientId = client ? client.id : (await ninja("/clients", { method: "POST", body: JSON.stringify(create) })).data.id;
  if (fixLabel) await ninja(`/clients/${clientId}`, { method: "PUT", body: JSON.stringify({ custom_value2: label }) });
  const created = (
    await ninja("/invoices?send_email=true", {
      method: "POST",
      body: JSON.stringify({
        client_id: clientId,
        line_items: [{ product_key: product.product_key, notes: product.notes, cost: product.price, quantity: 1 }],
      }),
    })
  ).data;
  // If this write fails, the next run still skips them: alreadyInvoiced() finds
  // the invoice in InvoiceNinja.
  await ml(`/subscribers/${sub.id}`, { method: "PUT", body: JSON.stringify({ fields: { invoiced_year: YEAR } }) });
  return created;
}

async function main() {
  const products = (await ninja("/products?per_page=100")).data;
  const productByKey = Object.fromEntries(products.map((p) => [p.product_key, p]));
  for (const key of Object.values(TIER_PRODUCTS)) {
    if (!productByKey[key]) throw new Error(`InvoiceNinja has no product "${key}".`);
  }

  const signups = await confirmedSignups();
  console.log(`${LIVE ? "LIVE" : "DRY RUN"} · ${YEAR} · ${signups.length} confirmed form signup(s)\n`);

  const todo = [];
  let failed = 0;
  for (const sub of signups) {
    const tag = `- ${sub.email.toLowerCase()}`;
    try {
      const p = await plan(sub, productByKey);
      if (p.skip) {
        console.log(`${tag}: skip, ${p.skip}`);
        continue;
      }
      for (const note of p.notes) console.log(`${tag}: note, ${note}`);
      console.log(`${tag}: ${LIVE ? "will" : "would"} invoice ${p.product.product_key} (${p.product.price}) to ${p.who}`);
      todo.push(p);
    } catch (err) {
      failed++;
      console.error(`${tag}: FAILED to plan: ${err.message}`);
    }
  }

  if (LIVE && todo.length > MAX_PER_RUN) {
    throw new Error(`${todo.length} invoices planned, over the limit of ${MAX_PER_RUN}. Nothing was sent; check the list above.`);
  }

  console.log(`\n${todo.length} to invoice${LIVE ? "" : " (dry run, nothing sent)"}.`);
  if (LIVE) {
    for (const p of todo) {
      const tag = `- ${p.sub.email.toLowerCase()}`;
      try {
        const created = await invoice(p);
        console.log(`${tag}: invoiced ${created.number}, emailed, invoiced_year=${YEAR}`);
      } catch (err) {
        failed++;
        console.error(`${tag}: FAILED: ${err.message}`);
      }
    }
  }
  if (failed) throw new Error(`${failed} member(s) failed. See above.`);
}

main().catch((err) => {
  console.error(err.message);
  process.exit(1);
});
