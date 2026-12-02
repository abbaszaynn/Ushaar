/**
 * Site-wide configuration. Values that differ per environment come from env vars
 * so nothing secret or business-specific is hard-coded.
 */

function cleanUrl(raw: string | undefined, fallback: string): string {
  try {
    const url = new URL(raw ?? fallback);
    return url.origin;
  } catch {
    return fallback;
  }
}

/** Digits only, international format without "+", e.g. 923001234567. */
function cleanWhatsApp(raw: string | undefined): string | null {
  if (!raw) return null;
  const digits = raw.replace(/\D/g, "");
  return /^92\d{10}$/.test(digits) ? digits : null;
}

export const site = {
  name: "Ushar",
  legalName: "Ushar",
  tagline: "Pure from the peaks",
  description:
    "Ushar is the Shina word for the handful of dry fruits shared at home. Peanuts, badam, akhrot and khubani from growers in Gilgit-Baltistan, sun-dried and hand-packed in Gilgit. Cash on delivery across Pakistan.",
  url: cleanUrl(process.env.NEXT_PUBLIC_SITE_URL, "https://ushar.pk"),
  locale: "en_PK",
  /** Set NEXT_PUBLIC_WHATSAPP_NUMBER (e.g. 923001234567). WhatsApp links are hidden until it is set. */
  whatsapp: cleanWhatsApp(process.env.NEXT_PUBLIC_WHATSAPP_NUMBER),
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? null,
  address: {
    locality: "Gilgit",
    region: "Gilgit-Baltistan",
    country: "PK",
  },
  social: {
    instagram: process.env.NEXT_PUBLIC_INSTAGRAM_URL ?? null,
    facebook: process.env.NEXT_PUBLIC_FACEBOOK_URL ?? null,
    tiktok: process.env.NEXT_PUBLIC_TIKTOK_URL ?? null,
  },
  /**
   * Delivery pricing. PLACEHOLDER values: confirm with the Ushar team before launch.
   */
  shipping: {
    flatFee: 250,
    freeOver: 3000,
    days: "3 to 5 working days",
  },
} as const;

export function whatsappLink(text: string): string | null {
  if (!site.whatsapp) return null;
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
}

export function absoluteUrl(path = "/"): string {
  return new URL(path, site.url).toString();
}
