"use client";

import { useReducedMotion } from "framer-motion";

export function ArchitectureStack() {
  const reduced = useReducedMotion();
  const layers = ["Frontend", "API", "Backend", "Database", "Cloud"];

  return (
    <div className="relative h-full min-h-[280px] overflow-hidden rounded-2xl border border-border bg-bg-card p-6" aria-hidden="true">
      <div className="absolute inset-0 bg-gradient-to-br from-brand-primary/10 via-transparent to-brand-secondary/10" />
      <svg viewBox="0 0 280 280" className="relative mx-auto h-full w-full max-w-[260px]">
        <defs>
          <linearGradient id="stack-grad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#4F7CFF" />
            <stop offset="100%" stopColor="#7C5CFF" />
          </linearGradient>
        </defs>
        {layers.map((layer, i) => {
          const y = 28 + i * 48;
          return (
            <g key={layer} className={reduced ? undefined : "animate-float"} style={{ animationDelay: `${i * 0.3}s` }}>
              <rect
                x="40"
                y={y}
                width="200"
                height="36"
                rx="10"
                fill="#111722"
                stroke="url(#stack-grad)"
                strokeWidth="1.2"
                opacity={1 - i * 0.08}
              />
              <text
                x="140"
                y={y + 22}
                textAnchor="middle"
                fill="#F5F7FA"
                fontSize="12"
                fontWeight="600"
              >
                {layer}
              </text>
              {i < layers.length - 1 && (
                <path
                  d={`M140 ${y + 36} L140 ${y + 48}`}
                  stroke="#4F7CFF"
                  strokeWidth="1.5"
                  strokeDasharray="3 3"
                  className={reduced ? undefined : "animate-dash"}
                />
              )}
            </g>
          );
        })}
      </svg>
    </div>
  );
}
