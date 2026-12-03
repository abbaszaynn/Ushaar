<p align="center">
  <img src="src/app/opengraph-image.jpg" alt="USHAR, Pure from the peaks: almonds, walnuts and nuts falling onto a pile" width="100%" />
</p>

# Ushar: dry fruits from Gilgit-Baltistan

**Live site:** [ushaar-beta.vercel.app](https://ushaar-beta.vercel.app)

Online store for **Ushar**, a dry-fruit brand from Gilgit-Baltistan, Pakistan. It sells peanuts, badam (almonds), akhrot
(walnuts) and khubani (dried apricots), as mixes, single fruits and gift boxes, with **cash on delivery across Pakistan**.
In Shina, the language of Gilgit, *ushar* is the handful of dry fruits shared at home.

The site has no database and no payment gateway. Every page is prerendered. Orders go through one hardened API route
to a Google Sheet the shop owner controls.

| Home | Product | Bag | Checkout (mobile) |
|---|---|---|---|
| ![Home page](docs/screenshots/home.jpg) | ![Product page with size options](docs/screenshots/product.jpg) | ![Cart drawer with free-delivery progress](docs/screenshots/cart.jpg) | <img src="docs/screenshots/checkout-mobile.jpg" alt="Mobile checkout form" width="160" /> |

## Features

- **Shop**: categories (mixes, gift edition, badam, akhrot, khubani, peanuts) and product pages with size variants,
  price per kg and an image gallery.
- **Bag**: slide-out cart saved in `localStorage`, quantity controls and a free-delivery progress bar.
- **Cash-on-delivery checkout**: Pakistani mobile-number validation. The server re-prices every order from the catalog
  and sends it to a signed webhook.
- **Orders in Google Sheets**: an Apps Script receiver ([setup guide](integrations/google-sheets/SETUP.md)) adds each
  order as a row with a status dropdown, a one-click WhatsApp link to the customer and an optional email alert.
- **Journal**: short articles (what *ushar* means, keeping dry fruits fresh, how much to eat a day), added from a
  single content file.
- **SEO**: per-page metadata, JSON-LD (Organization, Product, FAQ, Breadcrumb, Article), `sitemap.xml`, `robots.txt`,
  Open Graph image and a web app manifest.
- **Content pages**: about, FAQ, contact, shipping and returns, privacy, terms.
- **Accessible, mobile-first UI**: skip link, labelled controls, live status messages for cart updates.

## Tech stack

Next.js 16 (App Router, static prerendering) · React 19 · TypeScript · Tailwind CSS 4 · Zod · Google Apps Script ·
Vercel

## How orders flow

```
Customer ──▶ /checkout (static page)
                │  POST JSON
                ▼
          /api/orders  ── same-origin check, 8 KB cap, Zod schema, bot traps, per-IP rate limit
                │         re-prices every item from src/lib/catalog.ts (client prices are ignored)
                │  HMAC-SHA256 signed
                ▼
          Google Apps Script web app ──▶ "Orders" sheet (+ optional email alert)
```

## Run it

Requires Node.js 20+.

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
| `ORDER_WEBHOOK_SECRET` | Signs each order (HMAC-SHA256) so the receiver rejects fakes. Required for the Google Sheet. |
| `GOOGLE_SITE_VERIFICATION` | Search Console verification code. |

Then confirm the placeholders in code:

- **Prices and sizes**: `src/lib/catalog.ts` (the single source of truth; the server re-prices every order from here).
- **Delivery fee, free-delivery threshold, delivery time**: `src/lib/site.ts`.
- **Return policy days**: `src/lib/schema.ts` and `src/app/shipping-and-returns/page.tsx`.

## Where things live

```
src/app/                  routes: shop, products, journal, checkout, legal pages, sitemap, robots, manifest
src/app/api/orders        order endpoint
src/lib/catalog.ts        products, variants, categories, images
src/lib/site.ts           brand settings, contact, shipping
src/lib/schema.ts         JSON-LD structured data (Organization, Product, FAQ, Breadcrumb, Article)
src/lib/order-schema.ts   Zod schema for incoming orders
src/lib/rate-limit.ts     per-IP rate limiter
src/content/journal.ts    journal articles
src/components/cart       cart store (localStorage), drawer, provider
integrations/google-sheets  order receiver for Google Sheets (see SETUP.md there)
brand/                    original brand kit images and the design-direction options page (not served by the site)
docs/screenshots/         images used in this README
```

To add a journal article, add an entry to `src/content/journal.ts`. It appears in the journal, sitemap and structured
data automatically.

## Security

- Strict security headers (CSP, HSTS preload, frame blocking, nosniff, COOP/CORP, Permissions-Policy) in `next.config.ts`.
- Subresource Integrity hashes on every script file.
- Order API: same-origin check, JSON only, 8 KB body cap, strict schema (unknown fields rejected), Pakistani mobile validation,
  honeypot and timing bot traps (silently dropped), per-IP rate limit, server-side re-pricing (client prices are ignored).
- The rate limiter is in memory. On a multi-instance host, also enable your platform firewall's rate limiting
  (e.g. Vercel Firewall or Cloudflare) on `/api/orders`.
- Order fields (such as notes) are stored as the customer typed them. Whatever displays orders must escape HTML.
