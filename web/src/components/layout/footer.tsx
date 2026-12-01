import Link from "next/link";
import { cacheLife } from "next/cache";
import { site, whatsappLink } from "@/lib/site";
import { WhatsAppIcon } from "@/components/icons";

const columns = [
  {
    title: "Shop",
    links: [
      { href: "/shop", label: "All products" },
      { href: "/products/classic-mix", label: "Classic Mix" },
      { href: "/products/premium-mix-tin", label: "Premium tin" },
      { href: "/shop/gift-edition", label: "Gift edition" },
    ],
  },
  {
    title: "Ushar",
    links: [
      { href: "/about", label: "Our story" },
      { href: "/journal", label: "Journal" },
      { href: "/journal/what-does-ushar-mean", label: "What ushar means" },
      { href: "/contact", label: "Contact" },
    ],
  },
  {
    title: "Help",
    links: [
      { href: "/faq", label: "Questions" },
      { href: "/shipping-and-returns", label: "Delivery and returns" },
      { href: "/privacy", label: "Privacy" },
      { href: "/terms", label: "Terms" },
    ],
  },
];

async function currentYear() {
  "use cache";
  cacheLife("days");
  return new Date().getFullYear();
}

export async function Footer() {
  const year = await currentYear();
  const wa = whatsappLink("Assalam o alaikum Ushar, I have a question.");
  const socials = Object.entries(site.social).filter(([, url]) => Boolean(url)) as [string, string][];
  return (
    <footer className="bg-akhrot text-badam">
      <div className="container-x grid gap-14 py-16 md:grid-cols-[1.3fr_2fr] md:py-20">
        <div className="max-w-sm">
          <p className="wordmark text-4xl">USHAR</p>
          <p className="mt-3 flex items-center gap-3 text-xs tracking-[0.3em] uppercase">
            <span className="rule-gold" /> Pure from the peaks <span className="rule-gold" />
          </p>
          <p className="mt-6 text-badam/75">
            Ushar is the Shina word for the handful of dry fruits shared at home. Peanuts, badam, akhrot and khubani, hand-packed in Gilgit.
          </p>
          {wa && (
            <a href={wa} target="_blank" rel="noopener noreferrer" className="btn btn-light mt-7">
              <WhatsAppIcon size={18} /> Message us on WhatsApp
            </a>
          )}
        </div>
        <div className="grid grid-cols-2 gap-10 sm:grid-cols-3">
          {columns.map((col) => (
            <nav key={col.title} aria-label={col.title}>
              <h2 className="font-sans text-xs font-medium tracking-[0.24em] text-gold-light uppercase">{col.title}</h2>
              <ul className="mt-5 space-y-3 text-[0.95rem]">
                {col.links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="link-underline text-badam/85 hover:text-badam">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
      </div>
      <div className="border-t border-badam/15">
        <div className="container-x flex flex-col gap-4 py-6 text-sm text-badam/65 md:flex-row md:items-center md:justify-between">
          <p>
            © {year} {site.legalName}. Packed in {site.address.locality}, {site.address.region}.
          </p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <span>Cash on delivery across Pakistan</span>
            {socials.map(([name, url]) => (
              <a key={name} href={url} target="_blank" rel="noopener noreferrer me" className="capitalize hover:text-badam">
                {name}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
