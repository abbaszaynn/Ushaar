"use client";

import Link from "next/link";
import { useEffect } from "react";

export default function Error({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    // Only the digest is logged; error details never reach the visitor.
    console.error("Page error", error.digest ?? "");
  }, [error]);

  return (
    <section className="container-x flex min-h-[60vh] flex-col items-start justify-center py-24">
      <p className="eyebrow">Something went wrong</p>
      <h1 className="mt-4 max-w-2xl text-[2.75rem] leading-[1.05]">We couldn&apos;t load this page.</h1>
      <p className="mt-4 text-muted">Please try again. Your bag is safe.</p>
      <div className="mt-8 flex gap-3">
        <button type="button" onClick={reset} className="btn btn-primary">
          Try again
        </button>
        <Link href="/" className="btn btn-outline">
          Home
        </Link>
      </div>
    </section>
  );
}
