"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { navLinks } from "@/lib/config/site";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/shared/logo";

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  return (
    <header className="[view-transition-name:site-header] sticky top-0 z-50 border-b border-border bg-header-bg">
      <nav
        className="mx-auto flex h-16 max-w-[1240px] items-center justify-between gap-4 px-4 md:px-6"
        aria-label="Main navigation"
      >
        <Link href="/" className="flex shrink-0 rounded-sm">
          <Logo />
        </Link>

        <ul className="hidden items-center gap-5 whitespace-nowrap md:flex lg:gap-8">
          {navLinks.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                aria-current={pathname === link.href ? "page" : undefined}
                className="relative block text-sm font-semibold tracking-[0.1px] text-text-secondary transition-colors hover:text-brand-primary after:absolute after:inset-x-0 after:-bottom-1 after:h-0.5 after:origin-left after:scale-x-0 after:rounded-full after:bg-brand-primary after:transition-transform after:duration-200 hover:after:scale-x-100 aria-[current=page]:text-brand-primary"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2 md:gap-3">
          <Button href="/contact" size="sm" className="max-[359px]:hidden">
            <span className="sm:hidden">Book a Call</span>
            <span className="hidden sm:inline">Book a Consultation</span>
          </Button>
          <button
            type="button"
            className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-border bg-bg-card text-text-primary transition-colors hover:bg-surface-hover md:hidden"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
          >
            {mobileOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </nav>

      <div
        id="mobile-menu"
        className={cn(
          "absolute inset-x-0 top-full border-b border-border bg-header-bg px-4 py-4 shadow-sm md:hidden",
          !mobileOpen && "hidden"
        )}
      >
        <ul>
          {navLinks.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="flex min-h-11 items-center text-base font-semibold text-text-secondary transition-colors hover:text-brand-primary"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
        <Button
          href="/contact"
          className="mt-3 w-full"
          onClick={() => setMobileOpen(false)}
        >
          Book a Consultation
        </Button>
      </div>
    </header>
  );
}
