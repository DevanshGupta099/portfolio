"use client";

import React, { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { portfolioData } from "@/data/portfolio";
import { useMotion } from "@/components/core/MotionContext";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const BEAT_GRID_SPAN: Record<string, string> = {
  "1": "lg:col-span-7",
  "2": "lg:col-span-5",
  "3": "lg:col-span-4",
  "4": "lg:col-span-4",
  "5": "lg:col-span-4",
};

const QUOTE_HIGHLIGHT = "clean UX meets resilient architecture";

function renderHighlightedQuote(quote: string) {
  const idx = quote.indexOf(QUOTE_HIGHLIGHT);
  if (idx === -1) return quote;
  const before = quote.slice(0, idx);
  const after = quote.slice(idx + QUOTE_HIGHLIGHT.length);
  return (
    <>
      {before}
      <em className="italic text-[var(--accent-vermilion)]">
        {QUOTE_HIGHLIGHT}
      </em>
      {after}
    </>
  );
}

export function Chapter04Story() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const { motionEnabled } = useMotion();
  const { chapters, storyBeats, offThePagePhotos } = portfolioData;
  const ch04 = chapters[3];

  useGSAP(
    () => {
      if (!motionEnabled) {
        gsap.set([".story-beat", ".story-snap", ".beat-stamp"], {
          clearProps: "all",
        });
        return;
      }

      gsap.fromTo(
        ".story-beat",
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.5,
          stagger: 0.083,
          ease: "power4.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: ".story-grid",
            start: "top 86%",
            once: true,
          },
        }
      );

      gsap.fromTo(
        ".beat-stamp",
        { scale: 1.5, opacity: 0 },
        {
          scale: 1,
          opacity: 1,
          duration: 0.25,
          stagger: 0.083,
          ease: "steps(4)",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: ".story-grid",
            start: "top 84%",
            once: true,
          },
        }
      );

      gsap.fromTo(
        ".story-snap",
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.5,
          stagger: 0.083,
          ease: "power4.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: ".snaps-grid",
            start: "top 88%",
            once: true,
          },
        }
      );
    },
    { scope: sectionRef, dependencies: [motionEnabled], revertOnUpdate: true }
  );

  return (
    <section
      id="story"
      ref={sectionRef}
      aria-labelledby="story-heading"
      className="relative overflow-x-clip border-b border-[var(--ink-primary)]"
    >
      <div className="mx-auto max-w-7xl px-5 pt-20 pb-16 sm:px-8 sm:pt-28 sm:pb-24 lg:px-12">
        {/* Chapter Header */}
        <header className="relative isolate mb-12 sm:mb-16">
          <span
            aria-hidden="true"
            className="font-display-manga outline-text pointer-events-none absolute -top-8 right-0 -z-10 text-[7.5rem] leading-none opacity-15 select-none sm:text-[13rem] lg:text-[17rem]"
          >
            04
          </span>

          <p className="font-label-mono flex flex-wrap items-baseline gap-2.5 text-[var(--ink-secondary)]">
            <span
              lang="ja"
              aria-hidden="true"
              className="font-kanji-stamp text-base text-[var(--accent-vermilion)]"
            >
              {ch04.kanji}
            </span>
            <span aria-hidden="true">//</span>
            <span>
              Chapter {ch04.no} — {ch04.title}
            </span>
          </p>

          <h2
            id="story-heading"
            className="font-display-manga mt-3 text-5xl leading-[0.9] sm:text-7xl lg:text-8xl"
          >
            The{" "}
            <span className="text-[var(--accent-vermilion)]">author</span>
          </h2>
        </header>

        {/* Illustrated 5-Panel Thick-Bordered Manga Comic Spread */}
        <div className="story-grid grid grid-cols-1 gap-4 sm:gap-5 lg:grid-cols-12">
          {storyBeats.map((beat) => {
            const isPlace = beat.kind === "place";
            const isQuote = beat.kind === "quote";
            const isMotto = beat.kind === "motto";
            const isBuildOrNow = beat.kind === "build" || beat.kind === "now";
            const spanClass = BEAT_GRID_SPAN[beat.number] ?? "lg:col-span-4";

            return (
              <article
                key={beat.number}
                className={cn(
                  "story-beat relative flex min-h-[21rem] flex-col justify-between overflow-hidden border-[2.5px] border-[var(--ink-primary)] sm:min-h-[24rem]",
                  isMotto
                    ? "bg-[#0A0A0A] p-6 pt-16 pb-12 text-[#F4F1EA] sm:p-8 sm:pt-20 sm:pb-14"
                    : isQuote
                      ? "justify-center bg-[var(--bg-panel)] p-6 pt-14 text-[var(--ink-primary)] sm:p-8 sm:pt-16"
                      : "bg-[var(--bg-panel)] text-[var(--ink-primary)]",
                  spanClass
                )}
              >
                {/* Flush Black Corner Index Square (1–5) */}
                <span
                  className={cn(
                    "beat-stamp absolute top-0 left-0 z-20 grid h-9 w-9 place-items-center font-mono text-xs font-bold",
                    isMotto
                      ? "border-r-[2px] border-b-[2px] border-[#F4F1EA]/30 bg-[#0A0A0A] text-[#F4F1EA]"
                      : "border-r-[2.5px] border-b-[2.5px] border-[var(--ink-primary)] bg-[#0A0A0A] text-[#F4F1EA]"
                  )}
                >
                  {beat.number}
                </span>

                {/* Panel 1: Full Cliff-Overlooking-City Illustration + Bottom-Left Bordered Paper Caption Box */}
                {isPlace && (
                  <div className="relative flex flex-1 flex-col justify-end p-4 pt-36 sm:p-6 sm:pt-44">
                    <img
                      src="/art/story-cliff.webp"
                      alt="Silhouette standing on a cliff edge overlooking a city skyline under dramatic clouds"
                      loading="lazy"
                      className="absolute inset-0 h-full w-full object-cover object-center grayscale contrast-115"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-black/25 to-transparent"
                    />
                    <div className="relative z-10 max-w-xs border-[2px] border-[var(--ink-primary)] bg-[var(--bg-panel)]/95 p-4 text-[var(--ink-primary)] shadow-[4px_4px_0_var(--ink-primary)] sm:max-w-[22rem] sm:p-5">
                      <h3 className="font-display text-2xl leading-none tracking-tight uppercase sm:text-3xl">
                        {beat.heading}
                      </h3>
                      <p className="mt-2 font-sans text-xs leading-relaxed text-[var(--ink-secondary)] sm:text-sm">
                        {beat.body}
                      </p>
                    </div>
                  </div>
                )}

                {/* Panel 2: Large Instrument Serif Pull Quote with Highlighted Italic Phrase */}
                {isQuote && (
                  <>
                    <div
                      aria-hidden="true"
                      className="halftone-screen absolute -right-8 -bottom-10 h-56 w-56 text-[var(--ink-primary)]"
                      style={{
                        maskImage:
                          "radial-gradient(closest-side, #000 15%, transparent 100%)",
                        WebkitMaskImage:
                          "radial-gradient(closest-side, #000 15%, transparent 100%)",
                      }}
                    />
                    <blockquote className="relative my-auto">
                      <p className="font-serif-quote text-3xl leading-[1.08] text-[var(--ink-primary)] sm:text-4xl lg:text-[2.65rem]">
                        {renderHighlightedQuote(beat.body)}
                      </p>
                    </blockquote>
                    {beat.secondary && (
                      <p className="relative mt-5 max-w-md font-sans text-sm leading-relaxed text-[var(--ink-secondary)]">
                        {beat.secondary}
                      </p>
                    )}
                  </>
                )}

                {/* Panels 3 & 4: High-Contrast Monochrome Speed-Lines / Architectural Grid + Bottom-Left Bordered Caption Box */}
                {isBuildOrNow && (
                  <div className="relative flex flex-1 flex-col justify-end bg-[var(--bg-paper)] p-4 pt-28 sm:p-5 sm:pt-32">
                    {/* Comic Panel Background Texture */}
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 400 320"
                      preserveAspectRatio="none"
                      className="pointer-events-none absolute inset-0 h-full w-full text-[var(--ink-primary)]"
                    >
                      <defs>
                        <pattern
                          id={`story-grid-${beat.number}`}
                          width="28"
                          height="28"
                          patternUnits="userSpaceOnUse"
                        >
                          <path
                            d="M 28 0 L 0 0 0 28"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="0.75"
                            strokeOpacity="0.14"
                          />
                        </pattern>
                      </defs>
                      <rect
                        width="400"
                        height="320"
                        fill={`url(#story-grid-${beat.number})`}
                      />
                      {beat.kind === "build" ? (
                        <g stroke="currentColor" strokeOpacity="0.22">
                          <line x1="-20" y1="70" x2="420" y2="10" strokeWidth="1.2" />
                          <line x1="-20" y1="100" x2="420" y2="35" strokeWidth="2.2" />
                          <line x1="-20" y1="128" x2="420" y2="62" strokeWidth="1" />
                          <line x1="-20" y1="162" x2="420" y2="95" strokeWidth="1.6" />
                          <line x1="-20" y1="196" x2="420" y2="132" strokeWidth="0.9" />
                          <line x1="250" y1="-10" x2="410" y2="180" strokeWidth="1.2" />
                        </g>
                      ) : (
                        <g stroke="currentColor" strokeOpacity="0.22">
                          <line x1="360" y1="20" x2="-40" y2="140" strokeWidth="1.4" />
                          <line x1="360" y1="20" x2="20" y2="210" strokeWidth="1" />
                          <line x1="360" y1="20" x2="110" y2="260" strokeWidth="2" />
                          <line x1="360" y1="20" x2="210" y2="290" strokeWidth="1" />
                          <line x1="360" y1="20" x2="310" y2="310" strokeWidth="1.5" />
                          <circle
                            cx="310"
                            cy="56"
                            r="24"
                            fill="none"
                            strokeWidth="1.2"
                            strokeDasharray="4 4"
                          />
                        </g>
                      )}
                    </svg>

                    <div className="relative z-10 border-[2px] border-[var(--ink-primary)] bg-[var(--bg-panel)]/95 p-4 text-[var(--ink-primary)] shadow-[4px_4px_0_var(--ink-primary)] sm:p-5">
                      {beat.heading && (
                        <h3 className="font-display flex items-center gap-2.5 text-2xl leading-none tracking-tight uppercase sm:text-3xl">
                          <span>{beat.heading}</span>
                          {beat.isLive && (
                            <span
                              aria-hidden="true"
                              className={cn(
                                "inline-block h-2.5 w-2.5 rounded-full bg-[var(--accent-live)]",
                                motionEnabled && "animate-pulse"
                              )}
                            />
                          )}
                        </h3>
                      )}
                      <p className="mt-2 font-sans text-xs leading-relaxed text-[var(--ink-secondary)] sm:text-sm">
                        {beat.body}
                      </p>
                    </div>
                  </div>
                )}

                {/* Panel 5: Dark Ink Panel + Radiating Speed-Lines + Giant White Anton SHIPPING > SCROLLING */}
                {isMotto && (
                  <>
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 400 320"
                      preserveAspectRatio="none"
                      className="pointer-events-none absolute inset-0 h-full w-full text-[#F4F1EA]"
                    >
                      <g stroke="currentColor" strokeOpacity="0.14">
                        <line x1="200" y1="160" x2="0" y2="0" strokeWidth="1.5" />
                        <line x1="200" y1="160" x2="100" y2="0" strokeWidth="1" />
                        <line x1="200" y1="160" x2="200" y2="0" strokeWidth="1.2" />
                        <line x1="200" y1="160" x2="310" y2="0" strokeWidth="1" />
                        <line x1="200" y1="160" x2="400" y2="0" strokeWidth="1.5" />
                        <line x1="200" y1="160" x2="400" y2="110" strokeWidth="1.2" />
                        <line x1="200" y1="160" x2="400" y2="230" strokeWidth="1" />
                        <line x1="200" y1="160" x2="400" y2="320" strokeWidth="1.5" />
                        <line x1="200" y1="160" x2="280" y2="320" strokeWidth="1" />
                        <line x1="200" y1="160" x2="120" y2="320" strokeWidth="1.2" />
                        <line x1="200" y1="160" x2="0" y2="320" strokeWidth="1.5" />
                        <line x1="200" y1="160" x2="0" y2="190" strokeWidth="1" />
                        <line x1="200" y1="160" x2="0" y2="95" strokeWidth="1.2" />
                      </g>
                    </svg>

                    <div className="relative z-10 my-auto pt-4 pb-2">
                      <p className="font-display text-5xl leading-[0.94] tracking-tight uppercase text-[#F4F1EA] sm:text-6xl">
                        Shipping{" "}
                        <span
                          aria-hidden="true"
                          className="text-[var(--accent-vermilion)]"
                        >
                          &gt;
                        </span>
                        <span className="sr-only"> over </span>
                        <br />
                        scrolling
                      </p>
                    </div>
                  </>
                )}
              </article>
            );
          })}
        </div>

        {/* "Off the page" 4-Card Tilted Editorial Strip */}
        <div className="mt-16 sm:mt-20">
          <h3 className="font-label-mono text-[var(--ink-secondary)]">
            Off the page
          </h3>

          <ul className="snaps-grid mt-5 grid grid-cols-2 gap-4 px-1 py-2 sm:gap-6 lg:grid-cols-4">
            {offThePagePhotos.map((photo, index) => {
              const tiltClass =
                index % 2 === 0
                  ? "rotate-[-1.5deg] hover:rotate-0"
                  : "rotate-[1.2deg] hover:rotate-0";

              return (
                <li key={photo.id} className="story-snap">
                  <figure
                    className={cn(
                      "border-2 border-[var(--ink-primary)] bg-[var(--bg-panel)] p-2 pb-3 transition-transform duration-300 ease-out",
                      motionEnabled ? tiltClass : "rotate-0"
                    )}
                  >
                    <div className="aspect-[4/5] w-full overflow-hidden border border-[var(--ink-primary)] bg-[#0A0A0A]">
                      <img
                        src={photo.src}
                        alt={photo.alt}
                        loading="lazy"
                        className="h-full w-full object-cover grayscale contrast-115 transition-all duration-300 hover:grayscale-0"
                      />
                    </div>
                    <figcaption className="mt-2.5 font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-[var(--ink-primary)]">
                      {photo.caption}
                    </figcaption>
                  </figure>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
