"use client";

import React, { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { portfolioData } from "@/data/portfolio";
import { useMotion } from "@/components/core/MotionContext";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function Chapter03Stack() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const { motionEnabled } = useMotion();
  const { chapters, stackLayers } = portfolioData;
  const ch03 = chapters[2];

  useGSAP(
    () => {
      const cards = gsap.utils.toArray<HTMLElement>(".stack-layer-card");

      if (!motionEnabled) {
        gsap.set(cards, {
          clearProps: "all",
          scale: 1,
          opacity: 1,
        });
        return;
      }

      cards.forEach((card, index) => {
        const nextCard = cards[index + 1];
        if (!nextCard) return;

        const targetScale = 1 - (cards.length - 1 - index) * 0.012;

        gsap.fromTo(
          card,
          {
            scale: 1,
            boxShadow: "0 -6px 20px rgba(0, 0, 0, 0.16)",
          },
          {
            scale: targetScale,
            boxShadow: "0 -16px 38px rgba(0, 0, 0, 0.42)",
            ease: "none",
            scrollTrigger: {
              trigger: nextCard,
              start: "top 85%",
              end: "top 30%",
              scrub: true,
            },
          }
        );
      });
    },
    { scope: sectionRef, dependencies: [motionEnabled], revertOnUpdate: true }
  );

  return (
    <section
      id="stack"
      ref={sectionRef}
      aria-labelledby="stack-heading"
      className="relative overflow-x-clip border-b border-[var(--ink-primary)] bg-[var(--ink-primary)] text-[var(--bg-paper)]"
    >
      <div className="mx-auto max-w-7xl px-5 pt-20 pb-20 sm:px-8 sm:pt-28 sm:pb-28 lg:px-12">
        {/* Chapter Header */}
        <header className="relative mb-12 sm:mb-16">
          <span
            aria-hidden="true"
            className="font-display-manga pointer-events-none absolute -top-8 right-0 text-[7.5rem] leading-none text-transparent opacity-15 select-none sm:text-[13rem] lg:text-[17rem]"
            style={{ WebkitTextStroke: "1.5px var(--bg-paper)" }}
          >
            03
          </span>

          <p className="font-label-mono flex flex-wrap items-baseline gap-2.5 text-[var(--bg-paper)]/70">
            <span
              lang="ja"
              aria-hidden="true"
              className="font-kanji-stamp text-base text-[var(--accent-vermilion)]"
            >
              {ch03.kanji}
            </span>
            <span aria-hidden="true">//</span>
            <span>
              Chapter {ch03.no} — {ch03.title}
            </span>
          </p>

          <h2
            id="stack-heading"
            className="font-display-manga mt-3 text-5xl leading-[0.9] sm:text-7xl lg:text-8xl"
          >
            Every{" "}
            <span className="text-[var(--accent-vermilion)]">layer</span>
          </h2>

          <p className="mt-4 max-w-xl font-sans text-base leading-relaxed text-[var(--bg-paper)]/80">
            Not a wall of logos. Keep scrolling and the layers stack up: what I
            use at each level of a product, and where I have shipped it.
          </p>
        </header>

        {/* Sticky Stacking Card Deck (or clean vertical stack when motion is off) */}
        <ol
          className={cn(
            "relative flex flex-col pb-24 sm:pb-32",
            motionEnabled ? "gap-6" : "gap-5"
          )}
        >
          {stackLayers.map((layer, index) => {
            const isFinalLayer = index === stackLayers.length - 1;
            const depthStyle: React.CSSProperties = {
              "--stack-i": index,
              backgroundColor:
                "color-mix(in srgb, var(--bg-panel), var(--ink-primary) calc(3% + var(--stack-i, 0) * 1.5%))",
              ...(motionEnabled ? { zIndex: index + 1 } : {}),
            } as React.CSSProperties;

            return (
              <li
                key={layer.number}
                style={depthStyle}
                className={cn(
                  "stack-layer-card origin-top border border-[#111111] p-5 text-[var(--ink-primary)] sm:p-8",
                  motionEnabled ? "stack-layer-sticky" : "relative"
                )}
              >
                {/* Top Index Tab Strip */}
                <div className="flex items-center justify-between gap-3 border-b border-[var(--border-ink)] pb-3">
                  <div className="flex items-center gap-3">
                    <span
                      className={cn(
                        "px-2 py-0.5 font-mono text-xs font-bold tracking-wider",
                        isFinalLayer
                          ? "bg-[var(--accent-vermilion)] text-[var(--ink-on-accent)]"
                          : "bg-[var(--ink-primary)] text-[var(--bg-paper)]"
                      )}
                    >
                      {layer.number}
                    </span>
                    <span className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[var(--ink-primary)]">
                      {layer.title}
                    </span>
                  </div>

                  <span className="font-serif-quote hidden text-base italic text-[var(--ink-secondary)] sm:inline-block">
                    {layer.subtitle}
                  </span>
                </div>

                {/* Card Body */}
                <div className="mt-5 grid gap-6 lg:grid-cols-12 lg:items-end">
                  <div className="lg:col-span-5">
                    <h3 className="font-display-manga text-4xl leading-[0.9] sm:text-6xl">
                      {layer.title}
                    </h3>
                    <p className="font-serif-quote mt-2 text-xl italic text-[var(--ink-secondary)] sm:text-2xl">
                      {layer.subtitle}
                    </p>
                  </div>

                  <div className="lg:col-span-7">
                    <ul
                      aria-label={`${layer.title} technologies`}
                      className="flex flex-wrap gap-2"
                    >
                      {layer.tools.map((tool) => (
                        <li
                          key={tool}
                          className="border border-[var(--ink-primary)] bg-[var(--bg-paper)] px-3 py-1.5 font-mono text-xs font-semibold tracking-wide text-[var(--ink-primary)]"
                        >
                          {tool}
                        </li>
                      ))}
                    </ul>

                    <p className="mt-4 border-t border-[var(--border-ink)] pt-3 font-mono text-xs uppercase tracking-[0.08em] text-[var(--ink-secondary)]">
                      <span className="mr-2 inline-block border border-[var(--ink-primary)] px-1.5 py-0.5 text-[10px] font-bold text-[var(--ink-primary)]">
                        Used in
                      </span>
                      {layer.usedIn.join(" · ")}
                    </p>
                  </div>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
