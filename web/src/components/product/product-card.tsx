import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/lib/catalog";
import { lowestPrice } from "@/lib/catalog";
import { formatPrice, formatWeight } from "@/lib/format";
import { QuickAdd } from "./quick-add";

const tones = ["bg-badam-2", "bg-[#efe0c8]", "bg-[#e9dcc4]"];

export function ProductCard({ product, index = 0, priority = false }: { product: Product; index?: number; priority?: boolean }) {
  const hero = product.gallery[0];
  const from = lowestPrice(product);
  const weights = product.variants.map((v) => formatWeight(v.grams)).join(" · ");
  const firstSku = product.variants.find((v) => v.inStock)?.sku;
  const wide = hero.width / hero.height > 1.4;

  return (
    <article className="group relative flex flex-col">
      <div className={`relative overflow-hidden rounded-[1.75rem] ${tones[index % tones.length]} aspect-[4/5]`}>
        {product.badge && (
          <span className="absolute top-4 left-4 z-10 rounded-full bg-badam/90 px-3 py-1 text-[0.7rem] font-medium tracking-[0.16em] uppercase">
            {product.badge}
          </span>
        )}
        <Image
          src={hero.src}
          alt={hero.alt}
          fill
          priority={priority}
          sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 90vw"
          quality={82}
          className={`transition-transform duration-700 ease-[var(--ease-out-quint)] group-hover:scale-[1.04] ${
            wide ? "object-cover object-right" : "object-contain p-[12%] drop-shadow-[0_24px_24px_rgba(74,46,29,0.22)]"
          }`}
        />
      </div>
      <div className="mt-5 flex items-start justify-between gap-4">
        <div className="min-w-0">
          <h3 className="text-[1.45rem] leading-tight">
            <Link href={`/products/${product.slug}`} className="after:absolute after:inset-0 after:content-['']">
              {product.name}
            </Link>
          </h3>
          <p className="mt-1 text-sm text-muted">{weights}</p>
        </div>
        <p className="shrink-0 pt-1 text-right tabular-nums">
          {product.variants.length > 1 && <span className="block text-xs text-muted">from</span>}
          {formatPrice(from)}
        </p>
      </div>
      <p className="mt-2 text-[0.95rem] text-muted">{product.short}</p>
      {firstSku && product.status === "available" && (
        <div className="relative z-10 mt-4">
          <QuickAdd sku={firstSku} label={product.variants.length > 1 ? `Add ${formatWeight(product.variants[0].grams)}` : "Add to bag"} />
        </div>
      )}
    </article>
  );
}
