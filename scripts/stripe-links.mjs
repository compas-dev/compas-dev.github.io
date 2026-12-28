// "Pay online" links for membership invoices, through Stripe Payment Links.
// InvoiceNinja's own Stripe page has no TWINT, and offers Apple Pay only in Safari.
// So each invoice gets its own link, and this script records the payment in
// InvoiceNinja afterwards.
//
// Links have no payment limit: a cancelled attempt must never lock a member out.
// The hourly run closes the link of every settled invoice. If someone pays twice
// before that, the second payment is reported, once, so it can be refunded.
//
//   payLink(invoice, { twint })     creates the link; used by scripts/invoice-members.mjs
//   node scripts/stripe-links.mjs   hourly: records payments in InvoiceNinja, and closes
//                                   the links of invoices that are paid or cancelled
//   add --dry-run                   prints what would happen
//
// The Actions log of this public repo is public: print invoice numbers only.
//
// Env: STRIPE_KEY (restricted key: write Products, Prices, Payment Links; read
// Checkout Sessions), INVOICENINJA_URL, INVOICENINJA_TOKEN.

import path from "node:path";
import { fileURLToPath } from "node:url";

const SELF = fileURLToPath(import.meta.url);
try {
  process.loadEnvFile(path.join(path.dirname(SELF), "..", ".env"));
} catch {
  // No .env: use the process environment (GitHub Actions secrets).
}

const STRIPE_API = process.env.STRIPE_API || "https://api.stripe.com/v1"; // overridden in tests
const LOOKBACK_DAYS = 60;
const PAYMENT_TYPE = "38"; // "Hosted Page" in InvoiceNinja, which has no TWINT type
const SENT = "2";
const PARTIAL = "3";

async function request(label, url, init) {
  const res = await fetch(url, init);
  const text = await res.text();
  if (!res.ok) throw new Error(`${label} ${init.method || "GET"} ${new URL(url).pathname} -> ${res.status}: ${text.slice(0, 300)}`);
  return text ? JSON.parse(text) : null;
}

const stripe = (p, form, idempotencyKey) =>
  request("Stripe", `${STRIPE_API}${p}`, {
    method: form ? "POST" : "GET",
    headers: {
      Authorization: `Bearer ${process.env.STRIPE_KEY}`,
      ...(idempotencyKey ? { "Idempotency-Key": idempotencyKey } : {}),
    },
    body: form ? new URLSearchParams(form) : undefined,
  });

const ninja = (p, body) =>
  request("InvoiceNinja", `${process.env.INVOICENINJA_URL.replace(/\/$/, "")}/api/v1${p}`, {
    method: body ? "POST" : "GET",
    headers: {
      "X-API-TOKEN": process.env.INVOICENINJA_TOKEN,
      "X-Requested-With": "XMLHttpRequest",
      "Content-Type": "application/json",
    },
    body: body ? JSON.stringify(body) : undefined,
  });

async function stripeList(p) {
  const out = [];
  let after = "";
  for (;;) {
    const page = await stripe(`${p}&limit=100${after ? `&starting_after=${after}` : ""}`);
    out.push(...page.data);
    if (!page.has_more) return out;
    after = page.data.at(-1).id;
  }
}

export async function payLink({ id, number, amount }, { twint }) {
  const cents = String(Math.round(Number(amount) * 100));
  const price = await stripe(
    "/prices",
    {
      currency: "chf",
      unit_amount: cents,
      "product_data[name]": `COMPAS Association membership, invoice ${number}`,
    },
    `pay-price-${id}-${cents}`,
  );
  const link = await stripe(
    "/payment_links",
    {
      "line_items[0][price]": price.id,
      "line_items[0][quantity]": "1",
      // "card" includes Apple Pay and Google Pay on devices that support them.
      "payment_method_types[0]": "card",
      ...(twint ? { "payment_method_types[1]": "twint" } : {}),
      "metadata[invoice_id]": id,
      "metadata[invoice_number]": number,
      "payment_intent_data[description]": `COMPAS Association invoice ${number}`,
      inactive_message: "This invoice is already settled. Questions: association@compas.dev",
    },
    `pay-link-${id}-${cents}`,
  );
  return link.url;
}

async function recordPayments(dryRun) {
  const since = Math.floor(Date.now() / 1000) - LOOKBACK_DAYS * 86400;
  const sessions = (await stripeList(`/checkout/sessions?status=complete&created[gte]=${since}`)).filter(
    (s) => s.metadata?.invoice_id && s.payment_status === "paid",
  );
  let problems = 0;
  for (const s of sessions) {
    const { invoice_id: id, invoice_number: number } = s.metadata;
    try {
      const { data: invoice } = await ninja(`/invoices/${id}?include=payments`);
      if ((invoice.payments || []).some((p) => p.transaction_reference === s.payment_intent)) continue;
      const amount = s.amount_total / 100;
      const open = [SENT, PARTIAL].includes(String(invoice.status_id)) && !invoice.is_deleted;
      if (!open || s.currency !== "chf" || amount > Number(invoice.balance)) {
        // Remembered on the link, so the hourly run fails once per payment, not forever.
        const seen = `reported_${s.payment_intent.slice(-24)}`;
        const link = await stripe(`/payment_links/${s.payment_link}`);
        if (link.metadata?.[seen]) continue;
        problems++;
        console.error(`- ${number}: online payment of ${amount} received, but the open balance is ${invoice.balance}. Refund or book it by hand.`);
        if (!dryRun) await stripe(`/payment_links/${s.payment_link}`, { [`metadata[${seen}]`]: "1" });
        continue;
      }
      if (!dryRun)
        await ninja("/payments?email_receipt=true", {
          client_id: invoice.client_id,
          amount,
          date: new Date(s.created * 1000).toISOString().slice(0, 10),
          type_id: PAYMENT_TYPE,
          transaction_reference: s.payment_intent,
          idempotency_key: s.payment_intent, // InvoiceNinja rejects a second payment with the same key
          private_notes: "Paid through a Stripe payment link",
          invoices: [{ invoice_id: id, amount }],
        });
      console.log(`- ${number}: ${dryRun ? "would record" : "recorded"} online payment of ${amount}`);
    } catch (err) {
      problems++;
      console.error(`- ${number}: FAILED: ${err.message}`);
    }
  }
  return problems;
}

async function closeSettledLinks(dryRun) {
  let problems = 0;
  for (const link of await stripeList("/payment_links?active=true")) {
    const { invoice_id: id, invoice_number: number } = link.metadata || {};
    if (!id) continue;
    try {
      const { data: invoice } = await ninja(`/invoices/${id}`);
      const settled = invoice.is_deleted || !["1", SENT, PARTIAL].includes(String(invoice.status_id));
      if (!settled) continue;
      if (!dryRun) await stripe(`/payment_links/${link.id}`, { active: "false" });
      console.log(`- ${number}: ${dryRun ? "would close" : "closed"} its payment link, the invoice is settled`);
    } catch (err) {
      problems++;
      console.error(`- ${number}: FAILED to check its link: ${err.message}`);
    }
  }
  return problems;
}

if (process.argv[1] && path.resolve(process.argv[1]) === SELF) {
  if (!process.env.STRIPE_KEY) {
    console.log("STRIPE_KEY is not set, so payment links are off.");
  } else {
    const dryRun = process.argv.includes("--dry-run");
    const problems = (await recordPayments(dryRun)) + (await closeSettledLinks(dryRun));
    console.log(`Payment link check done, ${problems} problem(s).`);
    if (problems) process.exitCode = 1;
  }
}
