import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";
import { formatPrice } from "@/lib/format";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Delivery and Returns",
  description: `Ushar delivers dry fruits across Pakistan with cash on delivery. Delivery in ${site.shipping.days}, free over ${formatPrice(site.shipping.freeOver)}. Damaged or wrong items replaced.`,
  alternates: { canonical: "/shipping-and-returns" },
};

export default function ShippingPage() {
  return (
    <LegalPage title="Delivery and returns" path="/shipping-and-returns" updated="1 December 2026">
      <h2>Delivery</h2>
      <ul>
        <li>We deliver across Pakistan through trusted courier partners.</li>
        <li>Delivery usually takes {site.shipping.days} after we confirm your order by phone or WhatsApp.</li>
        <li>
          Delivery costs {formatPrice(site.shipping.flatFee)} per order and is free on orders over {formatPrice(site.shipping.freeOver)}.
        </li>
        <li>Payment is cash on delivery. Please keep the exact amount ready if you can.</li>
      </ul>
      <h2>Returns and replacements</h2>
      <p>
        Food cannot be returned once it has been opened, for hygiene reasons. But if your order arrives damaged, incomplete or is not
        what you ordered, message us within 3 days of delivery with your order number and a photo. We will send a replacement at no
        cost, or refund you.
      </p>
      <h2>Refused deliveries</h2>
      <p>
        If an order is refused at the door without a reason, we may ask for advance payment on future orders.
      </p>
    </LegalPage>
  );
}
