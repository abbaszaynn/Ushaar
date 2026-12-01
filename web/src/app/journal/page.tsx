import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageHeader } from "@/components/ui";
import { articles } from "@/content/journal";

export const metadata: Metadata = {
  title: "Journal: Dry Fruit Guides from Gilgit-Baltistan",
  description:
    "Guides from Ushar on dry fruits: what ushar means, how to store almonds and walnuts, and how much dry fruit to eat in a day.",
  alternates: { canonical: "/journal" },
};

export default function JournalPage() {
  return (
    <>
      <PageHeader
        eyebrow="Journal"
        title="Notes from the valley"
        intro="Short, useful guides about dry fruit, the valleys it comes from, and how to enjoy it at home."
        crumbs={[{ name: "Journal", path: "/journal" }]}
      />
      <div className="container-x grid gap-x-10 gap-y-16 pb-24 md:grid-cols-2 lg:grid-cols-3">
        {articles.map((a, i) => (
          <article key={a.slug} className="group relative">
            <div className="relative aspect-[4/3] overflow-hidden rounded-[1.5rem] bg-badam-2">
              <Image
                src={a.image.src}
                alt=""
                fill
                priority={i === 0}
                quality={70}
                sizes="(min-width: 1024px) 30vw, (min-width: 768px) 45vw, 90vw"
                className={`transition-transform duration-700 group-hover:scale-105 ${a.image.width / a.image.height > 1.2 ? "object-cover" : "object-contain p-6"}`}
              />
            </div>
            <p className="mt-5 text-xs tracking-[0.2em] text-gold-ink uppercase">
              {a.tag} · {a.readMinutes} min read
            </p>
            <h2 className="mt-2 text-[1.7rem] leading-snug">
              <Link href={`/journal/${a.slug}`} className="after:absolute after:inset-0 after:content-['']">
                {a.title}
              </Link>
            </h2>
            <p className="mt-2 text-muted">{a.description}</p>
          </article>
        ))}
      </div>
    </>
  );
}
