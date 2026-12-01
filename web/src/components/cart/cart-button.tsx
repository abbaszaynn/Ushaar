"use client";

import { BagIcon } from "@/components/icons";
import { useCart } from "./cart-provider";

export function CartButton() {
  const { count, openDrawer } = useCart();
  return (
    <button
      type="button"
      onClick={openDrawer}
      className="relative inline-flex h-11 items-center gap-2 rounded-full bg-akhrot px-4 text-sm font-medium text-badam transition-colors hover:bg-akhrot-deep"
      aria-label={count ? `Open bag, ${count} item${count === 1 ? "" : "s"}` : "Open bag"}
    >
      <BagIcon size={18} />
      <span className="hidden sm:inline">Bag</span>
      <span className="tabular-nums" aria-hidden>
        {count}
      </span>
    </button>
  );
}
