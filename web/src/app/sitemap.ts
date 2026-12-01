import type { MetadataRoute } from "next";
import { getCategories, getProducts } from "@/lib/catalog";
import { articles } from "@/content/journal";
import { absoluteUrl } from "@/lib/site";

/** Bump when content changes meaningfully. */
const UPDATED = "2026-12-01";

export default function sitemap(): MetadataRoute.Sitemap {
  const page = (path: string, priority: number, changeFrequency: "weekly" | "monthly" | "yearly" = "monthly", images?: string[]) => ({
    url: absoluteUrl(path),
    lastModified: UPDATED,
    changeFrequency,
    priority,
    ...(images ? { images: images.map((i) => absoluteUrl(i)) } : {}),
  });

  return [
    page("/", 1, "weekly", ["/images/pouch-family.webp", "/images/nuts-pile.webp"]),
    page("/shop", 0.9, "weekly"),
    ...getCategories().map((c) => page(`/shop/${c.slug}`, c.slug === "mixes" || c.slug === "gift-edition" ? 0.85 : 0.6, "weekly")),
    ...getProducts().map((p) => page(`/products/${p.slug}`, 0.9, "weekly", p.gallery.map((g) => g.src))),
    page("/about", 0.6),
    page("/journal", 0.6, "weekly"),
    ...articles.map((a) => ({ ...page(`/journal/${a.slug}`, 0.6, "monthly", [a.image.src]), lastModified: a.date })),
    page("/faq", 0.5),
    page("/shipping-and-returns", 0.4, "yearly"),
    page("/contact", 0.4, "yearly"),
    page("/privacy", 0.2, "yearly"),
    page("/terms", 0.2, "yearly"),
  ];
}
