import type { Metadata } from "next";
import { CheckoutForm } from "./checkout-form";
import { Breadcrumbs } from "@/components/ui";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Checkout",
  robots: { index: false, follow: false },
  alternates: { canonical: "/checkout" },
};

export default function CheckoutPage() {
  return (
    <div className="container-x pt-8 pb-24">
      <Breadcrumbs items={[{ name: "Checkout", path: "/checkout" }]} />
      <h1 className="mt-10 text-[2.75rem] md:text-[3.5rem]">Checkout</h1>
      <p className="mt-3 text-lg text-muted">Cash on delivery. You pay the rider when your order arrives.</p>
      <CheckoutForm freeOver={site.shipping.freeOver} flatFee={site.shipping.flatFee} deliveryDays={site.shipping.days} />
    </div>
  );
}
