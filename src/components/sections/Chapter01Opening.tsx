"use client";

import React, { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ArrowRight } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { useMotion } from "@/components/core/MotionContext";
import { useLenis } from "@/components/core/LenisProvider";
import { LivingArtCanvas } from "@/components/core/LivingArtCanvas";
import { MarqueeRibbon } from "@/components/ui/MarqueeRibbon";

gsap.registerPlugin(useGSAP);

export interface Chapter01OpeningProps {
  onStartProject?: () => void;
}

export function Chapter01Opening({ onStartProject }: Chapter01OpeningProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const { motionEnabled } = useMotion();
  const { scrollTo } = useLenis();
  const { hero, chapters } = portfolioData;
  const ch01 = chapters[0];

  useGSAP(
    () => {
      if (!motionEnabled) {
        gsap.set([".hero-line", ".hero-fade", ".hero-slash"], {
          clearProps: "all",
        });
        return;
      }

      const playEntrance = () => {
        const tl = gsap.timeline({ defaults: { ease: "power4.out" } });

        tl.fromTo(
          ".hero-line",
          { yPercent: 108 },
          {
            yPercent: 0,
            duration: 0.72,
            stagger: 0.1,
            clearProps: "transform",
          }
        )
          .fromTo(
            ".hero-slash",
            { scaleX: 0, opacity: 0 },
            {
              scaleX: 1,
              opacity: 0.9,
              transformOrigin: "left center",
              duration: 0.5,
              ease: "power3.inOut",
              clearProps: "transform,opacity",
            },
            0.08
          )
          .fromTo(
            ".hero-fade",
            { y: 16, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.5,
              stagger: 0.07,
              ease: "power3.out",
              clearProps: "transform,opacity",
            },
            0.18
          );
      };

      const preloaderActive = Boolean(
        document.querySelector('[data-preloader="true"]')
      );

      if (preloaderActive) {
        const onIntro = () => playEntrance();
        window.addEventListener("dg:intro", onIntro, { once: true });
        return () => window.removeEventListener("dg:intro", onIntro);
      }

      playEntrance();
    },
    { scope: sectionRef, dependencies: [motionEnabled], revertOnUpdate: true }
  );

  const handleWorkClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    scrollTo("#work");
    window.history.replaceState(null, "", "#work");
  };

  const handleStartProject = () => {
    if (onStartProject) {
      onStartProject();
      return;
    }
    const event = new CustomEvent("dg:open-inquiry", { cancelable: true });
    const notHandled = window.dispatchEvent(event);
    if (notHandled) {
      scrollTo("#contact");
      window.history.replaceState(null, "", "#contact");
    }
  };

  return (
    <section
      id="opening"
      ref={sectionRef}
      aria-labelledby="hero-title"
      className="relative flex min-h-[calc(100svh-4rem)] flex-col justify-between overflow-hidden border-b border-[var(--ink-primary)]"
    >
      {/* Main Above-the-Fold Stage */}
      <div className="relative flex flex-1 flex-col justify-center">
        {/* Far-Left Margin Vertical Chapter Indicator */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-3 z-20 hidden -translate-y-1/2 lg:block xl:left-5"
        >
          <span className="hero-fade block">
            <span
              style={{ writingMode: "vertical-rl", transform: "rotate(180deg)" }}
              className="inline-flex items-center gap-3 font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-[var(--ink-secondary)]"
            >
              <span>
                {ch01.no} / 08 — {ch01.title}
              </span>
              <span className="inline-block h-8 w-px bg-[var(--border-ink)]" />
            </span>
          </span>
        </div>

        {/* Bottom-Right 12fps Animated Manga Character Plate (layered behind text on mobile/tablet, above brush slash on desktop) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-0 bottom-0 z-[2] h-[54%] w-[78%] opacity-[0.18] sm:h-[70%] sm:w-[54%] sm:opacity-30 md:h-[78%] md:w-[48%] md:opacity-35 lg:z-20 lg:h-[92%] lg:w-[45%] lg:opacity-100"
        >
          <LivingArtCanvas src="/art/hero-character.webp" />
        </div>

        <div className="relative z-10 mx-auto w-full max-w-7xl px-5 pt-5 pb-6 sm:px-8 sm:pt-7 sm:pb-7 lg:pr-12 lg:pl-14">
          {/* Top Metadata Header */}
          <div className="hero-fade flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-ink)] pb-2.5">
            <div className="flex flex-wrap items-center gap-3.5">
              <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--ink-secondary)] lg:hidden">
                {ch01.no} / 08 — {ch01.title}
              </span>
              <span className="inline-flex items-baseline gap-2">
                <span
                  lang="ja"
                  className="font-kanji-stamp text-base text-[var(--accent-vermilion)] sm:text-lg"
                >
                  {ch01.kanji}
                </span>
                <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--ink-secondary)]">
                  Chapter {ch01.no}
                </span>
              </span>
            </div>

            <p className="inline-flex max-w-full flex-wrap items-center border border-[var(--border-ink)] bg-[var(--bg-paper)]/90 px-2.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--accent-vermilion)] backdrop-blur-[2px]">
              {hero.role} · {hero.location}
            </p>
          </div>

          {/* Monumental Anton Headline + Layered Crimson Ink Brush Slash */}
          <div className="relative isolate mt-3 sm:mt-4">
            <svg
              aria-hidden="true"
              focusable="false"
              viewBox="0 0 1300 320"
              preserveAspectRatio="none"
              className="hero-slash pointer-events-none absolute top-[44%] -left-[6vw] z-0 h-[48%] w-[112vw] overflow-visible fill-[var(--accent-vermilion)] opacity-90 mix-blend-multiply"
            >
              <defs>
                <filter
                  id="hero-brush-edge"
                  x="-10%"
                  y="-45%"
                  width="120%"
                  height="190%"
                >
                  <feTurbulence
                    type="fractalNoise"
                    baseFrequency="0.018 0.09"
                    numOctaves="3"
                    seed="7"
                  />
                  <feDisplacementMap in="SourceGraphic" scale="36" />
                </filter>
              </defs>
              <path
                filter="url(#hero-brush-edge)"
                d="M-20 205 L1320 35 L1320 112 L-20 285 Z"
              />
            </svg>

            <h1
              id="hero-title"
              className="font-display-manga relative z-10 text-[clamp(3.35rem,11vw,9.75rem)] leading-[0.86] tracking-[-0.01em] select-none"
            >
              <span className="block overflow-hidden">
                <span className="hero-line block text-[var(--ink-primary)]">
                  {hero.firstName}
                </span>
              </span>
              <span className="block overflow-hidden sm:ml-14 md:ml-24">
                <span className="hero-line outline-text block">
                  {hero.lastName}
                </span>
              </span>
            </h1>
          </div>

          {/* Left-Aligned Positioning Statement, Dual CTAs & Meta Strip */}
          <div className="hero-fade mt-4 lg:mt-5 lg:max-w-[58%]">
            <p className="font-serif-quote max-w-xl text-2xl leading-[1.08] sm:text-3xl lg:text-[2.35rem]">
              {hero.tagline}{" "}
              <em className="text-[var(--accent-vermilion)]">
                {hero.taglineHighlight}
              </em>
            </p>

            <p className="mt-2.5 max-w-lg font-sans text-sm leading-relaxed text-[var(--ink-secondary)]">
              Full-stack web systems, distributed Kafka pipelines, and
              dual-model AI workflows engineered for real deadlines — from
              Bengaluru &amp; New Delhi.
            </p>

            <div className="mt-4 flex flex-wrap items-center gap-3">
              <a
                href="#work"
                onClick={handleWorkClick}
                style={{
                  clipPath:
                    "polygon(0 0, 100% 0, calc(100% - 12px) 100%, 0 100%)",
                }}
                className="group inline-flex items-center gap-2.5 bg-[var(--ink-primary)] px-5 py-3 pr-7 font-sans text-xs font-extrabold uppercase tracking-[0.12em] text-[var(--bg-paper)] transition-colors hover:bg-[var(--accent-vermilion)] hover:text-[var(--ink-on-accent)]"
              >
                <span>View the work</span>
                <ArrowRight
                  aria-hidden="true"
                  className="h-4 w-4 transition-transform group-hover:translate-x-1"
                />
              </a>

              <button
                type="button"
                onClick={handleStartProject}
                className="inline-flex cursor-pointer items-center border border-[var(--ink-primary)] bg-[var(--bg-panel)] px-5 py-3 font-sans text-xs font-extrabold uppercase tracking-[0.12em] text-[var(--ink-primary)] transition-colors hover:bg-[var(--ink-primary)] hover:text-[var(--bg-paper)]"
              >
                Start a project
              </button>
            </div>

            {/* Compact 3-Column Metadata Strip */}
            <dl className="mt-5 grid grid-cols-1 gap-4 border-t border-[var(--border-ink)] pt-3.5 sm:grid-cols-3">
              <div>
                <dt className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--ink-secondary)]">
                  Now
                </dt>
                <dd className="mt-1 font-sans text-xs leading-snug font-medium text-[var(--ink-primary)] sm:text-[13px]">
                  {hero.currentRole}
                </dd>
              </div>

              <div>
                <dt className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--ink-secondary)]">
                  Stack
                </dt>
                <dd className="mt-1 font-mono text-[11px] leading-snug text-[var(--ink-primary)]">
                  {hero.coreStack.join(" · ")}
                </dd>
              </div>

              <div>
                <dt className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--ink-secondary)]">
                  Status
                </dt>
                <dd className="mt-1 flex items-center gap-2 font-sans text-xs leading-snug font-medium text-[var(--ink-primary)] sm:text-[13px]">
                  <span
                    className="relative flex h-2 w-2 shrink-0"
                    aria-hidden="true"
                  >
                    {motionEnabled && (
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--accent-live)] opacity-75" />
                    )}
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--accent-live)]" />
                  </span>
                  <span>{hero.availabilityStatus}</span>
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </div>

      {/* Opposing Marquee Ribbons */}
      <div className="relative z-10">
        <MarqueeRibbon
          items={hero.marqueeStack}
          direction="left"
          variant="ink"
        />
        <MarqueeRibbon
          items={hero.marqueeTaglines}
          direction="right"
          variant="paper"
          className="-mt-[1px]"
        />
      </div>
    </section>
  );
}
