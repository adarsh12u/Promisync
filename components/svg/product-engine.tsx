"use client";

import { useReducedMotion } from "framer-motion";

export function ProductEngineVisual() {
  const reduced = useReducedMotion();

  return (
    <div className="relative aspect-square w-full max-w-lg mx-auto lg:max-w-none" aria-hidden="true">
      <div className="absolute inset-0 rounded-[1.75rem] border border-white/10 bg-[#0d111a]/80 overflow-hidden shadow-2xl shadow-brand-primary/10">
        <div className="absolute inset-0 bg-grid-dark opacity-40" />
        <div className="absolute left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-primary/15 blur-3xl" />
        <div className="absolute right-8 top-10 h-40 w-40 rounded-full bg-brand-secondary/15 blur-3xl" />

        <svg viewBox="0 0 400 400" className="absolute inset-0 h-full w-full">
          <defs>
            <linearGradient id="engine-line" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#4F7CFF" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#7C5CFF" stopOpacity="0.8" />
            </linearGradient>
            <filter id="engine-glow">
              <feGaussianBlur stdDeviation="2.5" result="coloredBlur" />
              <feMerge>
                <feMergeNode in="coloredBlur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Connection paths */}
          <path
            d="M200 70 L120 140 L200 210 L280 140 Z"
            fill="none"
            stroke="url(#engine-line)"
            strokeWidth="1.5"
            strokeDasharray="6 6"
            className={reduced ? undefined : "animate-dash"}
            opacity="0.55"
          />
          <path
            d="M200 210 L200 310"
            fill="none"
            stroke="url(#engine-line)"
            strokeWidth="1.5"
            strokeDasharray="6 6"
            className={reduced ? undefined : "animate-dash"}
            opacity="0.55"
          />
          <path
            d="M120 140 L80 220 M280 140 L320 220"
            fill="none"
            stroke="url(#engine-line)"
            strokeWidth="1"
            opacity="0.35"
          />

          {/* Nodes */}
          {[
            { x: 200, y: 70, label: "IDEA", r: 28 },
            { x: 120, y: 140, label: "DESIGN", r: 26 },
            { x: 280, y: 140, label: "ENG", r: 26 },
            { x: 200, y: 210, label: "PRODUCT", r: 34 },
            { x: 200, y: 310, label: "GROWTH", r: 28 },
            { x: 80, y: 220, label: "API", r: 18 },
            { x: 320, y: 220, label: "CLOUD", r: 18 },
          ].map((node, i) => (
            <g key={node.label} className={reduced ? undefined : "animate-pulse-soft"} style={{ animationDelay: `${i * 0.25}s` }}>
              <circle
                cx={node.x}
                cy={node.y}
                r={node.r}
                fill="#111722"
                stroke={node.label === "PRODUCT" ? "#4F7CFF" : "rgba(255,255,255,0.12)"}
                strokeWidth={node.label === "PRODUCT" ? 2 : 1}
                filter={node.label === "PRODUCT" ? "url(#engine-glow)" : undefined}
              />
              <text
                x={node.x}
                y={node.y + 4}
                textAnchor="middle"
                fill="#A8B0BE"
                fontSize={node.r > 24 ? 9 : 7}
                fontWeight="600"
                letterSpacing="0.08em"
              >
                {node.label}
              </text>
            </g>
          ))}

          {/* Floating cards */}
          <g className={reduced ? undefined : "animate-float"}>
            <rect x="28" y="48" width="72" height="36" rx="8" fill="#111722" stroke="rgba(255,255,255,0.1)" />
            <text x="64" y="70" textAnchor="middle" fill="#4F7CFF" fontSize="8" fontWeight="600">
              React
            </text>
          </g>
          <g className={reduced ? undefined : "animate-float"} style={{ animationDelay: "1s" }}>
            <rect x="300" y="52" width="72" height="36" rx="8" fill="#111722" stroke="rgba(255,255,255,0.1)" />
            <text x="336" y="74" textAnchor="middle" fill="#7C5CFF" fontSize="8" fontWeight="600">
              Next.js
            </text>
          </g>
          <g className={reduced ? undefined : "animate-float"} style={{ animationDelay: "1.8s" }}>
            <rect x="40" y="320" width="80" height="36" rx="8" fill="#111722" stroke="rgba(255,255,255,0.1)" />
            <text x="80" y="342" textAnchor="middle" fill="#22D3EE" fontSize="8" fontWeight="600">
              TypeScript
            </text>
          </g>
          <g className={reduced ? undefined : "animate-float"} style={{ animationDelay: "0.6s" }}>
            <rect x="290" y="318" width="72" height="36" rx="8" fill="#111722" stroke="rgba(255,255,255,0.1)" />
            <text x="326" y="340" textAnchor="middle" fill="#A8B0BE" fontSize="8" fontWeight="600">
              Node.js
            </text>
          </g>
        </svg>
      </div>
    </div>
  );
}
