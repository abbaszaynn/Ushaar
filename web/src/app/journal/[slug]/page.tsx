import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowIcon } from "@/components/icons";
import { JsonLd } from "@/components/json-ld";
import { Breadcrumbs } from "@/components/ui";
import { articles, getArticle, type Block } from "@/content/journal";
import { articleSchema } from "@/lib/schema";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const a = getArticle(slug);
  if (!a) return {};
  return {
    title: a.title,
    description: a.description,
    alternates: { canonical: `/journal/${a.slug}` },
    openGraph: {
      type: "article",
      title: a.title,
      description: a.description,
      url: `/journal/${a.slug}`,
      publishedTime: a.date,
      images: [{ url: a.image.src, width: a.image.width, height: a.image.height, alt: a.image.alt }],
    },
  };
}

function renderBlock(b: Block, i: number) {
  switch (b.type) {
    case "answer":
      return (
        <p key={i} className="!mt-0 rounded-2xl border-l-2 border-khubani bg-paper p-6 font-display text-[1.35rem] leading-snug">
          {b.text}
        </p>
      );
    case "h2":
      return <h2 key={i}>{b.text}</h2>;
    case "ul":
      return (
        <ul key={i}>
          {b.items.map((it) => (
            <li key={it}>{it}</li>
          ))}
        </ul>
      );
    default:
      return <p key={i}>{b.text}</p>;
  }
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;
  const a = getArticle(slug);
  if (!a) notFound();
  const date = new Date(a.date + "T00:00:00Z").toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
  const more = articles.filter((x) => x.slug !== a.slug);

  return (
    <article>
      <div className="container-x pt-8">
        <Breadcrumbs
          items={[
            { name: "Journal", path: "/journal" },
            { name: a.title, path: `/journal/${a.slug}` },
          ]}
        />
      </div>
      <header className="container-x max-w-4xl pt-12 pb-10 text-center md:pt-16">
        <p className="eyebrow">
          {a.tag} · {a.readMinutes} min read
        </p>
        <h1 className="mt-4 text-[2.6rem] leading-[1.06] md:text-[3.8rem]">{a.title}</h1>
        <p className="mt-5 text-muted">
          <time dateTime={a.date}>{date}</time> · Ushar, Gilgit
        </p>
      </header>
      <div className="container-x">
        <div className="relative mx-auto aspect-[16/8] max-w-5xl overflow-hidden rounded-[2rem] bg-badam-2">
          <Image
            src={a.image.src}
            alt={a.image.alt}
            fill
            priority
            quality={82}
            sizes="(min-width: 1024px) 64rem, 100vw"
            className={a.image.width / a.image.height > 1.2 ? "object-cover" : "object-contain p-8"}
          />
        </div>
      </div>
      <div className="container-x py-16">
        <div className="prose-ushar mx-auto">{a.blocks.map(renderBlock)}</div>
        <div className="mx-auto mt-14 max-w-[68ch]">
          <Link href={a.related.href} className="btn btn-primary">
            {a.related.label} <ArrowIcon size={18} className="btn-arrow" />
          </Link>
        </div>
      </div>
      <aside className="bg-paper py-16" aria-labelledby="more-reading">
        <div className="container-x">
          <h2 id="more-reading" className="text-[2rem]">
            Keep reading
          </h2>
          <ul className="mt-8 grid gap-6 md:grid-cols-2">
            {more.map((m) => (
              <li key={m.slug}>
                <Link href={`/journal/${m.slug}`} className="group flex items-center justify-between gap-6 border-t border-rule py-6">
                  <span className="font-display text-2xl">{m.title}</span>
                  <ArrowIcon size={22} className="shrink-0 transition-transform group-hover:translate-x-1" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </aside>
      <JsonLd data={articleSchema({ title: a.title, description: a.description, slug: a.slug, date: a.date, image: a.image.src })} />
    </article>
  );
}
