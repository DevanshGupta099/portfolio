"use client";

import React, { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowUpRight } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { useMotion } from "@/components/core/MotionContext";
import { MarqueeRibbon } from "@/components/ui/MarqueeRibbon";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function Chapter06Receipts() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const { motionEnabled } = useMotion();
  const { chapters, receipts, services } = portfolioData;
  const ch06 = chapters[5];

  const receiptMarqueeItems = receipts.map((r) => `${r.event} · ${r.rank}`);
  const serviceMarqueeItems = [
    "Open to engineering roles",
    ...services.map((s) => s.title),
  ];

  useGSAP(
    () => {
      if (!motionEnabled) {
        gsap.set(".receipt-item", {
          clearProps: "all",
        });
        gsap.set(".receipt-stamp", {
          clearProps: "all",
          scale: 1,
          opacity: 1,
          rotation: -3,
        });
        return;
      }

      gsap.fromTo(
        ".receipt-item",
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.5,
          stagger: 0.083,
          ease: "power4.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: ".receipt-grid",
            start: "top 86%",
            once: true,
          },
        }
      );

      gsap.fromTo(
        ".receipt-stamp",
        { scale: 1.9, opacity: 0, rotation: -14 },
        {
          scale: 1,
          opacity: 1,
          rotation: -3,
          duration: 0.25,
          stagger: 0.083,
          ease: "steps(4)",
          scrollTrigger: {
            trigger: ".receipt-grid",
            start: "top 82%",
            once: true,
          },
        }
      );
    },
    { scope: sectionRef, dependencies: [motionEnabled], revertOnUpdate: true }
  );

  return (
    <section
      id="receipts"
      ref={sectionRef}
      aria-labelledby="receipts-heading"
      className="relative overflow-x-clip border-b border-[var(--ink-primary)]"
    >
      <div className="mx-auto max-w-7xl px-5 pt-20 pb-16 sm:px-8 sm:pt-28 sm:pb-24 lg:px-12">
        {/* Chapter Header */}
        <header className="relative isolate mb-12 sm:mb-16">
          <span
            aria-hidden="true"
            className="font-display-manga outline-text pointer-events-none absolute -top-8 right-0 -z-10 text-[7.5rem] leading-none opacity-15 select-none sm:text-[13rem] lg:text-[17rem]"
          >
            06
          </span>

          <p className="font-label-mono flex flex-wrap items-baseline gap-2.5 text-[var(--ink-secondary)]">
            <span
              lang="ja"
              aria-hidden="true"
              className="font-kanji-stamp text-base text-[var(--accent-vermilion)]"
            >
              {ch06.kanji}
            </span>
            <span aria-hidden="true">//</span>
            <span>
              Chapter {ch06.no} — {ch06.title}
            </span>
          </p>

          <h2
            id="receipts-heading"
            className="font-display-manga mt-3 text-5xl leading-[0.9] sm:text-7xl lg:text-8xl"
          >
            The{" "}
            <span className="text-[var(--accent-vermilion)]">receipts</span>
          </h2>

          <p className="mt-4 max-w-xl font-sans text-base leading-relaxed text-[var(--ink-secondary)]">
            Verified credentials, hackathon builds, and production launches —
            each tied directly to the artifact that earned it.
          </p>
        </header>

        {/* 3-Column Serrated Thermal Receipt Grid */}
        <ul className="receipt-grid grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {receipts.map((receipt) => (
            <li
              key={receipt.id}
              className="receipt-item h-full min-w-0 drop-shadow-[0_2px_0_var(--ink-primary)]"
            >
              <article className="receipt-card--serrated flex h-full min-h-[17rem] min-w-0 flex-col justify-between p-5 sm:p-6">
                <div>
                  {/* Thermal Receipt Header Rule */}
                  <p className="border-b border-dashed border-[#111111]/30 pb-3 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--ink-secondary)]">
                    {receipt.receiptNumber}
                  </p>

                  {/* Placement / Verification Rank */}
                  <p className="font-display-manga mt-4 text-4xl leading-[0.94] text-[var(--ink-primary)] sm:text-5xl">
                    {receipt.rank}
                  </p>

                  {/* Event / Credential Title & Organizer */}
                  <h3 className="mt-3 font-sans text-base font-bold leading-snug break-words text-[var(--ink-primary)]">
                    {receipt.event}
                  </h3>
                  <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.08em] break-words text-[var(--ink-secondary)]">
                    {receipt.organizer}
                  </p>
                </div>

                {/* Footer: Built Link + Optional Note + RECEIVED Ink Stamp */}
                <div className="mt-6 border-t border-dashed border-[#111111]/25 pt-4 pr-20">
                  <p className="font-mono text-xs text-[var(--ink-secondary)]">
                    <span className="mr-1.5 uppercase tracking-[0.1em]">
                      Built
                    </span>
                    {receipt.projectUrl ? (
                      <a
                        href={receipt.projectUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        data-cursor="VISIT"
                        className="inline-flex items-center gap-1 font-semibold text-[var(--ink-primary)] underline decoration-[var(--accent-vermilion)] decoration-2 underline-offset-4 transition-colors hover:text-[var(--accent-vermilion)]"
                      >
                        <span>{receipt.projectBuilt}</span>
                        <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                      </a>
                    ) : (
                      <span className="font-semibold text-[var(--ink-primary)]">
                        {receipt.projectBuilt}
                      </span>
                    )}
                  </p>

                  {receipt.note && (
                    <p className="mt-1.5 font-sans text-xs text-[var(--ink-secondary)]">
                      {receipt.note}
                    </p>
                  )}
                </div>

                {/* Boxed RECEIVED Ink Stamp (rotated -3deg via GSAP) */}
                <span
                  aria-hidden="true"
                  style={{ transform: "rotate(-3deg)" }}
                  className="receipt-stamp font-display-manga pointer-events-none absolute right-4 bottom-7 border-2 border-[var(--accent-vermilion)] px-2.5 py-1 text-sm leading-none tracking-wider text-[var(--accent-vermilion)] select-none"
                >
                  RECEIVED
                </span>
              </article>
            </li>
          ))}
        </ul>
      </div>

      {/* Dual Opposing Marquee Dividers */}
      <MarqueeRibbon
        items={receiptMarqueeItems}
        direction="left"
        variant="ink"
      />
      <MarqueeRibbon
        items={serviceMarqueeItems}
        direction="right"
        variant="paper"
        className="-mt-[1px]"
      />
    </section>
  );
}
