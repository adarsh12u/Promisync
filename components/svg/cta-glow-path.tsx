"use client";

import { useReducedMotion } from "framer-motion";

export function CtaGlowPath() {
  const reduced = useReducedMotion();

  return (
    <svg
      className="pointer-events-none absolute inset-0 h-full w-full"
      viewBox="0 0 1200 400"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="cta-path" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#4F7CFF" stopOpacity="0" />
          <stop offset="50%" stopColor="#4F7CFF" stopOpacity="0.6" />
          <stop offset="100%" stopColor="#7C5CFF" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path
        d="M0 280 C 200 120, 400 320, 600 200 S 1000 80, 1200 220"
        fill="none"
        stroke="url(#cta-path)"
        strokeWidth="2"
        strokeDasharray="10 12"
        className={reduced ? undefined : "animate-dash"}
      />
      <circle cx="600" cy="200" r="4" fill="#4F7CFF" className={reduced ? undefined : "animate-pulse-soft"} />
      <circle cx="320" cy="230" r="3" fill="#7C5CFF" className={reduced ? undefined : "animate-pulse-soft"} />
      <circle cx="880" cy="150" r="3" fill="#22D3EE" className={reduced ? undefined : "animate-pulse-soft"} />
    </svg>
  );
}
