import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/json-ld";
import { ProductCard } from "@/components/product/product-card";
import { FaqList, PageHeader } from "@/components/ui";
import { ArrowIcon, WhatsAppIcon } from "@/components/icons";
import { getCategories, getCategory, getProductsByCategory } from "@/lib/catalog";
import { collectionSchema } from "@/lib/schema";
import { whatsappLink } from "@/lib/site";

type Props = { params: Promise<{ category: string }> };

export function generateStaticParams() {
  return getCategories().map((c) => ({ category: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { category: slug } = await params;
  const category = getCategory(slug);
  if (!category) return {};
  return {
    title: { absolute: category.seoTitle },
    description: category.seoDescription,
    alternates: { canonical: `/shop/${category.slug}` },
    openGraph: { title: category.seoTitle, description: category.seoDescription, url: `/shop/${category.slug}` },
  };
}

const SINGLE = new Set(["badam", "akhrot", "khubani", "peanuts"]);

export default async function CategoryPage({ params }: Props) {
  const { category: slug } = await params;
  const category = getCategory(slug);
  if (!category) notFound();
  const products = getProductsByCategory(category.slug);
  const comingSoon = SINGLE.has(category.slug);
  const notify = comingSoon ? whatsappLink(`Assalam o alaikum Ushar, please tell me when ${category.name} single packs launch.`) : null;

  return (
    <>
      <PageHeader
        eyebrow={`${category.english} · ${category.urdu}`}
        title={comingSoon ? `${category.name} (${category.english}) from Gilgit-Baltistan` : category.name}
        intro={category.intro}
        crumbs={[
          { name: "Shop", path: "/shop" },
          { name: category.name, path: `/shop/${category.slug}` },
        ]}
      />

      {comingSoon && (
        <div className="container-x pb-12">
          <div className="flex flex-col gap-5 rounded-[1.75rem] bg-akhrot p-7 text-badam md:flex-row md:items-center md:justify-between md:p-9">
            <div>
              <p className="font-display text-2xl">Single {category.name} packs are coming soon.</p>
              <p className="mt-1 text-badam/75">Until then, {category.name.toLowerCase()} is in every Ushar mix below.</p>
            </div>
            {notify ? (
              <a href={notify} target="_blank" rel="noopener noreferrer" className="btn btn-light shrink-0">
                <WhatsAppIcon size={18} /> Tell me when it launches
              </a>
            ) : (
              <Link href="/contact" className="btn btn-light shrink-0">
                Tell me when it launches <ArrowIcon size={18} />
              </Link>
            )}
          </div>
        </div>
      )}

      <section className="container-x pb-24" aria-label={`${category.name} products`}>
        <div className="grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((p, i) => (
            <ProductCard key={p.slug} product={p} index={i} priority={i < 2} />
          ))}
        </div>
      </section>

      <section className="bg-paper py-20 md:py-24">
        <div className="container-x grid gap-14 lg:grid-cols-2 lg:gap-20">
          <div className="space-y-10">
            {category.body.map((b) => (
              <div key={b.heading}>
                <h2 className="text-[2rem]">{b.heading}</h2>
                <p className="mt-4 max-w-[60ch] text-muted">{b.text}</p>
              </div>
            ))}
          </div>
          <div>
            <h2 className="mb-6 text-[2rem]">Questions</h2>
            <FaqList items={category.faq} />
          </div>
        </div>
      </section>
      <JsonLd data={collectionSchema(category, products)} />
    </>
  );
}
