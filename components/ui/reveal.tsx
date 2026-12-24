"use client";

import { cn } from "@/lib/utils";

/** Marks an element as shown the first time it scrolls into view; globals.css animates it. */
function showOnScroll(node: HTMLDivElement | null) {
  if (!node) return;
  const observer = new IntersectionObserver(
    ([entry]) => {
      // Also show content the visitor has already jumped past
      if (!entry.isIntersecting && entry.boundingClientRect.bottom >= 0) return;
      if (!entry.boundingClientRect.width) return;
      node.dataset.shown = "";
      observer.disconnect();
    },
    { rootMargin: "0px 0px -60px 0px" }
  );
  observer.observe(node);
  return () => observer.disconnect();
}

export function Reveal({
  children,
  className,
  delay,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <div
      ref={showOnScroll}
      className={cn("reveal-item", className)}
      style={delay ? { transitionDelay: `${delay}s` } : undefined}
    >
      {children}
    </div>
  );
}

/** Reveals its StaggerItem children one after another. */
export function Stagger({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div ref={showOnScroll} className={cn("stagger", className)}>
      {children}
    </div>
  );
}

export function StaggerItem({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return <div className={cn("reveal-item", className)}>{children}</div>;
}
