import type { Metadata, Viewport } from "next";
import { Jost, Marcellus, Noto_Nastaliq_Urdu } from "next/font/google";
import "./globals.css";
import { AnnouncementBar } from "@/components/layout/announcement-bar";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { CartProvider } from "@/components/cart/cart-provider";
import { CartDrawer } from "@/components/cart/cart-drawer";
import { JsonLd } from "@/components/json-ld";
import { getCartVariants } from "@/lib/catalog";
import { organizationSchema, websiteSchema } from "@/lib/schema";
import { site } from "@/lib/site";

const marcellus = Marcellus({ weight: "400", subsets: ["latin"], variable: "--font-marcellus", display: "swap" });
const jost = Jost({ subsets: ["latin"], variable: "--font-jost", display: "swap" });
const nastaliq = Noto_Nastaliq_Urdu({
  subsets: ["arabic"],
  variable: "--font-nastaliq",
  display: "swap",
  preload: false,
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Ushar | Dry Fruits from Gilgit-Baltistan, Delivered Across Pakistan",
    template: "%s | Ushar",
  },
  description: site.description,
  applicationName: site.name,
  keywords: [
    "dry fruits online Pakistan",
    "Gilgit-Baltistan dry fruits",
    "mix dry fruits",
    "badam",
    "akhrot",
    "khubani",
    "dry fruit gift box",
    "ushar",
  ],
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  publisher: site.name,
  formatDetection: { telephone: false, address: false, email: false },
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: site.locale,
    url: site.url,
    siteName: site.name,
    title: "Ushar | Pure from the peaks",
    description: site.description,
  },
  twitter: { card: "summary_large_image", title: "Ushar | Pure from the peaks", description: site.description },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
  },
  category: "food",
  verification: {
    google: process.env.GOOGLE_SITE_VERIFICATION || undefined,
    other: process.env.BING_SITE_VERIFICATION ? { "msvalidate.01": process.env.BING_SITE_VERIFICATION } : undefined,
  },
};

export const viewport: Viewport = {
  themeColor: "#4A2E1D",
  colorScheme: "light",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-PK" className={`${marcellus.variable} ${jost.variable} ${nastaliq.variable}`}>
      <body className="min-h-dvh">
        <a
          href="#main"
          className="sr-only-focusable fixed top-3 left-3 z-[60] rounded-full bg-akhrot px-5 py-3 text-sm text-badam"
        >
          Skip to content
        </a>
        <CartProvider variants={getCartVariants()}>
          <AnnouncementBar />
          <Header />
          <main id="main">{children}</main>
          <Footer />
          <CartDrawer freeOver={site.shipping.freeOver} flatFee={site.shipping.flatFee} />
        </CartProvider>
        <JsonLd data={[organizationSchema(), websiteSchema()]} />
      </body>
    </html>
  );
}
