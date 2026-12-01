"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { mainNav } from "./nav";

export function NavLinks() {
  const pathname = usePathname();
  return (
    <ul className="flex items-center gap-7 text-[0.95rem]">
      {mainNav.map((item) => {
        const active = item.href === "/shop" ? pathname === "/shop" : pathname.startsWith(item.href);
        return (
          <li key={item.href}>
            <Link href={item.href} className="link-underline py-1" aria-current={active ? "page" : undefined}>
              {item.label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
