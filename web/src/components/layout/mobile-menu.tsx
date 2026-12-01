"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { CloseIcon, MenuIcon } from "@/components/icons";
import { mainNav } from "./nav";

export function MobileMenu() {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDialogElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);

  // Close when the route changes.
  const lastPath = useRef(pathname);
  useEffect(() => {
    if (lastPath.current !== pathname) {
      lastPath.current = pathname;
      setOpen(false);
    }
  }, [pathname]);

  return (
    <>
      <button
        type="button"
        className="-ml-2 inline-flex h-11 w-11 items-center justify-center rounded-full lg:hidden"
        aria-label="Open menu"
        aria-haspopup="dialog"
        aria-expanded={open}
        onClick={() => setOpen(true)}
      >
        <MenuIcon size={24} />
      </button>
      <dialog ref={ref} className="menu" aria-label="Menu" onClose={() => setOpen(false)}>
        <div className="flex h-full flex-col px-6 pt-[max(1.25rem,env(safe-area-inset-top))] pb-[max(2rem,env(safe-area-inset-bottom))]">
          <div className="flex items-center justify-between">
            <span className="wordmark text-2xl">USHAR</span>
            <button type="button" className="-mr-2 rounded-full p-2" aria-label="Close menu" onClick={() => setOpen(false)}>
              <CloseIcon size={26} />
            </button>
          </div>
          <nav aria-label="Mobile" className="mt-12 flex-1">
            <ul className="space-y-1">
              {mainNav.map((item, i) => (
                <li key={item.href} className="border-b border-badam/15">
                  <Link
                    href={item.href}
                    className="flex items-baseline justify-between py-4 font-display text-[2rem]"
                    onClick={() => setOpen(false)}
                  >
                    {item.label}
                    <span className="font-sans text-xs tracking-[0.2em] text-gold-light">0{i + 1}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <p className="text-sm tracking-[0.2em] text-badam/70 uppercase">Pure from the peaks</p>
        </div>
      </dialog>
    </>
  );
}
