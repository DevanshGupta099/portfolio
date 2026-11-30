import React from "react";
import { cn } from "@/lib/utils";

export interface MarqueeRibbonProps {
  items: string[];
  direction: "left" | "right";
  variant: "ink" | "paper";
  className?: string;
}

export function MarqueeRibbon({
  items,
  direction,
  variant,
  className,
}: MarqueeRibbonProps) {
  if (!items.length) return null;

  // Repeat items enough times per half so wide viewports never expose a seam gap
  const segment = [...items, ...items, ...items];
  const animationClass =
    direction === "left" ? "animate-marquee-left" : "animate-marquee-right";

  const surfaceClass =
    variant === "ink"
      ? "bg-[var(--ink-primary)] text-[var(--bg-paper)] border-[var(--ink-primary)]"
      : "bg-[var(--bg-panel)] text-[var(--ink-primary)] border-[var(--ink-primary)]";

  return (
    <div
      aria-hidden="true"
      className={cn(
        "relative w-full overflow-hidden border-y py-3 select-none",
        surfaceClass,
        className
      )}
    >
      <div
        data-marquee="true"
        className={cn(
          "flex items-center whitespace-nowrap font-mono text-xs font-semibold uppercase tracking-[0.16em] sm:text-sm",
          animationClass
        )}
      >
        {[0, 1].map((copyIdx) => (
          <div key={copyIdx} className="inline-flex shrink-0 items-center">
            {segment.map((item, itemIdx) => (
              <span
                key={`${copyIdx}-${item}-${itemIdx}`}
                className="inline-flex items-center"
              >
                <span className="px-4 sm:px-5">{item}</span>
                <span className="text-[var(--accent-vermilion)]">✦</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
