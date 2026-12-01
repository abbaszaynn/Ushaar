import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/json-ld";
import { ProductCard } from "@/components/product/product-card";
import { ProductView } from "@/components/product/product-view";
import { Breadcrumbs, FaqList } from "@/components/ui";
import { getCategory, getProduct, getProducts, lowestPrice } from "@/lib/catalog";
import { formatPrice } from "@/lib/format";
import { productSchema } from "@/lib/schema";
import { site } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return getProducts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) return {};
  const image = product.gallery[0];
  return {
    title: { absolute: `${product.seoTitle} | Ushar` },
    description: product.seoDescription,
    alternates: { canonical: `/products/${product.slug}` },
    openGraph: {
      type: "website",
      title: product.seoTitle,
      description: product.seoDescription,
      url: `/products/${product.slug}`,
      images: [{ url: image.src, width: image.width, height: image.height, alt: image.alt }],
    },
    other: {
      "product:price:amount": String(lowestPrice(product)),
      "product:price:currency": "PKR",
    },
  };
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();
  const category = getCategory(product.category)!;
  const others = getProducts().filter((p) => p.slug !== product.slug);

  const details = [
    { label: "Ingredients", value: product.ingredients },
    { label: "Origin", value: product.origin },
    { label: "Pack", value: product.pack },
    { label: "Storage", value: product.storage },
    { label: "Allergens", value: product.allergens },
  ];

  return (
    <>
      <div className="container-x pt-8">
        <Breadcrumbs
          items={[
            { name: "Shop", path: "/shop" },
            { name: category.name, path: `/shop/${category.slug}` },
            { name: product.name, path: `/products/${product.slug}` },
          ]}
        />
      </div>

      <div className="container-x pt-8 pb-24">
        <ProductView
          name={product.name}
          urdu={product.urdu}
          short={product.short}
          gallery={product.gallery}
          defaultIndex={Math.max(0, product.variants.findIndex((v) => v.sku === product.defaultSku))}
          available={product.status === "available"}
          freeOver={site.shipping.freeOver}
          variants={product.variants.map((v) => ({
            sku: v.sku,
            label: v.label,
            grams: v.grams,
            price: v.price,
            inStock: v.inStock,
            image: v.image,
          }))}
        >
          <div className="space-y-5 text-[1.05rem] leading-relaxed">
            {product.description.map((para) => (
              <p key={para.slice(0, 32)}>{para}</p>
            ))}
          </div>

          <dl className="mt-10 divide-y divide-rule border-y border-rule">
            {details.map((d) => (
              <div key={d.label} className="grid grid-cols-[8rem_1fr] gap-4 py-4 text-[0.95rem]">
                <dt className="text-xs font-medium tracking-[0.18em] text-gold-ink uppercase">{d.label}</dt>
                <dd>{d.value}</dd>
              </div>
            ))}
          </dl>

          <ul className="mt-8 grid gap-3 text-sm text-muted sm:grid-cols-2">
            <li>Cash on delivery across Pakistan</li>
            <li>Delivered in {site.shipping.days}</li>
            <li>Free delivery over {formatPrice(site.shipping.freeOver)}</li>
            <li>Damaged on arrival? We replace it.</li>
          </ul>
        </ProductView>
      </div>

      <section className="bg-paper py-20 md:py-24">
        <div className="container-x grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <h2 className="text-[2.2rem]">Questions about the {product.name.replace("Ushar ", "")}</h2>
          <FaqList items={product.faq} />
        </div>
      </section>

      {others.length > 0 && (
        <section className="container-x py-20 md:py-24" aria-labelledby="more-title">
          <h2 id="more-title" className="text-[2.2rem]">
            You may also like
          </h2>
          <div className="mt-12 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
            {others.map((p, i) => (
              <ProductCard key={p.slug} product={p} index={i + 1} />
            ))}
          </div>
        </section>
      )}
      <JsonLd data={productSchema(product)} />
    </>
  );
}
