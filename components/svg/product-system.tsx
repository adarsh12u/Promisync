"use client";

import { cn } from "@/lib/utils";

export type SystemFocus =
  | "product-engineering"
  | "web-development"
  | "mobile-app-development"
  | "ui-ux-design"
  | "backend-cloud"
  | "ai-automation";

const NODES = [
  { id: "idea", label: "IDEA", x: 200, y: 36 },
  { id: "strategy", label: "STRATEGY", x: 200, y: 88 },
  { id: "design", label: "DESIGN", x: 110, y: 150 },
  { id: "engineering", label: "ENGINEERING", x: 290, y: 150 },
  { id: "cloud", label: "CLOUD", x: 200, y: 220 },
  { id: "launch", label: "LAUNCH", x: 200, y: 280 },
  { id: "evolve", label: "EVOLVE", x: 200, y: 340 },
] as const;

type NodeId = (typeof NODES)[number]["id"];

const FOCUS_NODES: Record<SystemFocus, NodeId[]> = {
  "product-engineering": [
    "idea",
    "strategy",
    "design",
    "engineering",
    "cloud",
    "launch",
    "evolve",
  ],
  "web-development": ["design", "engineering", "cloud", "launch"],
  "mobile-app-development": ["design", "engineering", "launch"],
  "ui-ux-design": ["idea", "strategy", "design"],
  "backend-cloud": ["engineering", "cloud", "launch"],
  "ai-automation": ["strategy", "engineering", "cloud", "evolve"],
};

const FOCUS_LABELS: Record<
  SystemFocus,
  { x: number; y: number; text: string }[]
> = {
  "product-engineering": [
    { x: 52, y: 118, text: "Product" },
    { x: 340, y: 118, text: "TypeScript" },
  ],
  "web-development": [
    { x: 48, y: 190, text: "React" },
    { x: 340, y: 190, text: "Next.js" },
  ],
  "mobile-app-development": [
    { x: 48, y: 190, text: "Mobile" },
    { x: 340, y: 190, text: "RN" },
  ],
  "ui-ux-design": [
    { x: 48, y: 118, text: "UX" },
    { x: 340, y: 118, text: "Systems" },
  ],
  "backend-cloud": [
    { x: 48, y: 250, text: "APIs" },
    { x: 340, y: 250, text: "AWS" },
  ],
  "ai-automation": [
    { x: 48, y: 250, text: "Data" },
    { x: 340, y: 310, text: "AI" },
  ],
};

const EDGES: [NodeId, NodeId][] = [
  ["idea", "strategy"],
  ["strategy", "design"],
  ["strategy", "engineering"],
  ["design", "cloud"],
  ["engineering", "cloud"],
  ["cloud", "launch"],
  ["launch", "evolve"],
];

function nodePoint(id: NodeId) {
  return NODES.find((n) => n.id === id)!;
}

export function ProductSystemVisual({
  active = "product-engineering",
  className,
}: {
  active?: SystemFocus;
  className?: string;
}) {
  const activeNodes = new Set(FOCUS_NODES[active]);
  const labels = FOCUS_LABELS[active];

  return (
    <div
      className={cn(
        "product-system relative aspect-[4/5] w-full overflow-hidden rounded-3xl border border-border bg-bg-card shadow-[var(--shadow-card)]",
        className
      )}
      aria-hidden="true"
    >
      <div className="absolute inset-0 bg-grid opacity-40" />
      <div className="absolute left-1/2 top-1/3 h-48 w-48 -translate-x-1/2 rounded-full bg-brand-primary/10 blur-3xl" />
      <div className="absolute bottom-16 right-8 h-32 w-32 rounded-full bg-brand-secondary/10 blur-3xl" />

      <svg viewBox="0 0 400 380" className="relative h-full w-full p-3 sm:p-4">
        <defs>
          <linearGradient id="ps-line" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#4F7CFF" />
            <stop offset="100%" stopColor="#7C5CFF" />
          </linearGradient>
          <filter id="ps-glow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {EDGES.map(([from, to]) => {
          const a = nodePoint(from);
          const b = nodePoint(to);
          const lit = activeNodes.has(from) && activeNodes.has(to);
          return (
            <g key={`${from}-${to}`}>
              <path
                d={`M${a.x} ${a.y} L${b.x} ${b.y}`}
                fill="none"
                stroke={lit ? "url(#ps-line)" : "var(--ps-edge)"}
                strokeWidth={lit ? 2 : 1.25}
                strokeLinecap="round"
                style={{
                  transition: "stroke 0.35s ease, stroke-width 0.35s ease",
                }}
              />
              {lit && (
                <circle r="2.5" fill="#4F7CFF" className="product-system-dot">
                  <animateMotion
                    dur="2.8s"
                    repeatCount="indefinite"
                    path={`M${a.x} ${a.y} L${b.x} ${b.y}`}
                  />
                </circle>
              )}
            </g>
          );
        })}

        {NODES.map((node) => {
          const activeNode = activeNodes.has(node.id);
          const isCore = node.id === "cloud" || node.id === "engineering";
          return (
            <g key={node.id}>
              <circle
                cx={node.x}
                cy={node.y}
                r={activeNode ? (isCore ? 28 : 24) : 20}
                fill={activeNode ? "var(--ps-node-active)" : "var(--ps-node)"}
                stroke={activeNode ? "#4F7CFF" : "var(--ps-edge)"}
                strokeWidth={activeNode ? 2 : 1}
                filter={activeNode ? "url(#ps-glow)" : undefined}
                className={activeNode ? "product-system-node" : undefined}
                style={{ transition: "all 0.35s ease" }}
              />
              <text
                x={node.x}
                y={node.y + 4}
                textAnchor="middle"
                fontSize={node.label.length > 8 ? 7.5 : 8.5}
                fontWeight="700"
                letterSpacing="0.06em"
                fill={activeNode ? "#F5F7FA" : "var(--ps-label)"}
                style={{ transition: "fill 0.35s ease" }}
              >
                {node.label}
              </text>
            </g>
          );
        })}

        {labels.map((label) => (
          <g key={label.text}>
            <rect
              x={label.x - 28}
              y={label.y - 12}
              width="56"
              height="22"
              rx="6"
              fill="rgba(79,124,255,0.08)"
              stroke="rgba(79,124,255,0.25)"
            />
            <text
              x={label.x}
              y={label.y + 3}
              textAnchor="middle"
              fontSize="8"
              fontWeight="600"
              fill="#4F7CFF"
            >
              {label.text}
            </text>
          </g>
        ))}
      </svg>
    </div>
  );
}
