"use client";

import { useState } from "react";
import { useCart } from "@/components/cart/cart-provider";
import { CheckIcon, PlusIcon } from "@/components/icons";

export function QuickAdd({ sku, label }: { sku: string; label: string }) {
  const { add, openDrawer } = useCart();
  const [added, setAdded] = useState(false);
  return (
    <button
      type="button"
      className="btn btn-outline w-full sm:w-auto"
      onClick={() => {
        add(sku);
        setAdded(true);
        openDrawer();
        setTimeout(() => setAdded(false), 1800);
      }}
    >
      {added ? <CheckIcon size={18} /> : <PlusIcon size={18} />}
      {added ? "Added" : label}
    </button>
  );
}
