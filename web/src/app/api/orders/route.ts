import { createHmac, randomBytes } from "node:crypto";
import { NextResponse, type NextRequest } from "next/server";
import { getVariant } from "@/lib/catalog";
import { orderSchema } from "@/lib/order-schema";
import { clientIp, rateLimit } from "@/lib/rate-limit";
import { site, whatsappLink } from "@/lib/site";
import { formatPrice, formatWeight } from "@/lib/format";

const MAX_BODY_BYTES = 8 * 1024;

function reply(status: number, body: Record<string, unknown>, headers?: Record<string, string>) {
  return NextResponse.json(body, { status, headers: { "Cache-Control": "no-store", ...headers } });
}

function orderRef() {
  // e.g. USH-7K3QX9 (no 0/O/1/I to avoid misreading over the phone)
  const alphabet = "23456789ABCDEFGHJKLMNPQRSTUVWXYZ";
  const bytes = randomBytes(6);
  return `USH-${Array.from(bytes, (b) => alphabet[b % alphabet.length]).join("")}`;
}

/** Allow same-origin requests only (blocks cross-site form posts / CSRF). */
function sameOrigin(req: NextRequest): boolean {
  const origin = req.headers.get("origin");
  if (!origin) return false;
  const host = req.headers.get("x-forwarded-host") ?? req.headers.get("host");
  try {
    const o = new URL(origin);
    return o.host === host || o.origin === site.url;
  } catch {
    return false;
  }
}

export async function POST(req: NextRequest) {
  if (!sameOrigin(req)) return reply(403, { error: "Forbidden." });
  if (!req.headers.get("content-type")?.startsWith("application/json")) {
    return reply(415, { error: "Unsupported request." });
  }

  const limit = rateLimit(`order:${clientIp(req.headers)}`, 10, 10 * 60_000);
  if (!limit.ok) {
    return reply(
      429,
      { error: "Too many orders from this connection. Please wait a few minutes and try again." },
      { "Retry-After": String(limit.retryAfter) },
    );
  }

  const declared = Number(req.headers.get("content-length") ?? 0);
  if (declared > MAX_BODY_BYTES) return reply(413, { error: "Request too large." });
  const raw = await req.text();
  if (raw.length > MAX_BODY_BYTES) return reply(413, { error: "Request too large." });

  let json: unknown;
  try {
    json = JSON.parse(raw);
  } catch {
    return reply(400, { error: "Invalid request." });
  }

  const parsed = orderSchema.safeParse(json);
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0] ?? "form");
      if (!fieldErrors[key] && key !== "website" && key !== "elapsed") fieldErrors[key] = issue.message;
    }
    return reply(422, { error: "Please check the highlighted fields.", fieldErrors });
  }
  const order = parsed.data;

  // Bot traps: filled honeypot or a form submitted faster than a person can type.
  if (order.website || order.elapsed < 2500) {
    return reply(200, { ok: true, ref: orderRef() }); // pretend success, store nothing
  }

  // Re-price every line from the catalogue. Prices from the browser are never used.
  const lines = [];
  for (const item of order.items) {
    const found = getVariant(item.sku);
    if (!found || found.product.status !== "available" || !found.variant.inStock) {
      return reply(409, { error: "One of the items in your bag is no longer available. Please review your bag." });
    }
    lines.push({
      sku: item.sku,
      name: found.product.name,
      size: `${found.variant.label} ${formatWeight(found.variant.grams)}`,
      qty: item.qty,
      unitPrice: found.variant.price,
      total: found.variant.price * item.qty,
    });
  }
  const subtotal = lines.reduce((n, l) => n + l.total, 0);
  const delivery = subtotal >= site.shipping.freeOver ? 0 : site.shipping.flatFee;
  const ref = orderRef();

  const record = {
    ref,
    createdAt: new Date().toISOString(),
    payment: "cash_on_delivery",
    customer: { name: order.name, phone: order.phone, email: order.email ?? null, city: order.city, address: order.address },
    notes: order.notes ?? null,
    lines,
    subtotal,
    delivery,
    total: subtotal + delivery,
    currency: "PKR",
  };

  const delivered = await deliverOrder(record);
  if (!delivered) {
    return reply(503, {
      error: "We couldn't place your order just now. Please try again in a minute, or message us on WhatsApp.",
      whatsapp: whatsappLink(`Assalam o alaikum Ushar, I tried to order on the website but it didn't go through.`),
    });
  }

  return reply(201, {
    ok: true,
    ref,
    total: record.total,
    whatsapp: whatsappLink(
      `Assalam o alaikum Ushar, I just placed order ${ref} for ${formatPrice(record.total)} (cash on delivery).`,
    ),
  });
}

/**
 * Sends the order to the shop's back office.
 * Set ORDER_WEBHOOK_URL (the Google Sheets receiver in integrations/google-sheets, Make, Zapier, n8n, or your own server).
 * When ORDER_WEBHOOK_SECRET is set, the body is signed with HMAC-SHA256 so the receiver can verify the order
 * really came from this site: in the X-Ushar-Signature header, and as the `sig` query parameter for receivers
 * that cannot read headers (Google Apps Script).
 */
async function deliverOrder(record: Record<string, unknown>): Promise<boolean> {
  const configured = process.env.ORDER_WEBHOOK_URL;
  if (!configured) {
    if (process.env.NODE_ENV !== "production") {
      console.info("[orders] ORDER_WEBHOOK_URL not set; order logged only in development:", record.ref);
      return true;
    }
    console.error("[orders] ORDER_WEBHOOK_URL is not configured; refusing to accept orders that would be lost.");
    return false;
  }

  let url: URL;
  try {
    url = new URL(configured);
  } catch {
    console.error("[orders] ORDER_WEBHOOK_URL is not a valid URL.");
    return false;
  }
  const body = JSON.stringify(record);
  const headers: Record<string, string> = { "Content-Type": "application/json", "User-Agent": "ushar-orders/1.0" };
  const secret = process.env.ORDER_WEBHOOK_SECRET;
  if (secret) {
    const sig = createHmac("sha256", secret).update(body).digest("hex");
    headers["X-Ushar-Signature"] = `sha256=${sig}`;
    url.searchParams.set("sig", sig);
  }
  // Apps Script answers 200 even when the script fails, so only an explicit {"ok":true} counts there.
  const needsAck = url.hostname === "script.google.com";

  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      const res = await fetch(url, { method: "POST", headers, body, signal: AbortSignal.timeout(12_000), cache: "no-store" });
      if (!res.ok) {
        console.error(`[orders] webhook responded ${res.status} for ${record.ref}`);
        continue;
      }
      const ack = await readAck(res);
      if (ack === true || (ack === null && !needsAck)) return true;
      console.error(`[orders] webhook did not confirm ${record.ref}${ack === false ? " (receiver rejected it)" : ""}`);
    } catch (err) {
      console.error(`[orders] webhook failed for ${record.ref}:`, (err as Error).name);
    }
  }
  return false;
}

/** true / false when the receiver answers JSON with an `ok` flag, null when it says nothing either way. */
async function readAck(res: Response): Promise<boolean | null> {
  try {
    const data: unknown = JSON.parse((await res.text()).slice(0, 4096));
    if (data && typeof data === "object" && "ok" in data && typeof data.ok === "boolean") return data.ok;
  } catch {
    // not JSON: fine for generic receivers
  }
  return null;
}

export function GET() {
  return reply(405, { error: "Method not allowed." }, { Allow: "POST" });
}
