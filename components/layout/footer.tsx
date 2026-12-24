import Link from "next/link";
import {
  fullAddress,
  siteConfig,
  footerColumns,
  footerPages,
} from "@/lib/config/site";
import { Container } from "@/components/ui/section";
import { Logo } from "@/components/shared/logo";
import { ThemeToggle } from "@/components/theme/theme-toggle";

const linkClass =
  "text-[13px] leading-5 text-text-secondary transition-colors hover:text-brand-primary";

export function Footer() {
  return (
    <footer className="border-t border-border bg-bg-primary py-12">
      <Container className="grid gap-8 md:grid-cols-12">
        <div className="flex flex-col items-start gap-2 md:col-span-5">
          <Link href="/#top" className="flex rounded-sm">
            <Logo size={30} />
          </Link>
          <p className="max-w-sm text-[13px] leading-5 text-text-secondary">
            {siteConfig.tagline}
          </p>
          <address className="max-w-sm text-[13px] not-italic leading-5 text-text-secondary">
            {fullAddress}
          </address>
        </div>

        <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 md:col-span-7">
          {footerColumns.map((column) => (
            <div key={column.title} className="flex flex-col gap-2">
              <h2 className="font-sans text-sm font-semibold tracking-[0.1px] text-text-primary">
                {column.title}
              </h2>
              {column.links.map((link) => (
                <Link key={link.label} href={link.href} className={linkClass}>
                  {link.label}
                </Link>
              ))}
            </div>
          ))}
        </div>
      </Container>

      <Container className="mt-8">
        <div className="flex flex-col items-start justify-between gap-4 border-t border-border pt-6 lg:flex-row lg:items-center">
          <p className="text-[13px] leading-5 text-text-secondary">
            © {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
          </p>
          <nav aria-label="More pages" className="flex flex-wrap gap-x-4 gap-y-2">
            {footerPages.map((link) => (
              <Link key={link.href} href={link.href} className={linkClass}>
                {link.label}
              </Link>
            ))}
          </nav>
          <div className="-my-2 flex items-center gap-3">
            <div className="flex flex-col gap-1">
              {[siteConfig.email, siteConfig.hrEmail].map((email) => (
                <a
                  key={email}
                  href={`mailto:${email}`}
                  className="font-mono text-[13px] font-bold leading-[18px] tracking-[0.25px] text-text-secondary transition-colors hover:text-brand-primary"
                >
                  {email}
                </a>
              ))}
            </div>
            <ThemeToggle />
          </div>
        </div>
      </Container>
    </footer>
  );
}
