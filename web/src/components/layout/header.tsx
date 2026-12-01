import { CartButton } from "@/components/cart/cart-button";
import { Logo } from "./logo";
import { MobileMenu } from "./mobile-menu";
import { NavLinks } from "./nav-links";

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-rule/80 bg-badam/90 backdrop-blur-md supports-[backdrop-filter]:bg-badam/80">
      <div className="container-x flex h-[var(--header-h)] items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <MobileMenu />
          <Logo />
        </div>
        <nav aria-label="Main" className="hidden lg:block">
          <NavLinks />
        </nav>
        <CartButton />
      </div>
    </header>
  );
}
