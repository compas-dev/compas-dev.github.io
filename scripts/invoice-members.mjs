// Invoices new Association members: reads confirmed signups from the MailerLite
// "Association members" group, creates the client and a tier invoice in
// InvoiceNinja, emails it (Stripe link included), and marks the subscriber with
// `invoiced_year` so nobody is billed twice.
//
// First invoices only. Anyone with an `invoiced_year` is skipped, so renewals
// never go out by accident; they are a separate decision. Subscribers without a
// tier (the imported founding members, anything before the native form) are
// skipped too. An imported member who signs up again through the form gets a tier
// and is invoiced.
//
// The Actions log of this public repo is public: emails are masked in CI.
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
// INVOICENINJA_URL, INVOICENINJA_TOKEN. Optional: STRIPE_KEY, which adds a
// "Pay online" link to each invoice (scripts/stripe-links.mjs).

import path from "node:path";
import { fileURLToPath } from "node:url";
import { payLink } from "./stripe-links.mjs";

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
// The membership year being billed. Whoever joins in the last days of December pays
// for the coming year, not for the few days left of this one.
const now = new Date();
const YEAR = now.getFullYear() + (now.getMonth() === 11 && now.getDate() >= 28 ? 1 : 0);
// Renewals go out by hand around the same days, dated this year. Anyone invoiced this
// recently is skipped, so nobody gets two membership invoices in a row.
const RECENT_DAYS = 60;
const RECENT_SINCE = new Date(now.getTime() - RECENT_DAYS * 86400000).toISOString().slice(0, 10);
const DRAFT = "1"; // InvoiceNinja invoice status_id
const CANCELLED = "5";
const PAYMENT_DAYS = 30; // matches the terms printed on the invoice
const SWITZERLAND = "756"; // InvoiceNinja country_id; TWINT only works for payers in Switzerland
// InvoiceNinja and MailerLite errors can echo an address back, so mask any email.
const mask = (text) =>
  process.env.CI ? String(text).replace(/([^\s@"'<>(),:;/=]{1,2})[^\s@"'<>(),:;/=]*(@|%40)[^\s"'<>(),:;/&]+/g, "$1***$2***") : String(text);
const log = (text) => console.log(mask(text));
const logError = (text) => console.error(mask(text));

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
  // Only the signup form writes `member_type`. Do not filter on `source`: it keeps
  // the subscriber's first origin, so a lapsed imported member who joins again
  // through the form would be dropped without a trace.
  return out.filter((s) => s.fields.member_type);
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
      !i.is_deleted &&
      i.status_id !== CANCELLED &&
      (i.date?.startsWith(String(YEAR)) || i.date >= RECENT_SINCE) &&
      i.line_items.some((l) => l.product_key === productKey),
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
    if (dup && String(dup.status_id) === DRAFT)
      return { skip: `invoice ${dup.number} is still a DRAFT and was never sent; send or delete it in InvoiceNinja`, stuck: true };
    if (dup) return { skip: `invoice ${dup.number} dated ${dup.date} already covers this member` };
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
  const dueDate = new Date(Date.now() + PAYMENT_DAYS * 86400000).toISOString().slice(0, 10);
  const draft = (
    await ninja("/invoices", {
      method: "POST",
      body: JSON.stringify({
        client_id: clientId,
        due_date: dueDate, // the email prints it, and a draft without one shows a blank
        line_items: [{ product_key: product.product_key, notes: `Membership year ${YEAR}`, cost: product.price, quantity: 1 }],
      }),
    })
  ).data;
  // The invoice email prints custom field 1 ($invoice.custom1). Do not use the
  // public notes: they replace the invoice number in the Swiss QR-bill. If the link
  // can't be created, the invoice still goes out: card and QR-bill work.
  // Organizations get no TWINT because Stripe offers it for consumer payments only.
  let custom_value1 = "";
  const country = String((client || create).country_id || "");
  const twint = country === SWITZERLAND && label !== TIER_LABELS[ORGANIZATION_TIER];
  if (process.env.STRIPE_KEY) {
    try {
      custom_value1 = `<a href="${await payLink(draft, { twint })}">Pay online with ${twint ? "TWINT, card" : "card"}, Apple Pay or Google Pay</a>`;
    } catch (err) {
      logError(`- invoice ${draft.number}: no payment link: ${err.message}`);
    }
  }
  const created = (
    await ninja(`/invoices/${draft.id}?send_email=true`, { method: "PUT", body: JSON.stringify({ ...draft, custom_value1 }) })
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
  let stuck = 0;
  for (const sub of signups) {
    const tag = `- ${sub.email.toLowerCase()}`;
    try {
      const p = await plan(sub, productByKey);
      if (p.skip) {
        if (p.stuck) stuck++;
        log(`${tag}: skip, ${p.skip}`);
        continue;
      }
      for (const note of p.notes) log(`${tag}: note, ${note}`);
      log(`${tag}: ${LIVE ? "will" : "would"} invoice ${p.product.product_key} (${p.product.price}) to ${p.who}`);
      todo.push(p);
    } catch (err) {
      failed++;
      logError(`${tag}: FAILED to plan: ${err.message}`);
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
        log(`${tag}: invoiced ${created.number}, emailed, invoiced_year=${YEAR}`);
      } catch (err) {
        failed++;
        logError(`${tag}: FAILED: ${err.message}`);
      }
    }
  }
  if (stuck && process.env.GITHUB_ACTIONS)
    console.log(`::warning::${stuck} signup(s) blocked by an unsent draft invoice. See the log.`);
  if (failed) throw new Error(`${failed} member(s) failed. See above.`);
}

main().catch((err) => {
  logError(err.message);
  process.exit(1);
});
