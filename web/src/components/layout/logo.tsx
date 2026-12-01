import Link from "next/link";

/** Horizontal lockup from the brand kit: USHAR | PURE FROM THE PEAKS */
export function Logo({ tone = "dark", compact = false }: { tone?: "dark" | "light"; compact?: boolean }) {
  const color = tone === "dark" ? "text-akhrot" : "text-badam";
  return (
    <Link href="/" className={`group inline-flex items-center gap-3.5 ${color}`} aria-label="Ushar, home">
      <span className="wordmark text-[1.65rem] leading-none md:text-[1.85rem]">USHAR</span>
      {!compact && (
        <>
          <span className="hidden h-8 w-px bg-gold min-[400px]:block" aria-hidden />
          <span className="hidden text-[0.6rem] leading-[1.45] tracking-[0.3em] whitespace-nowrap uppercase min-[400px]:block" aria-hidden>
            Pure from
            <br />
            the peaks
          </span>
        </>
      )}
    </Link>
  );
}
