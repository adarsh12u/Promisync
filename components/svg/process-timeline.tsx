"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { processSteps } from "@/content/home";
import { cn } from "@/lib/utils";

const PATH_D =
  "M 40 72 C 140 28, 220 28, 300 72 S 460 116, 540 72 S 700 28, 780 72 S 900 116, 960 72";

type Point = { x: number; y: number };

function samplePathPoints(path: SVGPathElement, count: number): Point[] {
  const total = path.getTotalLength();
  if (!total) return [];

  return Array.from({ length: count }, (_, index) => {
    const distance =
      count === 1 ? total / 2 : (total * index) / (count - 1);
    const point = path.getPointAtLength(distance);
    return { x: point.x, y: point.y };
  });
}

export function ProcessTimeline() {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const [progress, setProgress] = useState(0);
  const [points, setPoints] = useState<Point[]>([]);
  const [pathLength, setPathLength] = useState(1200);
  const effectiveProgress = reduced ? 1 : progress;

  useEffect(() => {
    const path = pathRef.current;
    if (!path) return;

    const updatePoints = () => {
      setPathLength(path.getTotalLength());
      setPoints(samplePathPoints(path, processSteps.length));
    };

    updatePoints();
    window.addEventListener("resize", updatePoints, { passive: true });
    return () => window.removeEventListener("resize", updatePoints);
  }, []);

  useEffect(() => {
    if (reduced) return;

    const el = ref.current;
    if (!el) return;

    const onScroll = () => {
      const rect = el.getBoundingClientRect();
      const view = window.innerHeight;
      const start = view * 0.85;
      const end = -rect.height * 0.2;
      const p = (start - rect.top) / (start - end);
      setProgress(Math.min(1, Math.max(0, p)));
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    const id = requestAnimationFrame(onScroll);
    return () => {
      cancelAnimationFrame(id);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [reduced]);

  const activeIndex = Math.min(
    processSteps.length - 1,
    Math.floor(effectiveProgress * processSteps.length)
  );

  return (
    <div ref={ref} className="relative">
      <div className="mb-10 hidden lg:block" aria-hidden="true">
        <svg viewBox="0 0 1000 140" className="h-auto w-full">
          <defs>
            <linearGradient id="process-grad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#4F7CFF" />
              <stop offset="100%" stopColor="#7C5CFF" />
            </linearGradient>
          </defs>

          {/* Track */}
          <path
            ref={pathRef}
            d={PATH_D}
            fill="none"
            stroke="rgba(255,255,255,0.1)"
            strokeWidth="2"
          />

          {/* Progress stroke drawn along the same path */}
          <path
            d={PATH_D}
            fill="none"
            stroke="url(#process-grad)"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeDasharray={pathLength}
            strokeDashoffset={pathLength - effectiveProgress * pathLength}
          />

          {processSteps.map((step, i) => {
            const point = points[i];
            if (!point) return null;

            const active = i <= activeIndex;
            const labelBelow = point.y < 78;

            return (
              <g key={step.number}>
                <circle
                  cx={point.x}
                  cy={point.y}
                  r={active ? 10 : 7}
                  fill={active ? "#4F7CFF" : "#111722"}
                  stroke={active ? "#7C5CFF" : "rgba(255,255,255,0.25)"}
                  strokeWidth="2"
                />
                <text
                  x={point.x}
                  y={labelBelow ? point.y + 26 : point.y - 16}
                  textAnchor="middle"
                  fill={active ? "#F5F7FA" : "#727B8A"}
                  fontSize="10"
                  fontWeight="700"
                >
                  {step.number}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {processSteps.map((step, i) => {
          const active = i <= activeIndex;
          return (
            <div
              key={step.number}
              className={cn(
                "rounded-2xl border p-6 transition-all duration-500",
                active
                  ? "border-brand-primary/40 bg-white/[0.04] shadow-lg shadow-brand-primary/10"
                  : "border-white/10 bg-transparent opacity-60"
              )}
            >
              <span className="text-sm font-bold text-brand-primary">
                {step.number}
              </span>
              <h3 className="mt-2 text-lg font-semibold text-text-primary">
                {step.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-text-secondary">
                {step.description}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
