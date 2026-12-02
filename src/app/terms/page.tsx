import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "@/components/legal-page";

export const metadata: Metadata = {
  title: "Terms of Sale",
  description: "The terms that apply when you order Ushar dry fruits online with cash on delivery.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <LegalPage title="Terms of sale" path="/terms" updated="1 December 2026">
      <h2>Orders</h2>
      <p>
        An order is accepted once we confirm it with you by phone or WhatsApp. We may decline an order if we cannot reach you, if
        an item is out of stock, or if the details look incorrect.
      </p>
      <h2>Prices</h2>
      <p>
        Prices are in Pakistani rupees and include all taxes. Delivery charges are shown before you place your order. The price you
        pay is the price shown when you ordered.
      </p>
      <h2>Payment</h2>
      <p>Payment is cash on delivery, made to the courier when your order arrives.</p>
      <h2>Delivery, returns and replacements</h2>
      <p>
        See <Link href="/shipping-and-returns">delivery and returns</Link>.
      </p>
      <h2>Allergens</h2>
      <p>Ushar products contain peanuts and tree nuts. Please read the label before eating.</p>
      <h2>Contact</h2>
      <p>
        Questions about an order? <Link href="/contact">Contact us</Link>.
      </p>
    </LegalPage>
  );
}
