"use client";

import React, { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { useMotion } from "@/components/core/MotionContext";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function IntermissionBand() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const { motionEnabled } = useMotion();

  useGSAP(
    () => {
      if (!motionEnabled) {
        gsap.set(
          [
            ".intermission-slit",
            ".intermission-scrub-left",
            ".intermission-scrub-right",
            ".intermission-statement",
          ],
          { clearProps: "all" }
        );
        return;
      }

      gsap.fromTo(
        ".intermission-slit",
        { clipPath: "inset(46% 0% 46% 0%)" },
        {
          clipPath: "inset(0% 0% 0% 0%)",
          duration: 0.72,
          ease: "steps(6)",
          clearProps: "clipPath",
          scrollTrigger: {
            trigger: ".intermission-slit",
            start: "top 84%",
            once: true,
          },
        }
      );

      gsap.fromTo(
        ".intermission-scrub-left",
        { xPercent: 7 },
        {
          xPercent: -7,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        }
      );

      gsap.fromTo(
        ".intermission-scrub-right",
        { xPercent: -7 },
        {
          xPercent: 7,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        }
      );

      gsap.fromTo(
        ".intermission-statement",
        { "--f": "0%" } as gsap.TweenVars,
        {
          "--f": "100%",
          ease: "none",
          scrollTrigger: {
            trigger: ".intermission-statement",
            start: "top 88%",
            end: "top 34%",
            scrub: true,
          },
        } as gsap.TweenVars
      );
    },
    { scope: sectionRef, dependencies: [motionEnabled], revertOnUpdate: true }
  );

  return (
    <section
      ref={sectionRef}
      aria-label="Intermission — Engineering Thesis"
      className="relative overflow-x-clip border-b border-[var(--ink-primary)] bg-[var(--paper-alt)]/55 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        {/* Editorial Label Strip */}
        <div className="mb-5 flex items-center justify-between gap-4 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--ink-secondary)]">
          <span className="inline-flex items-center gap-2">
            <span
              lang="ja"
              aria-hidden="true"
              className="font-kanji-stamp text-sm text-[var(--accent-vermilion)]"
            >
              幕間
            </span>
            <span>// Intermission</span>
          </span>
          <span>03 → 04</span>
        </div>

        {/* Wide Monochrome Manga Eye / Horizon Artwork Plate (Horizontal Slit Reveal) */}
        <div className="intermission-slit relative h-44 w-full overflow-hidden border border-[var(--ink-primary)] bg-[var(--ink-primary)] sm:h-60 lg:h-72">
          <img
            src="/art/intermission-eyes.webp"
            alt=""
            aria-hidden="true"
            loading="lazy"
            className="h-full w-full object-cover object-center grayscale contrast-125"
          />
          <div
            aria-hidden="true"
            className="halftone-screen absolute inset-0 text-[var(--bg-paper)] opacity-15"
          />
        </div>

        {/* Scroll-Scrubbed Kinetic Statement with Opposing Scrub-X & --f Ink-Fill Sweep */}
        <div className="intermission-statement mt-10 space-y-2 overflow-x-clip text-center select-none sm:mt-14">
          <p className="intermission-scrub-left font-display-manga ink-fill-sweep text-[clamp(2rem,7vw,6.25rem)] leading-[0.9] tracking-tight">
            BUILD REAL SYSTEMS
          </p>
          <p className="intermission-scrub-right font-display-manga ink-fill-sweep text-[clamp(2rem,7vw,6.25rem)] leading-[0.9] tracking-tight">
            <span
              aria-hidden="true"
              className="mr-2 text-[var(--accent-vermilion)] sm:mr-3"
              style={{ WebkitTextStroke: "0px" }}
            >
              ✦
            </span>
            SHIP ON DEADLINES
          </p>
        </div>
      </div>
    </section>
  );
}
