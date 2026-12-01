"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useCart } from "@/components/cart/cart-provider";
import { ArrowIcon, CheckIcon, WhatsAppIcon } from "@/components/icons";
import { formatPrice, formatWeight } from "@/lib/format";

type Field = "name" | "phone" | "email" | "city" | "address" | "notes";
type Errors = Partial<Record<Field | "form", string>>;
type Success = { ref: string; total: number; whatsapp: string | null };

const CITIES = [
  "Karachi", "Lahore", "Islamabad", "Rawalpindi", "Faisalabad", "Multan", "Peshawar", "Quetta", "Gilgit", "Skardu",
  "Hunza", "Sialkot", "Gujranwala", "Hyderabad", "Abbottabad", "Bahawalpur", "Sargodha", "Sukkur", "Mardan", "Muzaffarabad",
];

function validate(data: Record<Field, string>): Errors {
  const e: Errors = {};
  if (data.name.trim().length < 2) e.name = "Please enter your full name.";
  if (!/^(?:\+92|0092|92|0)3\d{9}$/.test(data.phone.replace(/[\s()-]/g, ""))) e.phone = "Enter a Pakistani mobile number, like 0300 1234567.";
  if (data.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) e.email = "That email address doesn't look right.";
  if (data.city.trim().length < 2) e.city = "Please enter your city.";
  if (data.address.trim().length < 10) e.address = "Please enter your full address, with house and street.";
  return e;
}

export function CheckoutForm({ freeOver, flatFee, deliveryDays }: { freeOver: number; flatFee: number; deliveryDays: string }) {
  const { lines, subtotal, clear } = useCart();
  const [errors, setErrors] = useState<Errors>({});
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState<Success | null>(null);
  const [fallbackWa, setFallbackWa] = useState<string | null>(null);
  const openedAt = useRef(0);
  const formRef = useRef<HTMLFormElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    openedAt.current = Date.now();
  }, []);
  useEffect(() => {
    if (success) headingRef.current?.focus();
  }, [success]);

  const delivery = subtotal >= freeOver || subtotal === 0 ? 0 : flatFee;
  const total = subtotal + delivery;

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (submitting) return;
    const fd = new FormData(e.currentTarget);
    const data = Object.fromEntries(
      (["name", "phone", "email", "city", "address", "notes"] as Field[]).map((k) => [k, String(fd.get(k) ?? "")]),
    ) as Record<Field, string>;

    const local = validate(data);
    setErrors(local);
    if (Object.keys(local).length) {
      const first = Object.keys(local)[0];
      formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }

    setSubmitting(true);
    setFallbackWa(null);
    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...data,
          notes: data.notes || undefined,
          website: String(fd.get("website") ?? ""),
          elapsed: Math.min(Date.now() - openedAt.current, 86_400_000),
          items: lines.map((l) => ({ sku: l.sku, qty: l.qty })),
        }),
      });
      const body = await res.json().catch(() => ({}));
      if (res.ok && body.ok) {
        setSuccess({ ref: body.ref, total: body.total ?? total, whatsapp: body.whatsapp ?? null });
        clear();
        window.scrollTo({ top: 0 });
        return;
      }
      setErrors({ ...(body.fieldErrors ?? {}), form: body.error ?? "Something went wrong. Please try again." });
      if (body.whatsapp) setFallbackWa(body.whatsapp);
    } catch {
      setErrors({ form: "You seem to be offline. Check your connection and try again." });
    } finally {
      setSubmitting(false);
    }
  }

  if (success) {
    return (
      <section className="mt-12 max-w-2xl rounded-[2rem] bg-paper p-8 md:p-12" aria-labelledby="done-title">
        <span className="grid h-14 w-14 place-items-center rounded-full bg-pine text-badam">
          <CheckIcon size={28} />
        </span>
        <h2 id="done-title" ref={headingRef} tabIndex={-1} className="mt-6 text-[2.4rem] outline-none">
          Shukriya. Your order is in.
        </h2>
        <p className="mt-3 text-lg">
          Order <strong className="font-semibold tracking-wider">{success.ref}</strong> · {formatPrice(success.total)}, cash on delivery.
        </p>
        <p className="mt-4 text-muted">
          We will call or message you to confirm before we send it. Delivery is usually {deliveryDays}. Keep your order number handy.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          {success.whatsapp && (
            <a href={success.whatsapp} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
              <WhatsAppIcon size={18} /> Confirm on WhatsApp
            </a>
          )}
          <Link href="/" className="btn btn-outline">
            Back to home
          </Link>
        </div>
      </section>
    );
  }

  if (lines.length === 0) {
    return (
      <section className="mt-12 max-w-xl rounded-[2rem] bg-paper p-10">
        <p className="font-display text-3xl">Your bag is empty</p>
        <p className="mt-3 text-muted">Add something from the shop and come back here to order.</p>
        <Link href="/shop" className="btn btn-primary mt-6">
          Go to the shop <ArrowIcon size={18} className="btn-arrow" />
        </Link>
      </section>
    );
  }

  const fieldProps = (name: Field) => ({
    id: `f-${name}`,
    name,
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `e-${name}` : undefined,
    className: "field",
  });
  const err = (name: Field) =>
    errors[name] ? (
      <p id={`e-${name}`} className="field-error">
        {errors[name]}
      </p>
    ) : null;

  return (
    <div className="mt-12 grid gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16">
      <form ref={formRef} onSubmit={onSubmit} noValidate className="space-y-6" aria-describedby={errors.form ? "form-error" : undefined}>
        <fieldset className="space-y-6">
          <legend className="font-display text-2xl">Delivery details</legend>
          <div className="grid gap-6 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <label htmlFor="f-name" className="field-label">Full name</label>
              <input {...fieldProps("name")} autoComplete="name" required maxLength={80} />
              {err("name")}
            </div>
            <div>
              <label htmlFor="f-phone" className="field-label">Mobile number</label>
              <input {...fieldProps("phone")} type="tel" inputMode="tel" autoComplete="tel" placeholder="0300 1234567" required maxLength={16} />
              {err("phone")}
            </div>
            <div>
              <label htmlFor="f-email" className="field-label">
                Email <span className="font-normal text-muted">(optional)</span>
              </label>
              <input {...fieldProps("email")} type="email" autoComplete="email" maxLength={120} />
              {err("email")}
            </div>
            <div>
              <label htmlFor="f-city" className="field-label">City</label>
              <input {...fieldProps("city")} list="cities" autoComplete="address-level2" required maxLength={60} />
              <datalist id="cities">
                {CITIES.map((c) => (
                  <option key={c} value={c} />
                ))}
              </datalist>
              {err("city")}
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="f-address" className="field-label">Full address</label>
              <textarea {...fieldProps("address")} rows={3} autoComplete="street-address" placeholder="House, street, area and a nearby landmark" required maxLength={300} />
              {err("address")}
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="f-notes" className="field-label">
                Order note <span className="font-normal text-muted">(optional: gift message, best time to call)</span>
              </label>
              <textarea {...fieldProps("notes")} rows={2} maxLength={400} />
              {err("notes")}
            </div>
          </div>
          {/* Honeypot: hidden from people and screen readers */}
          <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
            <label htmlFor="f-website">Website</label>
            <input id="f-website" name="website" tabIndex={-1} autoComplete="off" />
          </div>
        </fieldset>

        <div className="rounded-2xl border border-rule bg-paper p-5">
          <p className="font-medium">Payment: cash on delivery</p>
          <p className="mt-1 text-sm text-muted">We confirm every order by phone or WhatsApp before dispatch. Pay the rider in cash when it arrives.</p>
        </div>

        {errors.form && (
          <div id="form-error" role="alert" className="rounded-2xl border border-[#d9a19b] bg-[#fbeeec] p-4 text-[#7d1c14]">
            <p>{errors.form}</p>
            {fallbackWa && (
              <a href={fallbackWa} target="_blank" rel="noopener noreferrer" className="mt-2 inline-flex items-center gap-2 underline">
                <WhatsAppIcon size={16} /> Order on WhatsApp instead
              </a>
            )}
          </div>
        )}

        <button type="submit" className="btn btn-primary w-full text-base sm:w-auto sm:min-w-[18rem]" disabled={submitting} aria-busy={submitting}>
          {submitting ? "Placing your order…" : `Place order · ${formatPrice(total)}`}
        </button>
        <p className="text-sm text-muted">
          By placing an order you agree to our <Link href="/terms" className="underline">terms</Link> and{" "}
          <Link href="/privacy" className="underline">privacy policy</Link>.
        </p>
      </form>

      <aside aria-labelledby="summary-title" className="h-fit rounded-[1.75rem] bg-paper p-6 lg:sticky lg:top-[calc(var(--header-h)+1.5rem)]">
        <h2 id="summary-title" className="text-2xl">Order summary</h2>
        <ul className="mt-5 divide-y divide-rule">
          {lines.map((l) => (
            <li key={l.sku} className="flex items-center gap-4 py-4">
              <div className="relative h-16 w-14 shrink-0 rounded-lg bg-badam">
                <Image src={l.variant.image} alt="" fill sizes="56px" quality={70} className="object-contain p-1" />
                <span className="absolute -top-2 -right-2 grid h-6 min-w-6 place-items-center rounded-full bg-akhrot px-1 text-xs text-badam tabular-nums">
                  {l.qty}
                </span>
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate font-display text-lg">{l.variant.name}</p>
                <p className="text-sm text-muted">
                  {l.variant.label} · {formatWeight(l.variant.grams)}
                </p>
              </div>
              <span className="tabular-nums">{formatPrice(l.total)}</span>
            </li>
          ))}
        </ul>
        <dl className="mt-4 space-y-2 border-t border-rule pt-4">
          <div className="flex justify-between"><dt>Subtotal</dt><dd className="tabular-nums">{formatPrice(subtotal)}</dd></div>
          <div className="flex justify-between"><dt>Delivery</dt><dd className="tabular-nums">{delivery ? formatPrice(delivery) : "Free"}</dd></div>
          <div className="flex justify-between border-t border-rule pt-3 text-xl"><dt>Total</dt><dd className="tabular-nums">{formatPrice(total)}</dd></div>
        </dl>
      </aside>
    </div>
  );
}
