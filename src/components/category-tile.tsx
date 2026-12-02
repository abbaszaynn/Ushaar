import Link from "next/link";
import type { Category } from "@/lib/catalog";
import { ArrowIcon } from "./icons";

const toneClass: Record<Category["tone"], string> = {
  badam: "bg-badam-2 text-akhrot",
  akhrot: "bg-akhrot text-badam",
  khubani: "bg-khubani text-akhrot-deep",
  pine: "bg-pine text-badam",
};

export function CategoryTile({ category, note }: { category: Category; note?: string }) {
  return (
    <Link
      href={`/shop/${category.slug}`}
      className={`group relative flex min-h-[15rem] flex-col justify-between overflow-hidden rounded-[1.75rem] p-6 transition-transform duration-500 ease-[var(--ease-out-quint)] hover:-translate-y-1 md:min-h-[17rem] ${toneClass[category.tone]}`}
    >
      <div className="flex items-start justify-between">
        <span className="text-[0.7rem] font-medium tracking-[0.2em] uppercase opacity-80">{category.english}</span>
        <ArrowIcon size={20} className="-rotate-45 opacity-70 transition-transform duration-500 group-hover:rotate-0" />
      </div>
      <div>
        <p lang="ur" dir="rtl" className="text-right text-[2.6rem] leading-[2.1]" aria-hidden>
          {category.urdu}
        </p>
        <p className="font-display text-[1.75rem] leading-none">{category.name}</p>
        {note && <p className="mt-2 text-sm opacity-75">{note}</p>}
      </div>
    </Link>
  );
}
