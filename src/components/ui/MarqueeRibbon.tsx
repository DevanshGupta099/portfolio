import React from "react";
import { cn } from "@/lib/utils";

export type MarqueeVariant = "ink" | "paper" | "accent";

export interface MarqueeRibbonProps {
  items: string[];
  direction: "left" | "right";
  variant: MarqueeVariant;
  className?: string;
}

const VARIANT_SURFACE: Record<MarqueeVariant, string> = {
  ink: "bg-[var(--ink-primary)] text-[var(--bg-paper)] border-[var(--ink-primary)]",
  paper:
    "bg-[var(--bg-panel)] text-[var(--ink-primary)] border-[var(--ink-primary)]",
  accent:
    "bg-[var(--accent-vermilion)] text-[var(--ink-on-accent)] border-[var(--ink-primary)]",
};

const VARIANT_SEPARATOR: Record<MarqueeVariant, string> = {
  ink: "text-[var(--accent-vermilion)]",
  paper: "text-[var(--accent-vermilion)]",
  accent: "text-[var(--ink-on-accent)]",
};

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

  return (
    <div
      aria-hidden="true"
      className={cn(
        "relative w-full overflow-hidden border-y-2 py-3 select-none",
        VARIANT_SURFACE[variant],
        className
      )}
    >
      <div
        data-marquee="true"
        className={cn(
          "font-display flex items-center text-2xl leading-none tracking-wide whitespace-nowrap uppercase sm:text-3xl lg:text-[2.1rem]",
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
                <span className="px-4 sm:px-6">{item}</span>
                <span
                  className={cn(
                    "text-lg leading-none sm:text-xl",
                    VARIANT_SEPARATOR[variant]
                  )}
                >
                  ✦
                </span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export interface CrossedMarqueePairProps {
  topItems: string[];
  bottomItems: string[];
  topVariant: MarqueeVariant;
  bottomVariant: MarqueeVariant;
  topDirection?: "left" | "right";
  bottomDirection?: "left" | "right";
  className?: string;
}

export function CrossedMarqueePair({
  topItems,
  bottomItems,
  topVariant,
  bottomVariant,
  topDirection = "left",
  bottomDirection = "right",
  className,
}: CrossedMarqueePairProps) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "relative grid w-full items-center overflow-x-clip py-7 select-none sm:py-9",
        className
      )}
    >
      <div className="col-start-1 row-start-1 -ml-[3vw] w-[106vw] translate-y-2 rotate-[1.3deg] shadow-[0_4px_16px_rgba(17,17,17,0.12)] sm:translate-y-2.5">
        <MarqueeRibbon
          items={bottomItems}
          direction={bottomDirection}
          variant={bottomVariant}
        />
      </div>

      <div className="col-start-1 row-start-1 z-10 -ml-[3vw] w-[106vw] -translate-y-2 -rotate-[1.8deg] shadow-[0_8px_22px_rgba(17,17,17,0.18)] sm:-translate-y-2.5">
        <MarqueeRibbon
          items={topItems}
          direction={topDirection}
          variant={topVariant}
        />
      </div>
    </div>
  );
}
