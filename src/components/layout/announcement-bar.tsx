import { formatPrice } from "@/lib/format";
import { site } from "@/lib/site";

export function AnnouncementBar() {
  const messages = [
    "Cash on delivery across Pakistan",
    `Free delivery over ${formatPrice(site.shipping.freeOver)}`,
    "Hand-packed in Gilgit",
    "Nothing added, ever",
  ];
  const row = (hidden: boolean) => (
    <ul className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {messages.map((m) => (
        <li key={m} className="flex items-center gap-8 pr-8">
          <span>{m}</span>
          <span className="h-1 w-1 rounded-full bg-khubani" aria-hidden />
        </li>
      ))}
    </ul>
  );
  return (
    <div className="overflow-hidden bg-akhrot text-[0.7rem] tracking-[0.18em] text-badam uppercase">
      {/* Mobile: scrolling ticker. Desktop: static, centred. */}
      <div className="flex h-9 items-center md:hidden">
        <div className="ticker flex w-max">
          {row(false)}
          {row(true)}
        </div>
      </div>
      <ul className="hidden h-9 items-center justify-center gap-8 md:flex">
        {messages.map((m, i) => (
          <li key={m} className="flex items-center gap-8">
            {i > 0 && <span className="h-1 w-1 rounded-full bg-khubani" aria-hidden />}
            {m}
          </li>
        ))}
      </ul>
    </div>
  );
}
