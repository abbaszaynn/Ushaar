import type { Metadata } from "next";
import { CategoryTile } from "@/components/category-tile";
import { ProductCard } from "@/components/product/product-card";
import { PageHeader } from "@/components/ui";
import { getCategories, getProducts } from "@/lib/catalog";

export const metadata: Metadata = {
  title: "Shop Dry Fruits Online in Pakistan",
  description:
    "Shop Ushar dry fruits from Gilgit-Baltistan: the Classic Mix of peanuts, badam, akhrot and khubani, the premium tin and the gift edition box. Cash on delivery across Pakistan.",
  alternates: { canonical: "/shop" },
};

export default function ShopPage() {
  const products = getProducts();
  const cats = getCategories().filter((c) => ["badam", "akhrot", "khubani", "peanuts"].includes(c.slug));
  return (
    <>
      <PageHeader
        eyebrow="Shop"
        title="Dry fruits from Gilgit-Baltistan"
        intro="Every Ushar product holds the same four ingredients, hand-packed in Gilgit with nothing added. Choose a pouch, a tin or a gift box."
        crumbs={[{ name: "Shop", path: "/shop" }]}
      />
      <section className="container-x pb-24" aria-label="Products">
        <div className="grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((p, i) => (
            <ProductCard key={p.slug} product={p} index={i} priority={i < 2} />
          ))}
        </div>
      </section>
      <section className="bg-paper py-20" aria-labelledby="by-fruit">
        <div className="container-x">
          <h2 id="by-fruit" className="text-[2.2rem]">
            By dry fruit
          </h2>
          <p className="mt-3 max-w-[56ch] text-muted">Single-ingredient packs are on the way. Until then, every one of these is in each Ushar mix.</p>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {cats.map((c) => (
              <CategoryTile key={c.slug} category={c} note="Single packs coming soon" />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
