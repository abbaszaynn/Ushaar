import type { Category, Product } from "./catalog";
import { absoluteUrl, site } from "./site";

const ORG_ID = `${site.url}/#organization`;
const SITE_ID = `${site.url}/#website`;

export function organizationSchema() {
  const sameAs = Object.values(site.social).filter(Boolean);
  return {
    "@context": "https://schema.org",
    "@type": ["Organization", "OnlineStore"],
    "@id": ORG_ID,
    name: site.name,
    alternateName: "Ushar Dry Fruits",
    url: site.url,
    logo: absoluteUrl("/icon.png"),
    slogan: site.tagline,
    description: site.description,
    address: {
      "@type": "PostalAddress",
      addressLocality: site.address.locality,
      addressRegion: site.address.region,
      addressCountry: site.address.country,
    },
    areaServed: { "@type": "Country", name: "Pakistan" },
    ...(site.whatsapp ? { telephone: `+${site.whatsapp}` } : {}),
    ...(site.email ? { email: site.email } : {}),
    ...(sameAs.length ? { sameAs } : {}),
    hasMerchantReturnPolicy: returnPolicy(),
  };
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": SITE_ID,
    name: site.name,
    url: site.url,
    inLanguage: "en-PK",
    publisher: { "@id": ORG_ID },
  };
}

function returnPolicy() {
  return {
    "@type": "MerchantReturnPolicy",
    applicableCountry: "PK",
    returnPolicyCategory: "https://schema.org/MerchantReturnFiniteReturnWindow",
    merchantReturnDays: 3,
    returnMethod: "https://schema.org/ReturnByMail",
    returnFees: "https://schema.org/FreeReturn",
  };
}

function shippingDetails(price: number) {
  return {
    "@type": "OfferShippingDetails",
    shippingRate: {
      "@type": "MonetaryAmount",
      value: price >= site.shipping.freeOver ? 0 : site.shipping.flatFee,
      currency: "PKR",
    },
    shippingDestination: { "@type": "DefinedRegion", addressCountry: "PK" },
    deliveryTime: {
      "@type": "ShippingDeliveryTime",
      handlingTime: { "@type": "QuantitativeValue", minValue: 0, maxValue: 1, unitCode: "DAY" },
      transitTime: { "@type": "QuantitativeValue", minValue: 2, maxValue: 5, unitCode: "DAY" },
    },
  };
}

export function productSchema(product: Product) {
  const url = absoluteUrl(`/products/${product.slug}`);
  const offers = product.variants.map((v) => ({
    "@type": "Offer",
    sku: v.sku,
    url: `${url}?size=${v.grams}`,
    price: v.price,
    priceCurrency: "PKR",
    availability:
      product.status === "available" && v.inStock ? "https://schema.org/InStock" : "https://schema.org/OutOfStock",
    itemCondition: "https://schema.org/NewCondition",
    seller: { "@id": ORG_ID },
    shippingDetails: shippingDetails(v.price),
    hasMerchantReturnPolicy: returnPolicy(),
  }));

  const base = {
    "@context": "https://schema.org",
    name: product.name,
    description: product.seoDescription,
    image: product.gallery.map((g) => absoluteUrl(g.src)),
    brand: { "@type": "Brand", name: site.name },
    countryOfOrigin: { "@type": "Country", name: "Pakistan" },
    url,
  };

  if (product.variants.length > 1) {
    return {
      ...base,
      "@type": "ProductGroup",
      productGroupID: product.slug,
      variesBy: "https://schema.org/size",
      hasVariant: product.variants.map((v, i) => ({
        "@type": "Product",
        sku: v.sku,
        name: `${product.name}, ${v.label} ${v.grams >= 1000 ? `${v.grams / 1000} kg` : `${v.grams} g`}`,
        size: `${v.grams} g`,
        image: absoluteUrl(v.image.src),
        offers: offers[i],
      })),
    };
  }
  return { ...base, "@type": "Product", sku: product.variants[0].sku, offers: offers[0] };
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function faqSchema(faq: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

export function collectionSchema(category: Category, products: Product[]) {
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: category.name,
    description: category.seoDescription,
    url: absoluteUrl(`/shop/${category.slug}`),
    isPartOf: { "@id": SITE_ID },
    mainEntity: {
      "@type": "ItemList",
      itemListElement: products.map((p, i) => ({
        "@type": "ListItem",
        position: i + 1,
        url: absoluteUrl(`/products/${p.slug}`),
        name: p.name,
      })),
    },
  };
}

export function articleSchema(a: { title: string; description: string; slug: string; date: string; image: string }) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: a.title,
    description: a.description,
    datePublished: a.date,
    dateModified: a.date,
    image: absoluteUrl(a.image),
    mainEntityOfPage: absoluteUrl(`/journal/${a.slug}`),
    author: { "@type": "Organization", name: site.name, url: site.url },
    publisher: { "@id": ORG_ID },
    inLanguage: "en-PK",
  };
}
