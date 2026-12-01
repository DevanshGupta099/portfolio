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
  "1": "lg:col-span-5",
  "2": "lg:col-span-7",
  "3": "lg:col-span-4",
  "4": "lg:col-span-3",
  "5": "lg:col-span-5",
};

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

        {/* 5 Numbered Editorial Beats */}
        <div className="story-grid grid grid-cols-1 gap-4 lg:grid-cols-12">
          {storyBeats.map((beat) => {
            const isQuote = beat.kind === "quote";
            const isMotto = beat.kind === "motto";
            const spanClass = BEAT_GRID_SPAN[beat.number] ?? "lg:col-span-6";

            return (
              <article
                key={beat.number}
                className={cn(
                  "story-beat relative flex flex-col justify-between overflow-hidden border border-[var(--ink-primary)] p-6 sm:p-8",
                  isMotto
                    ? "bg-[var(--ink-primary)] pb-9 text-[var(--bg-paper)] sm:pb-11"
                    : "bg-[var(--bg-panel)] text-[var(--ink-primary)]",
                  isQuote && "min-h-[16rem] justify-center",
                  spanClass
                )}
              >
                {/* Beat Number Corner Stamp */}
                <span
                  className={cn(
                    "beat-stamp self-start px-2.5 py-0.5 font-mono text-xs font-bold",
                    isMotto
                      ? "bg-[var(--bg-paper)] text-[var(--ink-primary)]"
                      : "bg-[var(--ink-primary)] text-[var(--bg-paper)]"
                  )}
                >
                  {beat.number}
                </span>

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
                    <blockquote className="relative my-5">
                      <p className="font-serif-quote text-3xl italic leading-[1.06] text-[var(--ink-primary)] sm:text-4xl lg:text-[2.75rem]">
                        {beat.body}
                      </p>
                    </blockquote>
                    {beat.secondary && (
                      <p className="relative max-w-md font-sans text-sm leading-relaxed text-[var(--ink-secondary)]">
                        {beat.secondary}
                      </p>
                    )}
                  </>
                )}

                {isMotto && (
                  <div className="my-auto pt-8 pb-3 sm:pt-10 sm:pb-4">
                    <p className="font-display-manga text-5xl leading-[0.96] sm:text-6xl lg:text-7xl">
                      Shipping{" "}
                      <span
                        aria-hidden="true"
                        className="text-[var(--accent-vermilion)]"
                      >
                        &gt;
                      </span>
                      <span className="sr-only"> over </span>{" "}
                      scrolling
                    </p>
                  </div>
                )}

                {!isQuote && !isMotto && (
                  <div className="mt-10">
                    {beat.heading && (
                      <h3 className="font-display-manga flex items-center gap-2.5 text-3xl leading-none sm:text-4xl">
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
                    <p className="mt-3 font-sans text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-base">
                      {beat.body}
                    </p>
                  </div>
                )}
              </article>
            );
          })}
        </div>

        {/* "Off the page" 4-Card Tilted Photo Strip */}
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
                      "border border-[var(--ink-primary)] bg-[var(--bg-panel)] p-2 pb-3 transition-transform duration-300 ease-out",
                      motionEnabled ? tiltClass : "rotate-0"
                    )}
                  >
                    <div className="aspect-[4/5] w-full overflow-hidden border border-[var(--border-ink)] bg-[var(--ink-primary)]">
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
