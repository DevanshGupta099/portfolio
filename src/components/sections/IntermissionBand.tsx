"use client";

import React, { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { useMotion } from "@/components/core/MotionContext";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const BANNER_SEGMENTS = [
  "FULL STACK",
  "NO FLUFF",
  "REAL SHIP",
  "SHIPPING > SCROLLING",
];

export function IntermissionBand() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const { motionEnabled } = useMotion();

  useGSAP(
    () => {
      if (!motionEnabled) {
        gsap.set(
          [
            ".intermission-slit",
            ".intermission-scrub-line",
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
        ".intermission-scrub-line",
        { xPercent: 8 },
        {
          xPercent: -24,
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
            start: "top 90%",
            end: "top 32%",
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
      className="relative overflow-x-clip border-b border-[var(--ink-primary)] bg-[#0A0A0A] text-[#F4F1EA]"
    >
      {/* Minimal Dark Editorial Top Strip */}
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-3 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#F4F1EA]/65 sm:px-8 lg:px-12">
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

      {/* Full-Bleed Edge-to-Edge Monochrome Manga Eyes Plate (Stepped Horizontal Slit Reveal) */}
      <div className="intermission-slit relative h-[38vh] w-full overflow-hidden bg-[#0A0A0A] sm:h-[46vh]">
        <img
          src="/art/intermission-eyes.webp"
          alt=""
          aria-hidden="true"
          loading="lazy"
          className="h-full w-full object-cover object-center grayscale contrast-125"
        />
        <div
          aria-hidden="true"
          className="halftone-screen absolute inset-0 text-[#F4F1EA] opacity-10"
        />
      </div>

      {/* Flush Colossal Single-Line Scroll-Scrubbed Anton Banner on Solid #0A0A0A */}
      <div className="intermission-statement overflow-x-clip border-t border-[#F4F1EA]/15 bg-[#0A0A0A] py-7 select-none sm:py-10">
        <p className="intermission-scrub-line font-display ink-fill-sweep--dark w-max pl-5 text-[clamp(4.5rem,11vw,9.5rem)] leading-[0.9] tracking-tight whitespace-nowrap uppercase sm:pl-8 lg:pl-12">
          {BANNER_SEGMENTS.map((segment, index) => (
            <React.Fragment key={segment}>
              <span>{segment}</span>
              {index < BANNER_SEGMENTS.length - 1 && (
                <span
                  aria-hidden="true"
                  className="mx-5 inline-block text-[var(--accent-vermilion)] sm:mx-8"
                  style={{
                    WebkitTextStroke: "0px",
                    WebkitTextFillColor: "var(--accent-vermilion)",
                  }}
                >
                  ✦
                </span>
              )}
            </React.Fragment>
          ))}
        </p>
      </div>
    </section>
  );
}
