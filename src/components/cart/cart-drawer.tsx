"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { formatPrice, formatWeight } from "@/lib/format";
import { ArrowIcon, CloseIcon, MinusIcon, PlusIcon } from "@/components/icons";
import { useCart } from "./cart-provider";
import { MAX_QTY } from "@/lib/cart-types";

export function CartDrawer({ freeOver, flatFee }: { freeOver: number; flatFee: number }) {
  const { lines, subtotal, drawerOpen, closeDrawer, setQty, remove } = useCart();
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (drawerOpen && !dialog.open) dialog.showModal();
    if (!drawerOpen && dialog.open) dialog.close();
  }, [drawerOpen]);

  const remaining = Math.max(0, freeOver - subtotal);
  const progress = Math.min(100, (subtotal / freeOver) * 100);

  return (
    <dialog
      ref={ref}
      className="drawer"
      aria-labelledby="cart-title"
      onClose={closeDrawer}
      onClick={(e) => {
        if (e.target === e.currentTarget) closeDrawer();
      }}
    >
      <div className="flex h-full flex-col">
        <div className="flex items-center justify-between border-b border-rule px-6 py-5">
          <h2 id="cart-title" className="text-2xl">
            Your bag
          </h2>
          <button type="button" onClick={closeDrawer} className="-mr-2 rounded-full p-2 hover:bg-badam" aria-label="Close bag">
            <CloseIcon size={22} />
          </button>
        </div>

        {lines.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-5 px-8 text-center">
            <p className="font-display text-3xl">Your bag is empty</p>
            <p className="text-muted">A handful of the valley is one tap away.</p>
            <Link href="/shop" className="btn btn-primary" onClick={closeDrawer}>
              Shop the range <ArrowIcon size={18} className="btn-arrow" />
            </Link>
          </div>
        ) : (
          <>
            <div className="border-b border-rule px-6 py-4 text-sm">
              <p>
                {remaining > 0 ? (
                  <>
                    Add <strong className="font-semibold">{formatPrice(remaining)}</strong> more for free delivery.
                  </>
                ) : (
                  <>You have free delivery.</>
                )}
              </p>
              <div className="mt-2 h-1 overflow-hidden rounded-full bg-badam-2" aria-hidden>
                <div className="h-full rounded-full bg-khubani transition-[width] duration-500" style={{ width: `${progress}%` }} />
              </div>
            </div>

            <ul className="flex-1 divide-y divide-rule overflow-y-auto px-6">
              {lines.map((line) => (
                <li key={line.sku} className="flex gap-4 py-5">
                  <div className="relative h-24 w-20 shrink-0 overflow-hidden rounded-lg bg-badam">
                    <Image src={line.variant.image} alt="" fill sizes="80px" className="object-contain p-1.5" quality={70} />
                  </div>
                  <div className="flex min-w-0 flex-1 flex-col">
                    <div className="flex justify-between gap-3">
                      <Link href={`/products/${line.variant.slug}`} onClick={closeDrawer} className="font-display text-lg leading-snug hover:underline">
                        {line.variant.name}
                      </Link>
                      <span className="shrink-0 tabular-nums">{formatPrice(line.total)}</span>
                    </div>
                    <p className="text-sm text-muted">
                      {line.variant.label} · {formatWeight(line.variant.grams)}
                    </p>
                    <div className="mt-auto flex items-center justify-between pt-2">
                      <div className="flex items-center rounded-full border border-badam-3" role="group" aria-label={`Quantity of ${line.variant.name}`}>
                        <button type="button" className="p-2" onClick={() => setQty(line.sku, line.qty - 1)} aria-label="Decrease quantity">
                          <MinusIcon size={16} />
                        </button>
                        <span className="min-w-6 text-center text-sm tabular-nums" aria-live="polite">
                          {line.qty}
                        </span>
                        <button
                          type="button"
                          className="p-2 disabled:opacity-40"
                          onClick={() => setQty(line.sku, line.qty + 1)}
                          disabled={line.qty >= MAX_QTY}
                          aria-label="Increase quantity"
                        >
                          <PlusIcon size={16} />
                        </button>
                      </div>
                      <button type="button" onClick={() => remove(line.sku)} className="text-sm text-muted underline-offset-4 hover:underline">
                        Remove
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>

            <div className="border-t border-rule bg-badam px-6 py-5">
              <div className="flex justify-between text-lg">
                <span>Subtotal</span>
                <span className="tabular-nums">{formatPrice(subtotal)}</span>
              </div>
              <p className="mt-1 text-sm text-muted">
                Delivery {remaining > 0 ? formatPrice(flatFee) : "free"}. Pay cash when it arrives.
              </p>
              <Link href="/checkout" onClick={closeDrawer} className="btn btn-primary mt-4 w-full">
                Checkout <ArrowIcon size={18} className="btn-arrow" />
              </Link>
            </div>
          </>
        )}
      </div>
    </dialog>
  );
}
