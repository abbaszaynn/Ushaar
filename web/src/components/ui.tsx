import Link from "next/link";
import { JsonLd } from "./json-ld";
import { breadcrumbSchema, faqSchema } from "@/lib/schema";
import { PlusIcon } from "./icons";

export function Breadcrumbs({ items }: { items: { name: string; path: string }[] }) {
  const all = [{ name: "Home", path: "/" }, ...items];
  return (
    <>
      <nav aria-label="Breadcrumb" className="text-sm text-muted">
        <ol className="flex flex-wrap items-center gap-2">
          {all.map((item, i) => (
            <li key={item.path} className="flex items-center gap-2">
              {i > 0 && <span aria-hidden className="text-badam-3">/</span>}
              {i === all.length - 1 ? (
                <span aria-current="page" className="text-ink">
                  {item.name}
                </span>
              ) : (
                <Link href={item.path} className="link-underline">
                  {item.name}
                </Link>
              )}
            </li>
          ))}
        </ol>
      </nav>
      <JsonLd data={breadcrumbSchema(all)} />
    </>
  );
}

export function FaqList({ items, withSchema = true }: { items: { q: string; a: string }[]; withSchema?: boolean }) {
  return (
    <>
      <div className="divide-y divide-rule border-y border-rule">
        {items.map((f) => (
          <details key={f.q} className="group py-1">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-left font-display text-xl [&::-webkit-details-marker]:hidden">
              {f.q}
              <PlusIcon size={20} className="shrink-0 transition-transform duration-300 group-open:rotate-45" />
            </summary>
            <p className="max-w-[65ch] pb-6 text-muted">{f.a}</p>
          </details>
        ))}
      </div>
      {withSchema && <JsonLd data={faqSchema(items)} />}
    </>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  intro,
  align = "left",
  as: As = "h2",
}: {
  eyebrow?: string;
  title: React.ReactNode;
  intro?: React.ReactNode;
  align?: "left" | "center";
  as?: "h1" | "h2";
}) {
  return (
    <div className={align === "center" ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <As className={`mt-3 ${As === "h1" ? "text-[2.75rem] md:text-[4rem]" : "text-[2.25rem] md:text-[3.1rem]"} leading-[1.06]`}>{title}</As>
      {intro && <div className="mt-5 text-lg text-muted">{intro}</div>}
    </div>
  );
}

export function PageHeader({ eyebrow, title, intro, crumbs }: { eyebrow?: string; title: string; intro?: string; crumbs: { name: string; path: string }[] }) {
  return (
    <div className="container-x pt-8 pb-12 md:pt-10 md:pb-16">
      <Breadcrumbs items={crumbs} />
      <div className="mt-10 md:mt-14">
        <SectionHeading as="h1" eyebrow={eyebrow} title={title} intro={intro} />
      </div>
    </div>
  );
}
