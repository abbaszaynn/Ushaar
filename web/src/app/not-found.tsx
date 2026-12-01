import Link from "next/link";
import { ArrowIcon } from "@/components/icons";

export default function NotFound() {
  return (
    <section className="container-x flex min-h-[60vh] flex-col items-start justify-center py-24">
      <p className="eyebrow">Page not found</p>
      <h1 className="mt-4 max-w-2xl text-[2.75rem] leading-[1.05] md:text-[4rem]">This path doesn&apos;t lead anywhere.</h1>
      <p className="mt-5 max-w-[46ch] text-lg text-muted">The page may have moved. The dry fruit hasn&apos;t.</p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link href="/shop" className="btn btn-primary">
          Go to the shop <ArrowIcon size={18} className="btn-arrow" />
        </Link>
        <Link href="/" className="btn btn-outline">
          Home
        </Link>
      </div>
    </section>
  );
}
