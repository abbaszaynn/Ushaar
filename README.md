# Ushar website

The Ushar online store: dry fruits from Gilgit-Baltistan, cash on delivery across Pakistan.
Built with Next.js 16 (App Router), React 19, Tailwind CSS 4 and TypeScript.

## Run it

```bash
npm install
npm run dev          # http://localhost:3000
npm run build        # production build (every page is prerendered)
npm start            # serve the production build
```

## Before going live

Copy `.env.example` to `.env.local` (or set the same keys in your hosting dashboard) and fill in:

| Setting | Why |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Your real domain. Used in canonical URLs, sitemap and structured data. |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | Digits only, e.g. `923001234567`. WhatsApp buttons stay hidden until set. |
| `ORDER_WEBHOOK_URL` | Where each order is sent. Set up the Google Sheet receiver with [integrations/google-sheets/SETUP.md](integrations/google-sheets/SETUP.md) (any JSON webhook also works). **In production the checkout refuses orders while this is missing**, so nothing is lost silently. |
| `ORDER_WEBHOOK_SECRET` | Signs each order (HMAC-SHA256) so the receiver rejects fakes. Required for the Google Sheet. A fresh one is already in `.env.local`. |
| `GOOGLE_SITE_VERIFICATION` | Search Console verification code. |

Then confirm the placeholders in code:

- **Prices and sizes**: `src/lib/catalog.ts` (the single source of truth; the server re-prices every order from here).
- **Delivery fee, free-delivery threshold, delivery time**: `src/lib/site.ts`.
- **Return policy days**: `src/lib/schema.ts` and `src/app/shipping-and-returns/page.tsx`.

## Where things live

```
src/lib/catalog.ts        products, variants, categories, images
src/lib/site.ts           brand settings, contact, shipping
src/lib/schema.ts         JSON-LD structured data (Organization, Product, FAQ, Breadcrumb, Article)
src/content/journal.ts    journal articles
src/app/api/orders        order endpoint
src/components/cart       cart store (localStorage), drawer, provider
integrations/google-sheets  order receiver for Google Sheets (see SETUP.md there)
brand/                    original brand kit images and the design-direction options page (not served by the site)
```

To add a journal article, add an entry to `src/content/journal.ts`; it appears in the journal, sitemap and structured data automatically.

## Security

- Strict security headers (CSP, HSTS preload, frame blocking, nosniff, COOP/CORP, Permissions-Policy) in `next.config.ts`.
- Subresource Integrity hashes on every script file.
- Order API: same-origin check, JSON only, 8 KB body cap, strict schema (unknown fields rejected), Pakistani mobile validation,
  honeypot and timing bot traps (silently dropped), per-IP rate limit, server-side re-pricing (client prices are ignored).
- The rate limiter is in memory. On a multi-instance host, also enable your platform firewall's rate limiting
  (e.g. Vercel Firewall or Cloudflare) on `/api/orders`.
- Order fields (such as notes) are stored as the customer typed them. Whatever displays orders must escape HTML.
