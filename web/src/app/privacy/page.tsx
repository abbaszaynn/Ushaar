import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How Ushar collects, uses and protects your information when you order dry fruits from ushar.pk.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy policy" path="/privacy" updated="1 December 2026">
      <p>We collect only what we need to deliver your order, and we never sell your information.</p>
      <h2>What we collect</h2>
      <ul>
        <li>Your name, mobile number, city and delivery address, so we can confirm and deliver your order.</li>
        <li>Your email address, only if you choose to give it.</li>
        <li>Your order note, if you write one.</li>
        <li>The items in your bag, which are stored in your own browser until you place the order.</li>
      </ul>
      <h2>How we use it</h2>
      <ul>
        <li>To confirm your order by phone or WhatsApp and arrange delivery.</li>
        <li>To share your name, phone and address with the courier delivering your parcel.</li>
        <li>To answer you if you contact us.</li>
      </ul>
      <h2>What we don&apos;t do</h2>
      <ul>
        <li>We don&apos;t sell or rent your information to anyone.</li>
        <li>We don&apos;t use advertising trackers on this site.</li>
        <li>We don&apos;t take card or bank details: payment is cash on delivery.</li>
      </ul>
      <h2>Your choices</h2>
      <p>You can ask us to show, correct or delete the information we hold about you at any time by contacting us.</p>
    </LegalPage>
  );
}
