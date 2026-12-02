import type { Metadata } from "next";
import { FaqList, PageHeader } from "@/components/ui";
import { JsonLd } from "@/components/json-ld";
import { faqSchema } from "@/lib/schema";
import { formatPrice } from "@/lib/format";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Questions: Delivery, Cash on Delivery & Our Dry Fruits",
  description:
    "Answers about Ushar dry fruits: what is in the mix, cash on delivery, delivery times across Pakistan, storage, allergens, gifts and bulk orders.",
  alternates: { canonical: "/faq" },
};

const groups = [
  {
    title: "Ordering and payment",
    items: [
      { q: "How do I pay?", a: "Cash on delivery across Pakistan. You pay the rider in cash when your order arrives." },
      {
        q: "Will you confirm my order?",
        a: "Yes. We call or message every customer to confirm the order and address before dispatch.",
      },
      {
        q: "Can I change or cancel my order?",
        a: "Yes, any time before it is dispatched. Message us with your order number.",
      },
    ],
  },
  {
    title: "Delivery",
    items: [
      { q: "Where do you deliver?", a: "Everywhere in Pakistan that our courier partners reach." },
      { q: "How long does delivery take?", a: `Usually ${site.shipping.days} after we confirm your order.` },
      {
        q: "How much is delivery?",
        a: `${formatPrice(site.shipping.flatFee)} per order, and free on orders over ${formatPrice(site.shipping.freeOver)}.`,
      },
    ],
  },
  {
    title: "The dry fruits",
    items: [
      {
        q: "What is in the Ushar mix?",
        a: "Peanuts, badam (almonds), akhrot (walnuts) and khubani (dried apricots) from Gilgit-Baltistan. Nothing is added.",
      },
      {
        q: "Are they roasted or salted?",
        a: "No. Everything is sun-dried and left as it is, with no salt, sugar or oil.",
      },
      {
        q: "Is it safe for people with allergies?",
        a: "No. Ushar mixes contain peanuts and tree nuts and are not suitable for anyone with a peanut or tree nut allergy.",
      },
      {
        q: "How should I store it?",
        a: "Reseal the pouch after every use and keep it somewhere cool and dry. In summer, the fridge keeps walnuts tasting fresh for longer.",
      },
    ],
  },
  {
    title: "Gifts and bulk orders",
    items: [
      { q: "Can you add a gift message?", a: "Yes. Write it in the order note at checkout and we will tuck a card inside." },
      {
        q: "Do you take corporate or wedding orders?",
        a: "Yes. Message us with the number of boxes and the date you need them, and we will plan it with you.",
      },
    ],
  },
];

export default function FaqPage() {
  return (
    <>
      <PageHeader eyebrow="Help" title="Questions" crumbs={[{ name: "Questions", path: "/faq" }]} />
      <div className="container-x space-y-16 pb-24">
        {groups.map((g) => (
          <section key={g.title} className="grid gap-8 lg:grid-cols-[0.6fr_1.4fr]">
            <h2 className="text-[1.9rem]">{g.title}</h2>
            <FaqList items={g.items} withSchema={false} />
          </section>
        ))}
      </div>
      <JsonLd data={faqSchema(groups.flatMap((g) => g.items))} />
    </>
  );
}
