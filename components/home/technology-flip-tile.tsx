"use client";

import { useEffect, useId, useRef, useState } from "react";
import type { TechnologyItem } from "@/content/home";
import { TechIcon } from "@/components/shared/tech-icon";
import { cn } from "@/lib/utils";

export function TechnologyFlipTile({ tech }: { tech: TechnologyItem }) {
  const [flipped, setFlipped] = useState(false);
  const [isCoarse, setIsCoarse] = useState(false);
  const leaveTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const labelId = useId();

  useEffect(() => {
    const media = window.matchMedia("(hover: none), (pointer: coarse)");
    const update = () => setIsCoarse(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    return () => {
      if (leaveTimer.current) clearTimeout(leaveTimer.current);
    };
  }, []);

  const clearLeaveTimer = () => {
    if (leaveTimer.current) {
      clearTimeout(leaveTimer.current);
      leaveTimer.current = null;
    }
  };

  return (
    <div
      className={cn("tech-flip", flipped && "is-flipped")}
      onMouseEnter={() => {
        if (isCoarse) return;
        clearLeaveTimer();
        setFlipped(true);
      }}
      onMouseLeave={() => {
        if (isCoarse) return;
        clearLeaveTimer();
        leaveTimer.current = setTimeout(() => setFlipped(false), 180);
      }}
    >
      <button
        type="button"
        className="tech-flip-button"
        aria-pressed={flipped}
        aria-labelledby={labelId}
        aria-label={`${tech.name}. ${flipped ? "Hide details" : "Show details"}`}
        onClick={() => {
          if (isCoarse) setFlipped((value) => !value);
        }}
        onKeyDown={(event) => {
          if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            setFlipped((value) => !value);
          }
        }}
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
            setFlipped(false);
          }
        }}
      >
        <div className="tech-flip-inner">
          <div className="tech-flip-face tech-flip-front">
            <div className="tech-flip-icon">
              <TechIcon name={tech.icon} className="h-5 w-5" />
            </div>
            <p id={labelId} className="tech-flip-name">
              {tech.name}
            </p>
            <p className="tech-flip-category">{tech.category}</p>
            <span className="tech-flip-hint" aria-hidden="true">
              ↗
            </span>
          </div>

          <div className="tech-flip-face tech-flip-back" aria-hidden={!flipped}>
            <p className="tech-flip-back-name">{tech.name}</p>
            <p className="tech-flip-back-category">{tech.category}</p>
            <p className="tech-flip-back-copy">{tech.description}</p>
            <p className="tech-flip-back-uses">{tech.uses.join(" · ")}</p>
          </div>
        </div>
      </button>
    </div>
  );
}
