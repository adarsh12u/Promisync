"use client";

import { ViewTransition } from "react";
import { usePathname } from "next/navigation";

/**
 * Fades between pages. The key makes each page its own element, so the old page
 * fades out from where the visitor had scrolled to. Browsers without view
 * transitions simply switch pages.
 */
export function PageTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <ViewTransition key={pathname} enter="page" exit="page" default="none">
      <main className="flex-1">{children}</main>
    </ViewTransition>
  );
}
