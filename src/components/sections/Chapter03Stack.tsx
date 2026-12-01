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
          opacity: 1,
        });
        return;
      }

      cards.forEach((card, index) => {
        const nextCard = cards[index + 1];
        if (!nextCard) return;

        gsap.fromTo(
          card,
          {
            boxShadow: "0 -8px 24px rgba(0, 0, 0, 0.3)",
          },
          {
            boxShadow: "0 -20px 44px rgba(0, 0, 0, 0.55)",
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
      className="relative overflow-x-clip border-b border-[var(--ink-primary)] bg-[#0A0A0A] text-[#F4F1EA]"
    >
      {/* Chapter Header */}
      <div className="mx-auto max-w-7xl px-5 pt-20 pb-12 sm:px-8 sm:pt-28 sm:pb-16 lg:px-12">
        <header className="relative">
          <span
            aria-hidden="true"
            className="font-display-manga pointer-events-none absolute -top-8 right-0 text-[7.5rem] leading-none text-transparent opacity-15 select-none sm:text-[13rem] lg:text-[17rem]"
            style={{ WebkitTextStroke: "1.5px #F4F1EA" }}
          >
            03
          </span>

          <p className="font-label-mono flex flex-wrap items-baseline gap-2.5 text-[#F4F1EA]/70">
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

          <p className="mt-4 max-w-xl font-sans text-base leading-relaxed text-[#F4F1EA]/75">
            Not a wall of logos. Keep scrolling and the layers stack up: what I
            use at each level of a product, and where I have shipped it.
          </p>
        </header>
      </div>

      {/* Full-Bleed Edge-to-Edge Sticky Spreads (00–05 Dark Matte, 06 Crimson Finale) */}
      <ol className="relative flex w-full flex-col">
        {stackLayers.map((layer, index) => {
          const isFinalLayer = index === stackLayers.length - 1;
          const depthStyle: React.CSSProperties = {
            "--stack-i": index,
            ...(isFinalLayer
              ? {}
              : {
                  backgroundColor:
                    "color-mix(in srgb, #0A0A0A, #181818 calc(var(--stack-i, 0) * 20%))",
                }),
            ...(motionEnabled ? { zIndex: index + 1 } : {}),
          } as React.CSSProperties;

          return (
            <li
              key={layer.number}
              style={depthStyle}
              className={cn(
                "stack-layer-card flex w-full flex-col lg:min-h-[54vh]",
                isFinalLayer
                  ? "border-t border-[#111111]/40 bg-[var(--accent-vermilion)] text-[var(--ink-on-accent)]"
                  : "border-t border-[rgba(244,241,234,0.18)] text-[#F4F1EA]",
                motionEnabled ? "stack-layer-sticky" : "relative"
              )}
            >
              <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col justify-between px-5 pt-3 pb-10 sm:px-8 sm:pb-12 lg:px-12 lg:pb-14">
                {/* Compact Sticky Tab Strip (fits cleanly within 2.6rem stack step) */}
                <div
                  className={cn(
                    "flex items-center justify-between gap-3 border-b pb-2.5",
                    isFinalLayer
                      ? "border-white/25"
                      : "border-[rgba(244,241,234,0.14)]"
                  )}
                >
                  <div className="flex items-center gap-3">
                    <span
                      className={cn(
                        "grid h-6 w-6 place-items-center font-mono text-[11px] font-bold tracking-wider",
                        isFinalLayer
                          ? "bg-[#0A0A0A] text-[#F4F1EA]"
                          : "bg-[var(--accent-vermilion)] text-[var(--ink-on-accent)]"
                      )}
                    >
                      {layer.number}
                    </span>
                    <span
                      className={cn(
                        "font-mono text-xs font-semibold uppercase tracking-[0.14em]",
                        isFinalLayer
                          ? "text-[var(--ink-on-accent)]"
                          : "text-[#F4F1EA]"
                      )}
                    >
                      {layer.title}
                    </span>
                  </div>

                  <span
                    className={cn(
                      "hidden font-mono text-[11px] uppercase tracking-[0.14em] sm:inline-block",
                      isFinalLayer
                        ? "text-[var(--ink-on-accent)]/75"
                        : "text-[#F4F1EA]/55"
                    )}
                  >
                    {layer.subtitle}
                  </span>
                </div>

                {/* Full-Bleed Spread Body */}
                <div className="my-auto grid gap-8 pt-8 lg:grid-cols-12 lg:items-end lg:gap-10 lg:pt-10">
                  <div className="lg:col-span-6">
                    <h3
                      className={cn(
                        "font-display text-[clamp(3.75rem,8.5vw,7.5rem)] leading-[0.9] tracking-tight uppercase",
                        isFinalLayer ? "text-white" : "text-[#F4F1EA]"
                      )}
                    >
                      {layer.title}
                    </h3>
                    <p
                      className={cn(
                        "font-serif-quote mt-3 text-2xl italic sm:text-3xl",
                        isFinalLayer
                          ? "text-white/85"
                          : "text-[#F4F1EA]/70"
                      )}
                    >
                      {layer.subtitle}
                    </p>
                  </div>

                  <div className="lg:col-span-6">
                    <ul
                      aria-label={`${layer.title} technologies`}
                      className="flex flex-wrap gap-2.5"
                    >
                      {layer.tools.map((tool) => (
                        <li
                          key={tool}
                          className={cn(
                            "border px-3.5 py-2 font-mono text-xs font-semibold tracking-wide",
                            isFinalLayer
                              ? "border-white/45 bg-black/15 text-white"
                              : "border-[rgba(244,241,234,0.22)] bg-[#0A0A0A]/55 text-[#F4F1EA]"
                          )}
                        >
                          {tool}
                        </li>
                      ))}
                    </ul>

                    <div
                      className={cn(
                        "mt-6 flex flex-wrap items-center gap-2 border-t pt-4",
                        isFinalLayer
                          ? "border-white/25"
                          : "border-[rgba(244,241,234,0.14)]"
                      )}
                    >
                      <span
                        className={cn(
                          "mr-1 inline-block border px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-[0.12em]",
                          isFinalLayer
                            ? "border-white/60 text-white"
                            : "border-[rgba(244,241,234,0.35)] text-[#F4F1EA]/90"
                        )}
                      >
                        Used in
                      </span>
                      {layer.usedIn.map((proj) => (
                        <span
                          key={proj}
                          className={cn(
                            "border px-2.5 py-0.5 font-mono text-[11px] uppercase tracking-[0.08em]",
                            isFinalLayer
                              ? "border-white/35 text-white/95"
                              : "border-[rgba(244,241,234,0.18)] text-[#F4F1EA]/75"
                          )}
                        >
                          {proj}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
