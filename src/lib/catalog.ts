/**
 * Product catalogue. This is the single source of truth for products, prices and stock.
 * The order API re-reads prices from here, so a shopper can never change a price in the browser.
 *
 * PLACEHOLDER PRICES: every `price` below is a placeholder until the Ushar team confirms the price list.
 * To connect Shopify later, replace the functions at the bottom of this file with Storefront API calls;
 * the rest of the site only talks to these functions.
 */

export type CategorySlug = "mixes" | "gift-edition" | "badam" | "akhrot" | "khubani" | "peanuts";

export type Category = {
  slug: CategorySlug;
  name: string;
  /** Urdu name, shown in Nastaliq */
  urdu: string;
  english: string;
  /** <title> for the category page */
  seoTitle: string;
  seoDescription: string;
  intro: string;
  /** Longer, indexable copy shown under the products */
  body: { heading: string; text: string }[];
  faq: { q: string; a: string }[];
  tone: "badam" | "akhrot" | "khubani" | "pine";
};

export type Variant = {
  sku: string;
  label: string;
  grams: number;
  price: number;
  /** Price before discount. Leave undefined: Ushar does not run permanent fake discounts. */
  compareAt?: number;
  image: ProductImage;
  inStock: boolean;
};

export type ProductImage = { src: string; alt: string; width: number; height: number };

export type Product = {
  slug: string;
  name: string;
  urdu: string;
  category: CategorySlug;
  status: "available" | "coming-soon";
  short: string;
  seoTitle: string;
  seoDescription: string;
  description: string[];
  ingredients: string;
  origin: string;
  storage: string;
  allergens: string;
  pack: string;
  gallery: ProductImage[];
  variants: Variant[];
  faq: { q: string; a: string }[];
  badge?: string;
  /** Variant selected when the product page opens. */
  defaultSku?: string;
};

const img = {
  pouchSingle: {
    src: "/images/pouch-single.webp",
    alt: "Ushar Classic Mix single pouch in badam cream, with falling almonds and walnuts on the front",
    width: 600,
    height: 875,
  },
  pouchFamily: {
    src: "/images/pouch-family.webp",
    alt: "Ushar Classic Mix family pack in akhrot brown with an orange tear-and-reseal strip",
    width: 800,
    height: 1156,
  },
  pouchBack: {
    src: "/images/pouch-back.webp",
    alt: "Back of the Ushar family pack listing ingredients, origin in Gilgit-Baltistan and storage",
    width: 800,
    height: 1154,
  },
  tin: {
    src: "/images/tin.webp",
    alt: "Lid of the Ushar premium round tin with circular lettering reading Pure from the peaks",
    width: 880,
    height: 880,
  },
  giftLid: {
    src: "/images/giftbox-lid.webp",
    alt: "Pine green Ushar gift box lid reading Four treasures of the valley",
    width: 1180,
    height: 542,
  },
  giftOpen: {
    src: "/images/giftbox-open.webp",
    alt: "Open Ushar gift box showing almonds, walnuts and pistachio pieces",
    width: 1180,
    height: 580,
  },
  seal: {
    src: "/images/seal.webp",
    alt: "Ushar seal sticker reading Hand-packed in Gilgit",
    width: 356,
    height: 356,
  },
  pile: {
    src: "/images/nuts-pile.webp",
    alt: "Almonds, walnuts and nut pieces falling onto a pile",
    width: 1400,
    height: 912,
  },
} satisfies Record<string, ProductImage>;

export const images = img;

const mixFaq = [
  {
    q: "What is in the Ushar Classic Mix?",
    a: "Four things and nothing else: peanuts, badam (almonds), akhrot (walnuts) and khubani (dried apricots) from Gilgit-Baltistan. No salt, sugar, oil or preservatives are added.",
  },
  {
    q: "How long does it stay fresh?",
    a: "Keep the pouch sealed in a cool, dry place and use it within the best-before date printed on the back. After opening, press the zip closed every time. In hot months, keeping it in the fridge keeps the walnuts tasting sweet for longer.",
  },
  {
    q: "Can I pay cash on delivery?",
    a: "Yes. Cash on delivery is available across Pakistan. You pay the rider when your order arrives.",
  },
];

export const categories: Category[] = [
  {
    slug: "mixes",
    name: "Ushar Mixes",
    urdu: "اُشار",
    english: "Mixes",
    seoTitle: "Mix Dry Fruits Online in Pakistan | Ushar Classic Mix",
    seoDescription:
      "Buy the Ushar Classic Mix of peanuts, badam, akhrot and khubani from Gilgit-Baltistan. Sun-dried, nothing added, hand-packed in Gilgit. Cash on delivery across Pakistan.",
    intro:
      "Ushar is the Shina word for the handful of dry fruits shared at home. Our mixes keep that handful exactly as it is served in Gilgit: four dry fruits, in honest proportions, with nothing added.",
    body: [
      {
        heading: "What makes a good dry fruit mix",
        text: "Most mixes are padded with cheap raisins, salted chickpeas or broken pieces. A good mix is mostly whole nuts and fruit, so each handful has almonds, walnut halves, peanuts and a piece of apricot. Ushar uses four ingredients only, all from Gilgit-Baltistan, and you can see every one of them through the story on the back of the pack.",
      },
      {
        heading: "Single, family or premium tin",
        text: "The single pouch is sized for one person's week of snacking or an office drawer. The family pack is for a household that puts a bowl out for guests. The premium tin is for keeping on the table through winter, or for gifting.",
      },
    ],
    faq: mixFaq,
    tone: "badam",
  },
  {
    slug: "gift-edition",
    name: "Gift Edition",
    urdu: "تحفہ",
    english: "Gifts",
    seoTitle: "Dry Fruit Gift Box in Pakistan | Ushar Gift Edition",
    seoDescription:
      "The Ushar Gift Edition: four treasures of the valley in a pine green lift-off gift box. A dry fruit gift for Eid, weddings and corporate gifting, delivered across Pakistan.",
    intro:
      "Four treasures of the valley, packed in a pine green box with a lift-off lid and a seal sticker hand-applied in Gilgit. Made for Eid, weddings and the people you work with.",
    body: [
      {
        heading: "A gift that is eaten, not stored",
        text: "Dry fruit is the gift Pakistani families have always given in winter and at Eid. The Ushar Gift Edition keeps that tradition and makes it look as good as it tastes: a matte pine box, leaf gold details and the mix visible as soon as the lid lifts.",
      },
      {
        heading: "Corporate and wedding orders",
        text: "Ordering for a team, a mehndi or a client list? Message us before you order and we can plan quantities, delivery dates and a note inside each box.",
      },
    ],
    faq: [
      {
        q: "Can you deliver a gift directly to someone else?",
        a: "Yes. Enter their name, phone number and address at checkout, and add your message in the order note.",
      },
      {
        q: "Do you take bulk orders for weddings or companies?",
        a: "Yes. Message us with the number of boxes and the date you need them, and we will confirm availability before you pay anything.",
      },
    ],
    tone: "pine",
  },
  {
    slug: "badam",
    name: "Badam",
    urdu: "بادام",
    english: "Almonds",
    seoTitle: "Badam (Almonds) from Gilgit-Baltistan | Ushar",
    seoDescription:
      "Badam (almonds) from growers in Gilgit-Baltistan, sun-dried and hand-packed in Gilgit by Ushar. Join the list to hear when single-ingredient badam packs launch.",
    intro:
      "Badam is the backbone of every Ushar handful. Our almonds come from growers in Gilgit-Baltistan and are packed with nothing added.",
    body: [
      {
        heading: "Mountain almonds",
        text: "Almond trees in the valleys of Gilgit-Baltistan flower early in spring and are harvested in late summer. The nuts are dried in the sun before shelling. Today you will find them in the Ushar Classic Mix; single-ingredient packs are on the way.",
      },
    ],
    faq: [
      {
        q: "When will badam be sold on its own?",
        a: "Soon. Join the list on this page and we will tell you the day it launches. Until then, badam is in every Ushar Classic Mix.",
      },
    ],
    tone: "akhrot",
  },
  {
    slug: "akhrot",
    name: "Akhrot",
    urdu: "اخروٹ",
    english: "Walnuts",
    seoTitle: "Akhrot (Walnuts) from Gilgit-Baltistan | Ushar",
    seoDescription:
      "Akhrot (walnuts) from the valleys of Gilgit-Baltistan, hand-packed in Gilgit by Ushar. Join the list for single-ingredient akhrot packs.",
    intro:
      "Akhrot gives the Ushar handful its richness. Our walnuts come from old trees in the valleys of Gilgit-Baltistan.",
    body: [
      {
        heading: "Why walnuts need care",
        text: "Walnuts are high in natural oils, which is why they taste so good and also why they go stale faster than almonds. We pack in resealable pouches, and recommend keeping opened packs cool, or in the fridge in summer.",
      },
    ],
    faq: [
      {
        q: "When will akhrot be sold on its own?",
        a: "Soon. Join the list on this page and we will tell you the day it launches. Until then, akhrot is in every Ushar Classic Mix.",
      },
    ],
    tone: "khubani",
  },
  {
    slug: "khubani",
    name: "Khubani",
    urdu: "خوبانی",
    english: "Apricots",
    seoTitle: "Khubani (Dried Apricots) from Gilgit-Baltistan | Ushar",
    seoDescription:
      "Khubani, sun-dried apricots from Gilgit-Baltistan, hand-packed by Ushar in Gilgit. Join the list for single-ingredient khubani packs.",
    intro:
      "Khubani is the sweetness in the Ushar handful. Apricots are the fruit Gilgit-Baltistan is best known for, and we dry ours in the sun.",
    body: [
      {
        heading: "The fruit of the valleys",
        text: "Every summer, rooftops across Gilgit-Baltistan turn orange with apricots laid out to dry. Sun-drying concentrates the sugar without anything added. You will find our khubani in every Ushar Classic Mix; single packs are coming.",
      },
    ],
    faq: [
      {
        q: "When will khubani be sold on its own?",
        a: "Soon. Join the list on this page and we will tell you the day it launches. Until then, khubani is in every Ushar Classic Mix.",
      },
    ],
    tone: "pine",
  },
  {
    slug: "peanuts",
    name: "Peanuts",
    urdu: "مونگ پھلی",
    english: "Peanuts",
    seoTitle: "Peanuts for Ushar Dry Fruit Mix | Ushar",
    seoDescription:
      "Peanuts, the everyday member of the Ushar handful from Gilgit-Baltistan. Join the list for single-ingredient peanut packs from Ushar.",
    intro: "Peanuts make the Ushar handful an everyday one: crunchy, filling and loved by every age.",
    body: [
      {
        heading: "The everyday nut",
        text: "In winter, a paper cone of peanuts is the most shared snack in Pakistan. In the Ushar mix they balance the richer walnuts and almonds. Single packs are coming.",
      },
    ],
    faq: [
      {
        q: "Does the Ushar mix contain peanuts?",
        a: "Yes. Every Ushar Classic Mix contains peanuts and tree nuts. It is not suitable for anyone with a peanut or tree nut allergy.",
      },
    ],
    tone: "badam",
  },
];

const mixDescription = [
  "In Shina, the language of Gilgit, ushar is the handful of dry fruits that is shared at home: put out for guests, passed around on winter evenings, pressed into a child's hand on the way to school. The Ushar Classic Mix is that handful, packed.",
  "It has four ingredients: peanuts, badam (almonds), akhrot (walnuts) and khubani (dried apricots). We buy straight from growers in Gilgit-Baltistan, dry the fruit in the sun, sort it by hand and pack it in Gilgit with nothing added. No salt, sugar, oil, colour or preservatives.",
  "Eat it as it is, add it to your morning doodh dalia or kheer, or keep a bowl on the table through winter. The pouch tears open at the top and reseals with a zip, so the last handful tastes like the first.",
];

export const products: Product[] = [
  {
    slug: "classic-mix",
    name: "Ushar Classic Mix",
    urdu: "اُشار",
    category: "mixes",
    status: "available",
    badge: "Best seller",
    defaultSku: "USH-CM-500",
    short: "Peanuts, badam, akhrot and khubani from Gilgit-Baltistan. Nothing added.",
    seoTitle: "Ushar Classic Mix: Peanuts, Badam, Akhrot & Khubani",
    seoDescription:
      "The Ushar Classic Mix of peanuts, badam, akhrot and khubani from Gilgit-Baltistan. Sun-dried, nothing added, resealable pouch. Cash on delivery across Pakistan.",
    description: mixDescription,
    ingredients: "Peanuts, almonds (badam), walnuts (akhrot), dried apricots (khubani).",
    origin: "Gilgit-Baltistan, Pakistan. Packed by Ushar in Gilgit.",
    storage: "Keep in a cool, dry place away from sunlight. Reseal after opening.",
    allergens: "Contains peanuts and tree nuts.",
    pack: "Zip-lock kraft pouch with a matte print and a tear-and-reseal top.",
    gallery: [img.pouchFamily, img.pouchSingle, img.pouchBack, img.pile],
    variants: [
      { sku: "USH-CM-250", label: "Single", grams: 250, price: 950, image: img.pouchSingle, inStock: true },
      { sku: "USH-CM-500", label: "Family", grams: 500, price: 1850, image: img.pouchFamily, inStock: true },
      { sku: "USH-CM-1000", label: "Family", grams: 1000, price: 3600, image: img.pouchFamily, inStock: true },
    ],
    faq: mixFaq,
  },
  {
    slug: "premium-mix-tin",
    name: "Ushar Premium Mix Tin",
    urdu: "اُشار",
    category: "mixes",
    status: "available",
    short: "The Classic Mix in a keepsake round tin, for the table or for gifting.",
    seoTitle: "Ushar Premium Dry Fruit Mix in a Round Tin",
    seoDescription:
      "The Ushar dry fruit mix of peanuts, badam, akhrot and khubani in a premium round tin. A dry fruit gift from Gilgit-Baltistan, delivered across Pakistan with cash on delivery.",
    description: [
      "The premium tin carries the same four dry fruits as the Classic Mix in a round tin you will want to keep. Its lid is wrapped in the words that sum up Ushar: dry fruit mix, pure from the peaks, natural, Gilgit-Baltistan.",
      ...mixDescription.slice(1, 2),
      "Once the mix is gone, the tin stays: for sugar, for tea, for the next batch of Ushar.",
    ],
    ingredients: "Peanuts, almonds (badam), walnuts (akhrot), dried apricots (khubani).",
    origin: "Gilgit-Baltistan, Pakistan. Packed by Ushar in Gilgit.",
    storage: "Keep the lid closed in a cool, dry place.",
    allergens: "Contains peanuts and tree nuts.",
    pack: "Round tin with lid and side band.",
    gallery: [img.tin, img.pile],
    variants: [{ sku: "USH-TIN-500", label: "Tin", grams: 500, price: 2450, image: img.tin, inStock: true }],
    faq: mixFaq,
  },
  {
    slug: "gift-edition-box",
    name: "Ushar Gift Edition Box",
    urdu: "تحفہ",
    category: "gift-edition",
    status: "available",
    badge: "Gift edition",
    short: "Four treasures of the valley in a pine green box with a lift-off lid.",
    seoTitle: "Ushar Gift Edition: Dry Fruit Gift Box for Eid & Weddings",
    seoDescription:
      "Four treasures of the valley in a pine green lift-off gift box. The Ushar dry fruit gift box for Eid, weddings and corporate gifting, delivered across Pakistan.",
    description: [
      "Four treasures of the valley: peanuts, badam, akhrot and khubani from Gilgit-Baltistan, packed in a pine green box with a lift-off lid and sealed by hand in Gilgit.",
      "The Gift Edition is made for the moments when dry fruit is the gift: Eid visits, wedding favours, a thank-you to a client, a winter box for your parents. Add a note at checkout and we will tuck it inside.",
    ],
    ingredients: "Peanuts, almonds (badam), walnuts (akhrot), dried apricots (khubani).",
    origin: "Gilgit-Baltistan, Pakistan. Packed by Ushar in Gilgit.",
    storage: "Keep in a cool, dry place. Once opened, move the mix to an airtight jar.",
    allergens: "Contains peanuts and tree nuts.",
    pack: "Rigid gift box with a lift-off lid and Ushar seal sticker.",
    gallery: [img.giftLid, img.giftOpen, img.pile],
    variants: [
      { sku: "USH-GIFT-750", label: "Gift box", grams: 750, price: 3950, image: img.giftLid, inStock: true },
    ],
    faq: [
      {
        q: "Can I add a message?",
        a: "Yes. Write it in the order note at checkout and we will hand-write it on a card inside the box.",
      },
      ...mixFaq.slice(1),
    ],
  },
];

/* ---------- data access (swap these for Shopify Storefront API calls later) ---------- */

export function getCategories(): Category[] {
  return categories;
}

export function getCategory(slug: string): Category | undefined {
  return categories.find((c) => c.slug === slug);
}

export function getProducts(): Product[] {
  return products;
}

export function getProduct(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getProductsByCategory(slug: CategorySlug): Product[] {
  if (slug === "badam" || slug === "akhrot" || slug === "khubani" || slug === "peanuts") {
    // Single-ingredient packs are not on sale yet; every mix contains the ingredient.
    return products.filter((p) => p.category === "mixes");
  }
  return products.filter((p) => p.category === slug);
}

const variantIndex = new Map<string, { product: Product; variant: Variant }>(
  products.flatMap((product) => product.variants.map((variant) => [variant.sku, { product, variant }] as const)),
);

export function getVariant(sku: string) {
  return variantIndex.get(sku);
}

export function getCartVariants(): Record<string, import("./cart-types").CartVariant> {
  return Object.fromEntries(
    products.flatMap((p) =>
      p.variants.map((v) => [
        v.sku,
        {
          sku: v.sku,
          slug: p.slug,
          name: p.name,
          label: v.label,
          grams: v.grams,
          price: v.price,
          image: v.image.src,
          inStock: v.inStock && p.status === "available",
        },
      ]),
    ),
  );
}

export function lowestPrice(product: Product): number {
  return Math.min(...product.variants.map((v) => v.price));
}
