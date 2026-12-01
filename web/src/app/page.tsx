import Image from "next/image";
import Link from "next/link";
import { CategoryTile } from "@/components/category-tile";
import { ArrowIcon, CashIcon, LeafIcon, MountainIcon, TruckIcon } from "@/components/icons";
import { ProductCard } from "@/components/product/product-card";
import { FaqList, SectionHeading } from "@/components/ui";
import { articles } from "@/content/journal";
import { getCategory, getProducts, images, lowestPrice, getProduct } from "@/lib/catalog";
import { formatPrice } from "@/lib/format";
import { site } from "@/lib/site";

const treasures = [
  { urdu: "مونگ پھلی", name: "Peanuts", line: "The everyday crunch. Filling, familiar, loved by every age." },
  { urdu: "بادام", name: "Badam", line: "Almonds for richness, from trees that flower before the snow has gone." },
  { urdu: "اخروٹ", name: "Akhrot", line: "Walnuts for depth, from old trees along the valley floors." },
  { urdu: "خوبانی", name: "Khubani", line: "Apricots for sweetness, dried on rooftops in the summer sun." },
];

const process = [
  { title: "Bought from growers", text: "We buy straight from families who grow in Gilgit-Baltistan. No middle market." },
  { title: "Dried in the sun", text: "Fruit and nuts are dried naturally, the way they always have been in the north." },
  { title: "Sorted by hand", text: "Broken, dark or shrivelled pieces are taken out before anything is weighed." },
  { title: "Packed in Gilgit", text: "Weighed and sealed in resealable pouches, tins and gift boxes. Nothing added." },
];

const homeFaq = [
  {
    q: "Where do your dry fruits come from?",
    a: "Every ingredient in Ushar comes from growers in Gilgit-Baltistan and is packed by us in Gilgit.",
  },
  {
    q: "How do I pay?",
    a: "Cash on delivery across Pakistan. You pay the rider when your order arrives.",
  },
  {
    q: "How long does delivery take?",
    a: `Usually ${site.shipping.days} after we confirm your order. Delivery is free on orders over ${formatPrice(site.shipping.freeOver)}.`,
  },
  {
    q: "Is anything added to the mix?",
    a: "No. No salt, sugar, oil, colour or preservatives. Just peanuts, badam, akhrot and khubani.",
  },
];

export default function HomePage() {
  const products = getProducts();
  const classic = getProduct("classic-mix")!;
  const shelf = (["badam", "akhrot", "khubani"] as const).map((slug) => getCategory(slug)!);

  return (
    <>
      {/* ---------- Hero ---------- */}
      <section className="relative overflow-hidden" aria-labelledby="hero-title">
        <div className="container-x grid items-end gap-10 pt-10 md:pt-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
          <div className="rise pb-4 lg:pb-24">
            <p className="eyebrow">Harvest 2026 · Hand-packed in Gilgit</p>
            <h1 id="hero-title" className="mt-5 text-[2.9rem] leading-[1.02] sm:text-[3.6rem] lg:text-[4.6rem]">
              The handful we share at home, sent to yours.
            </h1>
            <p className="mt-6 max-w-[34rem] text-lg text-muted md:text-xl">
              Peanuts, badam, akhrot and khubani from growers in Gilgit-Baltistan. Sun-dried, nothing added.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/products/classic-mix" className="btn btn-primary">
                Shop the Classic Mix <ArrowIcon size={18} className="btn-arrow" />
              </Link>
              <Link href="/shop/gift-edition" className="btn btn-outline">
                Send a gift box
              </Link>
            </div>
            <ul className="mt-10 flex flex-wrap gap-x-7 gap-y-3 text-sm text-muted">
              <li className="flex items-center gap-2">
                <CashIcon size={18} className="text-khubani-ink" /> Cash on delivery
              </li>
              <li className="flex items-center gap-2">
                <TruckIcon size={18} className="text-khubani-ink" /> Free delivery over {formatPrice(site.shipping.freeOver)}
              </li>
              <li className="flex items-center gap-2">
                <LeafIcon size={18} className="text-khubani-ink" /> Nothing added
              </li>
            </ul>
          </div>

          <div className="relative mx-auto aspect-[5/6] w-full max-w-[34rem] lg:max-w-none">
            <div className="arch absolute inset-0 bg-gradient-to-b from-[#ecd0ad] via-[#e7b585] to-[#e09a5f]" aria-hidden />
            <div className="arch absolute inset-[7%] border border-badam/40" aria-hidden />
            <Image
              src={images.seal.src}
              alt=""
              width={180}
              height={180}
              quality={82}
              className="spin-slow absolute top-[9%] right-[4%] z-10 w-[22%] drop-shadow-[0_10px_18px_rgba(74,46,29,0.25)]"
            />
            <div className="float-slower absolute bottom-0 left-[6%] z-10 w-[32%]">
              <Image
                src={images.pouchSingle.src}
                alt={images.pouchSingle.alt}
                width={images.pouchSingle.width}
                height={images.pouchSingle.height}
                priority
                quality={82}
                sizes="(min-width: 1024px) 14vw, 30vw"
                className="drop-shadow-[0_24px_24px_rgba(74,46,29,0.3)]"
              />
            </div>
            <div className="float-slow absolute bottom-0 left-[30%] w-[52%]">
              <Image
                src={images.pouchFamily.src}
                alt={images.pouchFamily.alt}
                width={images.pouchFamily.width}
                height={images.pouchFamily.height}
                priority
                fetchPriority="high"
                quality={82}
                sizes="(min-width: 1024px) 24vw, 50vw"
                className="drop-shadow-[0_30px_30px_rgba(74,46,29,0.35)]"
              />
            </div>
            <Link
              href="/products/classic-mix"
              className="absolute top-[34%] left-[-2%] z-20 rounded-2xl bg-paper/95 px-4 py-3 shadow-[0_12px_30px_-10px_rgba(74,46,29,0.35)] backdrop-blur transition-transform hover:-translate-y-0.5 sm:left-[-6%]"
            >
              <span className="block font-display text-lg leading-tight">Classic Mix</span>
              <span className="text-sm text-muted">from {formatPrice(lowestPrice(classic))}</span>
            </Link>
          </div>
        </div>
      </section>

      {/* ---------- Shelf ---------- */}
      <section className="container-x pt-6 pb-24 md:pb-32" aria-labelledby="shelf-title">
        <h2 id="shelf-title" className="sr-only">
          Shop by dry fruit
        </h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-[1.7fr_1fr_1fr_1fr]">
          <Link
            href="/products/classic-mix"
            className="group relative flex min-h-[17rem] flex-col justify-between overflow-hidden rounded-[1.75rem] bg-badam-2 p-6 transition-transform duration-500 ease-[var(--ease-out-quint)] hover:-translate-y-1 sm:col-span-2 lg:col-span-1"
          >
            <div className="relative z-10 max-w-[60%]">
              <span className="text-[0.7rem] font-medium tracking-[0.2em] uppercase text-gold-ink">Best seller</span>
              <p className="mt-2 font-display text-[2rem] leading-tight">Ushar Classic Mix</p>
              <p className="mt-2 text-sm text-muted">All four treasures in one pouch.</p>
            </div>
            <div className="relative z-10 max-w-[58%] text-sm">
              <p className="mb-3 font-medium">from {formatPrice(lowestPrice(classic))}</p>
              <div className="flex flex-wrap gap-2">
                {classic.variants.map((v) => (
                  <span key={v.sku} className="rounded-full border border-akhrot/40 bg-badam-2/70 px-3 py-1 backdrop-blur-sm">
                    {v.grams >= 1000 ? `${v.grams / 1000} kg` : `${v.grams} g`}
                  </span>
                ))}
              </div>
            </div>
            <Image
              src={images.pile.src}
              alt=""
              width={images.pile.width}
              height={images.pile.height}
              quality={70}
              sizes="(min-width: 1024px) 26vw, 70vw"
              className="pointer-events-none absolute -right-8 -bottom-6 w-[56%] transition-transform duration-700 group-hover:scale-105 sm:w-[55%] lg:w-[68%]"
            />
          </Link>
          {shelf.map((c) => (
            <CategoryTile key={c.slug} category={c} note="In every Ushar mix" />
          ))}
        </div>
      </section>

      {/* ---------- Meaning ---------- */}
      <section className="bg-akhrot text-badam" aria-labelledby="meaning-title">
        <div className="container-x grid items-center gap-12 py-24 md:py-32 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="reveal text-center lg:text-left">
            <p lang="ur" dir="rtl" className="text-[6rem] leading-[1.6] text-khubani md:text-[8.5rem]" aria-hidden>
              اُشار
            </p>
          </div>
          <div className="reveal">
            <p className="eyebrow !text-gold-light">From the Shina language</p>
            <h2 id="meaning-title" className="mt-4 text-[2.6rem] md:text-[3.6rem]">
              u·shar <span className="font-sans text-xl tracking-normal text-badam/60 md:text-2xl">noun</span>
            </h2>
            <p className="mt-5 font-display text-2xl leading-snug text-badam/90 md:text-[1.9rem]">
              The handful of dry fruits shared at home: peanuts, badam, akhrot and khubani.
            </p>
            <p className="mt-6 max-w-[52ch] text-badam/70">
              In Gilgit, ushar is put out for guests, passed round on winter evenings and pressed into a child&apos;s hand on the way to
              school. We named the brand after it because that is exactly what we pack.
            </p>
            <Link href="/journal/what-does-ushar-mean" className="mt-8 inline-flex items-center gap-2 border-b border-gold pb-1 text-badam hover:text-white">
              Read the story of the name <ArrowIcon size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* ---------- Four treasures ---------- */}
      <section className="container-x py-24 md:py-32" aria-labelledby="treasures-title">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div className="lg:sticky lg:top-[calc(var(--header-h)+3rem)] lg:self-start">
            <SectionHeading
              eyebrow="What goes in"
              title={<span id="treasures-title">Four treasures of the valley. Nothing else.</span>}
              intro="No raisins to pad the weight, no salt, no sugar, no oil. Every handful has all four."
            />
          </div>
          <ul className="border-t border-rule">
            {treasures.map((t) => (
              <li key={t.name} className="reveal grid grid-cols-[6.5rem_1fr] items-center gap-6 border-b border-rule py-7 sm:grid-cols-[9rem_1fr]">
                <span lang="ur" dir="rtl" className="text-right text-[2rem] leading-[2] text-khubani-ink sm:text-[2.4rem]" aria-hidden>
                  {t.urdu}
                </span>
                <div>
                  <h3 className="text-[1.75rem]">{t.name}</h3>
                  <p className="mt-1 text-muted">{t.line}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ---------- Range ---------- */}
      <section className="bg-paper py-24 md:py-32" aria-labelledby="range-title">
        <div className="container-x">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading eyebrow="The range" title={<span id="range-title">Pouch, tin or gift box</span>} />
            <Link href="/shop" className="btn btn-outline">
              Shop all <ArrowIcon size={18} className="btn-arrow" />
            </Link>
          </div>
          <div className="mt-14 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((p, i) => (
              <ProductCard key={p.slug} product={p} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Process ---------- */}
      <section className="container-x py-24 md:py-32" aria-labelledby="process-title">
        <div className="grid items-center gap-14 lg:grid-cols-[1fr_1fr] lg:gap-20">
          <div className="relative order-2 mx-auto w-full max-w-md lg:order-1">
            <div className="arch absolute inset-x-[8%] top-[6%] bottom-0 bg-badam-2" aria-hidden />
            <Image
              src={images.pouchBack.src}
              alt={images.pouchBack.alt}
              width={images.pouchBack.width}
              height={images.pouchBack.height}
              quality={82}
              sizes="(min-width: 1024px) 28vw, 80vw"
              className="parallax-up relative mx-auto w-[78%] drop-shadow-[0_30px_30px_rgba(74,46,29,0.25)]"
            />
          </div>
          <div className="order-1 lg:order-2">
            <SectionHeading eyebrow="From valley to pouch" title={<span id="process-title">How every pack is made</span>} />
            <ol className="mt-10 space-y-0">
              {process.map((step, i) => (
                <li key={step.title} className="reveal grid grid-cols-[3.5rem_1fr] gap-4 border-t border-rule py-6">
                  <span className="font-display text-3xl text-khubani-ink" aria-hidden>
                    {i + 1}
                  </span>
                  <div>
                    <h3 className="text-2xl">{step.title}</h3>
                    <p className="mt-1 text-muted">{step.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* ---------- Gift edition ---------- */}
      <section className="bg-pine text-badam" aria-labelledby="gift-title">
        <div className="container-x grid items-center gap-12 py-24 md:py-28 lg:grid-cols-[0.85fr_1.15fr]">
          <div className="reveal">
            <p className="eyebrow !text-gold-light">Gift edition</p>
            <h2 id="gift-title" className="mt-4 text-[2.6rem] leading-[1.05] md:text-[3.6rem]">
              For Eid, for weddings, for the people who matter.
            </h2>
            <p className="mt-6 max-w-[44ch] text-badam/75">
              The four treasures in a pine green box with a lift-off lid and a seal applied by hand in Gilgit. Add a note at checkout and
              we will tuck it inside.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/products/gift-edition-box" className="btn btn-light">
                See the gift box <ArrowIcon size={18} className="btn-arrow" />
              </Link>
              <Link href="/contact" className="btn border border-badam/40 text-badam hover:bg-badam/10">
                Corporate orders
              </Link>
            </div>
          </div>
          <div className="reveal relative">
            <Image
              src={images.giftLid.src}
              alt={images.giftLid.alt}
              width={images.giftLid.width}
              height={images.giftLid.height}
              quality={82}
              sizes="(min-width: 1024px) 55vw, 100vw"
              className="rounded-[1.5rem] shadow-[0_40px_60px_-30px_rgba(0,0,0,0.6)] ring-1 ring-gold/40"
            />
            <Image
              src={images.seal.src}
              alt=""
              width={180}
              height={180}
              quality={82}
              className="absolute -bottom-8 -left-4 w-24 drop-shadow-[0_12px_18px_rgba(0,0,0,0.35)] md:w-32"
            />
          </div>
        </div>
      </section>

      {/* ---------- Promise ---------- */}
      <section className="border-b border-rule" aria-label="Our promise">
        <ul className="container-x grid gap-8 py-14 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { icon: CashIcon, title: "Cash on delivery", text: "Pay the rider when it arrives, anywhere in Pakistan." },
            { icon: TruckIcon, title: "Delivered in days", text: `Usually ${site.shipping.days} after we confirm.` },
            { icon: LeafIcon, title: "Nothing added", text: "No salt, sugar, oil, colour or preservatives." },
            { icon: MountainIcon, title: "Straight from GB", text: "Bought from growers, packed by us in Gilgit." },
          ].map(({ icon: Icon, title, text }) => (
            <li key={title} className="flex gap-4">
              <Icon size={26} className="mt-0.5 shrink-0 text-khubani-ink" />
              <div>
                <h3 className="font-sans text-base font-medium">{title}</h3>
                <p className="mt-1 text-sm text-muted">{text}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      {/* ---------- Journal ---------- */}
      <section className="container-x py-24 md:py-32" aria-labelledby="journal-title">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading eyebrow="Journal" title={<span id="journal-title">Notes from the valley</span>} />
          <Link href="/journal" className="btn btn-outline">
            All articles <ArrowIcon size={18} className="btn-arrow" />
          </Link>
        </div>
        <div className="mt-14 grid gap-10 md:grid-cols-3">
          {articles.map((a) => (
            <article key={a.slug} className="group relative">
              <div className="relative aspect-[4/3] overflow-hidden rounded-[1.5rem] bg-badam-2">
                <Image
                  src={a.image.src}
                  alt=""
                  fill
                  quality={70}
                  sizes="(min-width: 768px) 30vw, 90vw"
                  className={`transition-transform duration-700 group-hover:scale-105 ${a.image.width / a.image.height > 1.2 ? "object-cover" : "object-contain p-6"}`}
                />
              </div>
              <p className="mt-5 text-xs tracking-[0.2em] text-gold-ink uppercase">
                {a.tag} · {a.readMinutes} min read
              </p>
              <h3 className="mt-2 text-2xl leading-snug">
                <Link href={`/journal/${a.slug}`} className="after:absolute after:inset-0 after:content-['']">
                  {a.title}
                </Link>
              </h3>
            </article>
          ))}
        </div>
      </section>

      {/* ---------- FAQ ---------- */}
      <section className="bg-paper py-24 md:py-28" aria-labelledby="faq-title">
        <div className="container-x grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <SectionHeading
            eyebrow="Questions"
            title={<span id="faq-title">Before you order</span>}
            intro={
              <>
                Anything else?{" "}
                <Link href="/faq" className="text-khubani-ink underline underline-offset-4">
                  See all questions
                </Link>
                .
              </>
            }
          />
          <FaqList items={homeFaq} />
        </div>
      </section>
    </>
  );
}
