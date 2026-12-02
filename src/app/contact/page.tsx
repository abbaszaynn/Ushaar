import type { Metadata } from "next";
import { PageHeader } from "@/components/ui";
import { WhatsAppIcon } from "@/components/icons";
import { site, whatsappLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact Ushar",
  description: "Contact Ushar in Gilgit about orders, gift boxes, corporate gifting and wholesale dry fruit orders.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  const wa = whatsappLink("Assalam o alaikum Ushar, ");
  const corporate = whatsappLink("Assalam o alaikum Ushar, I'd like to discuss a corporate or wedding order. Boxes needed: , date: ");
  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Talk to us"
        intro="Questions about an order, a gift, or a bulk order for a wedding or company? We reply quickly on WhatsApp."
        crumbs={[{ name: "Contact", path: "/contact" }]}
      />
      <div className="container-x grid gap-6 pb-24 md:grid-cols-2">
        <section className="rounded-[1.75rem] bg-paper p-8">
          <h2 className="text-2xl">Orders and questions</h2>
          <p className="mt-2 text-muted">Have your order number ready if you have one.</p>
          {wa ? (
            <a href={wa} target="_blank" rel="noopener noreferrer" className="btn btn-primary mt-6">
              <WhatsAppIcon size={18} /> Message on WhatsApp
            </a>
          ) : (
            <p className="mt-6 text-sm text-muted">Our WhatsApp number will appear here at launch.</p>
          )}
          {site.email && (
            <p className="mt-5">
              Or email <span className="select-all font-medium">{site.email}</span>
            </p>
          )}
        </section>
        <section className="rounded-[1.75rem] bg-pine p-8 text-badam">
          <h2 className="text-2xl">Corporate and wedding orders</h2>
          <p className="mt-2 text-badam/75">Tell us how many boxes and when you need them. We will plan quantities, delivery and notes inside.</p>
          {corporate && (
            <a href={corporate} target="_blank" rel="noopener noreferrer" className="btn btn-light mt-6">
              <WhatsAppIcon size={18} /> Plan a bulk order
            </a>
          )}
        </section>
        <section className="rounded-[1.75rem] border border-rule p-8 md:col-span-2">
          <h2 className="text-2xl">Where we are</h2>
          <p className="mt-2 text-muted">
            Ushar is packed in {site.address.locality}, {site.address.region}, Pakistan.
          </p>
        </section>
      </div>
    </>
  );
}
