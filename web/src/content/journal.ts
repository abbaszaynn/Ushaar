export type Block =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "answer"; text: string };

export type Article = {
  slug: string;
  title: string;
  description: string;
  date: string;
  readMinutes: number;
  image: { src: string; alt: string; width: number; height: number };
  tag: string;
  blocks: Block[];
  related: { href: string; label: string };
};

export const articles: Article[] = [
  {
    slug: "what-does-ushar-mean",
    title: "What does ushar mean?",
    description:
      "Ushar is a word from Shina, the language of Gilgit, for the mix of dry fruits shared at home. Here is where the name of our brand comes from.",
    date: "2026-12-01",
    readMinutes: 3,
    tag: "Our name",
    image: {
      src: "/images/nuts-pile.webp",
      alt: "Almonds, walnuts and nut pieces falling onto a pile",
      width: 1400,
      height: 912,
    },
    blocks: [
      {
        type: "answer",
        text: "Ushar is the Shina word for a mix of dry fruits: peanuts, badam (almonds), akhrot (walnuts) and khubani (apricots), shared by the handful at home in Gilgit-Baltistan.",
      },
      { type: "h2", text: "A word from Gilgit" },
      {
        type: "p",
        text: "Shina is spoken across Gilgit, Diamer and parts of the surrounding valleys. In homes there, a bowl of dry fruit is how a guest is welcomed and how a winter evening passes. That bowl, and the handful taken from it, is ushar.",
      },
      {
        type: "p",
        text: "We chose the word because it describes exactly what we sell. Not a luxury product invented for a shelf, but the everyday mix that families in the north have always kept at home.",
      },
      { type: "h2", text: "Why four ingredients" },
      {
        type: "p",
        text: "A household ushar is made from what the valleys grow and what keeps through winter. We kept the mix to four: peanuts for crunch, badam for richness, akhrot for depth and khubani for sweetness. Nothing is added to them.",
      },
      { type: "h2", text: "How to say it" },
      {
        type: "p",
        text: "Say it oo-SHAR, with the stress on the second syllable. In Urdu script it is written اُشار.",
      },
    ],
    related: { href: "/products/classic-mix", label: "Try the Ushar Classic Mix" },
  },
  {
    slug: "how-to-store-dry-fruits",
    title: "How to store dry fruits so they stay fresh",
    description:
      "Practical ways to keep almonds, walnuts, peanuts and dried apricots fresh at home in Pakistan's heat: airtight jars, the fridge, and what to avoid.",
    date: "2026-12-01",
    readMinutes: 4,
    tag: "At home",
    image: {
      src: "/images/pouch-back.webp",
      alt: "Back of the Ushar family pack with storage instructions",
      width: 800,
      height: 1154,
    },
    blocks: [
      {
        type: "answer",
        text: "Keep dry fruits sealed, cool, dry and out of sunlight. Close the pack after every use. In summer, or if you will take more than a month to finish them, keep nuts in the fridge; walnuts especially.",
      },
      { type: "h2", text: "Why dry fruits go stale" },
      {
        type: "p",
        text: "Nuts are rich in natural oils. Heat, light and air slowly break those oils down, which is what makes an old walnut taste bitter. Dried apricots have the opposite problem: they pick up moisture from humid air and can turn sticky or grow mould.",
      },
      { type: "h2", text: "The simple rules" },
      {
        type: "ul",
        items: [
          "Reseal the pouch every time, pressing out the air before closing the zip.",
          "Store away from the stove, the window and the top of the fridge, where it is warm.",
          "Use clean, dry hands or a spoon, so no moisture gets in.",
          "Move large quantities into airtight glass jars.",
        ],
      },
      { type: "h2", text: "When to use the fridge" },
      {
        type: "p",
        text: "From May to September in most of Pakistan, kitchen temperatures are high enough to shorten the life of nuts. A sealed jar in the fridge keeps walnuts and almonds tasting fresh for months. Let them come to room temperature before opening the jar, so condensation does not form inside.",
      },
      { type: "h2", text: "Signs a nut has gone off" },
      {
        type: "ul",
        items: [
          "A sharp, paint-like or bitter smell.",
          "A soft or rubbery texture instead of a snap.",
          "Any sign of mould or insects: throw it away.",
        ],
      },
    ],
    related: { href: "/shop/mixes", label: "Shop resealable Ushar pouches" },
  },
  {
    slug: "how-much-dry-fruit-a-day",
    title: "A handful a day: how much dry fruit to eat",
    description:
      "How big is a handful of nuts? Common serving sizes for almonds, walnuts, peanuts and dried apricots, and easy ways to add them to a Pakistani breakfast.",
    date: "2026-12-01",
    readMinutes: 4,
    tag: "Eating well",
    image: {
      src: "/images/giftbox-open.webp",
      alt: "An open box of almonds, walnuts and nut pieces",
      width: 1180,
      height: 580,
    },
    blocks: [
      {
        type: "answer",
        text: "A common guide for nuts is about 30 grams a day, roughly a small handful. For dried apricots, a portion is also about 30 grams, or three to four whole apricots. Nuts are energy-dense, so a handful is enough.",
      },
      { type: "h2", text: "What 30 grams looks like" },
      {
        type: "ul",
        items: [
          "Almonds (badam): about 20 to 25 nuts.",
          "Walnuts (akhrot): about 7 halves.",
          "Peanuts: a small cupped handful.",
          "Dried apricots (khubani): three to four whole fruit.",
        ],
      },
      { type: "h2", text: "Easy ways to eat your handful" },
      {
        type: "ul",
        items: [
          "Stir chopped nuts and khubani into doodh dalia or porridge.",
          "Top kheer, sheer khurma or yoghurt with a spoon of the mix.",
          "Keep a small jar at your desk instead of biscuits.",
          "Soak almonds overnight if you find them easier to digest that way.",
        ],
      },
      { type: "h2", text: "A note on health" },
      {
        type: "p",
        text: "This is general food information, not medical advice. If you have a nut allergy, diabetes or follow a diet set by a doctor, ask them how much is right for you. Ushar mixes contain peanuts and tree nuts.",
      },
    ],
    related: { href: "/products/classic-mix", label: "Get your daily handful" },
  },
];

export function getArticle(slug: string) {
  return articles.find((a) => a.slug === slug);
}
