import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowIcon } from "@/components/icons";
import { PageHeader } from "@/components/ui";
import { images } from "@/lib/catalog";

export const metadata: Metadata = {
  title: "Our Story: Dry Fruits Hand-Packed in Gilgit",
  description:
    "Ushar is named after the Shina word for the handful of dry fruits shared at home. We buy from growers in Gilgit-Baltistan, sun-dry, and hand-pack in Gilgit with nothing added.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="Our story"
        title="Pure from the peaks"
        intro="Ushar started with a simple idea: the dry fruit families in Gilgit-Baltistan keep at home should be the dry fruit everyone in Pakistan can order."
        crumbs={[{ name: "Our story", path: "/about" }]}
      />
      <section className="container-x grid items-center gap-14 pb-24 lg:grid-cols-2 lg:gap-20">
        <div className="relative overflow-hidden rounded-[2rem] bg-badam-2">
          <Image
            src={images.pile.src}
            alt={images.pile.alt}
            width={images.pile.width}
            height={images.pile.height}
            priority
            quality={82}
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="w-full"
          />
        </div>
        <div className="prose-ushar">
          <h2 className="!mt-0">The name</h2>
          <p>
            In Shina, the language spoken in Gilgit, <em>ushar</em> is the handful of dry fruits shared at home: peanuts, badam, akhrot
            and khubani. It is what is put out when guests arrive and what is passed round on long winter evenings.
          </p>
          <h2>How we work</h2>
          <p>
            We buy straight from growers in Gilgit-Baltistan. Fruit and nuts are dried in the sun, sorted by hand and packed by us in
            Gilgit. Nothing is added: no salt, sugar, oil, colour or preservatives.
          </p>
          <h2>Why it matters</h2>
          <p>
            Buying directly means more of what you pay reaches the families who grow it, and fewer weeks pass between the orchard and
            your table.
          </p>
          <p>
            <Link href="/journal/what-does-ushar-mean">Read more about the name</Link>
          </p>
        </div>
      </section>
      <section className="bg-akhrot py-20 text-badam">
        <div className="container-x flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <p className="max-w-2xl font-display text-[2rem] leading-snug md:text-[2.6rem]">Taste the handful we grew up with.</p>
          <Link href="/products/classic-mix" className="btn btn-light">
            Shop the Classic Mix <ArrowIcon size={18} className="btn-arrow" />
          </Link>
        </div>
      </section>
    </>
  );
}
