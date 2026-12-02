"use client";

import Image from "next/image";
import { useId, useState, useSyncExternalStore } from "react";
import { useCart } from "@/components/cart/cart-provider";
import { CheckIcon, MinusIcon, PlusIcon } from "@/components/icons";
import { formatPrice, formatWeight, pricePerKg } from "@/lib/format";
import { MAX_QTY } from "@/lib/cart-types";

type GalleryImage = { src: string; alt: string; width: number; height: number };
type ViewVariant = { sku: string; label: string; grams: number; price: number; inStock: boolean; image: GalleryImage };

const noopSubscribe = () => () => {};
const readSizeParam = () => new URLSearchParams(window.location.search).get("size");

export function ProductView({
  name,
  urdu,
  short,
  gallery,
  variants,
  defaultIndex = 0,
  available,
  freeOver,
  children,
}: {
  defaultIndex?: number;
  name: string;
  urdu: string;
  short: string;
  gallery: GalleryImage[];
  variants: ViewVariant[];
  available: boolean;
  freeOver: number;
  children: React.ReactNode;
}) {
  const { add, openDrawer } = useCart();
  // ?size=500 preselects a variant, so variant URLs in structured data open the right size.
  const urlSize = useSyncExternalStore(noopSubscribe, readSizeParam, () => null);
  const urlIndex = variants.findIndex((v) => String(v.grams) === urlSize);
  const [picked, setPicked] = useState<number | null>(null);
  const [pickedImage, setPickedImage] = useState<GalleryImage | null>(null);
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);
  const groupId = useId();
  const index = picked ?? (urlIndex >= 0 ? urlIndex : defaultIndex);
  const variant = variants[index];
  const activeImage = pickedImage ?? (picked === null && urlIndex < 0 ? gallery[0] : variant.image);
  const setActiveImage = setPickedImage;

  function choose(i: number) {
    setPicked(i);
    setPickedImage(variants[i].image);
    const url = new URL(window.location.href);
    url.searchParams.set("size", String(variants[i].grams));
    window.history.replaceState(null, "", url);
  }

  const canBuy = available && variant.inStock;

  return (
    <div className="grid gap-10 lg:grid-cols-[1.15fr_1fr] lg:gap-16">
      {/* Gallery */}
      <div className="lg:sticky lg:top-[calc(var(--header-h)+1.5rem)] lg:self-start">
        <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-gradient-to-b from-badam-2 to-[#e6cfae] sm:aspect-square">
          <div className="absolute inset-x-[12%] top-[10%] bottom-0 arch bg-gradient-to-b from-[#ecc9a0] to-[#e2a774] opacity-80" aria-hidden />
          <Image
            key={activeImage.src}
            src={activeImage.src}
            alt={activeImage.alt}
            fill
            priority
            quality={82}
            sizes="(min-width: 1024px) 50vw, 100vw"
            className={
              activeImage.width / activeImage.height > 1.4
                ? "object-cover object-right"
                : "object-contain p-[11%] drop-shadow-[0_30px_30px_rgba(74,46,29,0.28)]"
            }
          />
        </div>
        {gallery.length > 1 && (
          <ul className="mt-4 flex gap-3" aria-label="Product images">
            {gallery.map((g, i) => (
              <li key={g.src}>
                <button
                  type="button"
                  onClick={() => setActiveImage(g)}
                  className={`relative block h-20 w-20 overflow-hidden rounded-xl bg-badam-2 ring-offset-2 ring-offset-badam transition ${
                    activeImage.src === g.src ? "ring-2 ring-akhrot" : "opacity-75 hover:opacity-100"
                  }`}
                  aria-label={`Show image ${i + 1}: ${g.alt}`}
                  aria-pressed={activeImage.src === g.src}
                >
                  <Image src={g.src} alt="" fill sizes="80px" quality={70} className="object-contain p-1.5" />
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Buy box */}
      <div className="min-w-0">
        <p lang="ur" dir="rtl" className="text-right text-3xl text-khubani-ink lg:text-left" aria-hidden>
          {urdu}
        </p>
        <h1 className="mt-1 text-[2.6rem] leading-[1.05] md:text-[3.4rem]">{name}</h1>
        <p className="mt-4 max-w-[46ch] text-lg text-muted">{short}</p>

        <div className="mt-7 flex items-baseline gap-3">
          <p className="text-3xl tabular-nums" aria-live="polite">
            {formatPrice(variant.price)}
          </p>
          <p className="text-sm text-muted">{pricePerKg(variant.price, variant.grams)}</p>
        </div>
        <p className="mt-1 text-sm text-muted">
          Cash on delivery. Free delivery over {formatPrice(freeOver)}.
        </p>

        {variants.length > 1 && (
          <fieldset className="mt-7">
            <legend id={groupId} className="mb-3 text-sm font-medium">
              Size: <span className="font-normal text-muted">{variant.label} · {formatWeight(variant.grams)}</span>
            </legend>
            <div role="radiogroup" aria-labelledby={groupId} className="flex flex-wrap gap-2.5">
              {variants.map((v, i) => (
                <button
                  key={v.sku}
                  type="button"
                  role="radio"
                  aria-checked={i === index}
                  className="chip"
                  onClick={() => choose(i)}
                  disabled={!v.inStock}
                >
                  {formatWeight(v.grams)}
                  <span className="ml-2 text-xs opacity-70">{v.label}</span>
                </button>
              ))}
            </div>
          </fieldset>
        )}

        <div className="mt-7 flex flex-wrap items-stretch gap-3">
          <div className="flex items-center rounded-full border border-akhrot/40" role="group" aria-label="Quantity">
            <button type="button" className="h-12 w-12 grid place-items-center" onClick={() => setQty((q) => Math.max(1, q - 1))} aria-label="Decrease quantity">
              <MinusIcon size={18} />
            </button>
            <output className="w-8 text-center tabular-nums" aria-live="polite">
              {qty}
            </output>
            <button type="button" className="h-12 w-12 grid place-items-center" onClick={() => setQty((q) => Math.min(MAX_QTY, q + 1))} aria-label="Increase quantity">
              <PlusIcon size={18} />
            </button>
          </div>
          <button
            type="button"
            className="btn btn-primary min-w-[14rem] flex-1"
            disabled={!canBuy}
            onClick={() => {
              add(variant.sku, qty);
              setAdded(true);
              openDrawer();
              setTimeout(() => setAdded(false), 2000);
            }}
          >
            {added && <CheckIcon size={18} />}
            {!canBuy ? "Coming soon" : added ? "Added to bag" : `Add to bag · ${formatPrice(variant.price * qty)}`}
          </button>
        </div>

        <div className="mt-10">{children}</div>
      </div>
    </div>
  );
}
