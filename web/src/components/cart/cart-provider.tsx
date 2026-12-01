"use client";

import { createContext, useCallback, useContext, useMemo, useRef, useState, useSyncExternalStore } from "react";
import type { CartLine, CartVariant } from "@/lib/cart-types";
import { cartStore } from "./cart-store";

type ResolvedLine = CartLine & { variant: CartVariant; total: number };

type CartContextValue = {
  lines: ResolvedLine[];
  count: number;
  subtotal: number;
  variants: Record<string, CartVariant>;
  add: (sku: string, qty?: number) => void;
  setQty: (sku: string, qty: number) => void;
  remove: (sku: string) => void;
  clear: () => void;
  drawerOpen: boolean;
  openDrawer: () => void;
  closeDrawer: () => void;
  /** Short message for the polite live region (screen readers). */
  announcement: string;
};

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({
  variants,
  children,
}: {
  variants: Record<string, CartVariant>;
  children: React.ReactNode;
}) {
  const raw = useSyncExternalStore(cartStore.subscribe, cartStore.getSnapshot, cartStore.getServerSnapshot);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [announcement, setAnnouncement] = useState("");
  const announceTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const announce = useCallback((msg: string) => {
    setAnnouncement(msg);
    if (announceTimer.current) clearTimeout(announceTimer.current);
    announceTimer.current = setTimeout(() => setAnnouncement(""), 4000);
  }, []);

  const lines = useMemo<ResolvedLine[]>(
    () =>
      raw.flatMap((l) => {
        const variant = variants[l.sku];
        return variant && variant.inStock ? [{ ...l, variant, total: variant.price * l.qty }] : [];
      }),
    [raw, variants],
  );

  const value = useMemo<CartContextValue>(() => {
    const count = lines.reduce((n, l) => n + l.qty, 0);
    const subtotal = lines.reduce((n, l) => n + l.total, 0);
    return {
      lines,
      count,
      subtotal,
      variants,
      add: (sku, qty = 1) => {
        const v = variants[sku];
        if (!v || !v.inStock) return;
        cartStore.add(sku, qty);
        announce(`${v.name}, ${v.label}, added to your bag.`);
      },
      setQty: (sku, qty) => cartStore.setQty(sku, qty),
      remove: (sku) => {
        cartStore.remove(sku);
        announce("Item removed from your bag.");
      },
      clear: () => cartStore.clear(),
      drawerOpen,
      openDrawer: () => setDrawerOpen(true),
      closeDrawer: () => setDrawerOpen(false),
      announcement,
    };
  }, [lines, variants, drawerOpen, announcement, announce]);

  return (
    <CartContext.Provider value={value}>
      {children}
      <p className="sr-only" role="status" aria-live="polite">
        {announcement}
      </p>
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside <CartProvider>");
  return ctx;
}
