"use client";

import React, { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ArrowRight } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { useMotion } from "@/components/core/MotionContext";
import { useLenis } from "@/components/core/LenisProvider";
import { LivingArtCanvas } from "@/components/core/LivingArtCanvas";
import { CrossedMarqueePair } from "@/components/ui/MarqueeRibbon";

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
  const displayLocation = hero.location.replace(/,\s*India$/i, "");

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
      className="relative z-10 flex min-h-[calc(100svh-4rem)] flex-col justify-between overflow-x-clip border-b border-[var(--ink-primary)]"
    >
      {/* Main Above-the-Fold Stage */}
      <div className="relative flex flex-1 flex-col justify-center">
        {/* Bottom-Right 12fps Animated Manga Character Plate (behind text on mobile/tablet, above crimson brush slash on desktop at z-20) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-0 bottom-0 z-[2] h-[54%] w-[78%] opacity-[0.18] sm:h-[70%] sm:w-[54%] sm:opacity-30 md:h-[78%] md:w-[48%] md:opacity-35 lg:z-20 lg:h-[92%] lg:w-[45%] lg:opacity-100"
        >
          <LivingArtCanvas src="/art/hero-character.webp" />
        </div>

        <div className="relative z-10 mx-auto w-full max-w-7xl px-5 pt-4 pb-6 sm:px-8 sm:pt-5 sm:pb-6 lg:px-12">
          {/* Top-Left Inline Chapter Stamp + 32px Accent Rule + Role/Location */}
          <div className="hero-fade flex flex-wrap items-center gap-3 lg:max-w-[64%]">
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

            <span
              aria-hidden="true"
              className="inline-block h-[1.5px] w-8 shrink-0 bg-[var(--accent-vermilion)]"
            />

            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--ink-primary)]">
              {hero.role} · {displayLocation}
            </p>
          </div>

          {/* Monumental Anton Headline + Jagged Crimson Brush Slash Through GUPTA */}
          <div className="relative isolate mt-3 sm:mt-4">
            <svg
              aria-hidden="true"
              focusable="false"
              viewBox="0 0 1300 320"
              preserveAspectRatio="none"
              className="hero-slash pointer-events-none absolute top-[46%] -left-[6vw] z-0 h-[46%] w-[112vw] overflow-visible fill-[var(--accent-vermilion)] opacity-90 mix-blend-multiply"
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

          {/* Tagline + Tight 2-Column Bottom Row (Stacked CTAs + Compact Key-Value Meta Grid) */}
          <div className="hero-fade mt-4 lg:mt-5 lg:max-w-[56%]">
            <p className="font-serif-quote max-w-xl text-2xl leading-[1.08] sm:text-3xl lg:text-[2.25rem]">
              {hero.tagline}{" "}
              <em className="italic text-[var(--accent-vermilion)]">
                {hero.taglineHighlight}
              </em>
            </p>

            <div className="mt-5 grid grid-cols-1 gap-6 border-t border-[var(--border-ink)] pt-4 sm:grid-cols-[auto_minmax(0,1fr)] sm:items-start sm:gap-7">
              {/* Left Column: Stacked CTAs */}
              <div className="flex flex-col items-stretch gap-2.5 sm:w-48 shrink-0">
                <a
                  href="#work"
                  onClick={handleWorkClick}
                  style={{
                    clipPath:
                      "polygon(0 0, 100% 0, calc(100% - 12px) 100%, 0 100%)",
                  }}
                  className="group inline-flex items-center justify-between gap-2.5 bg-[var(--ink-primary)] px-5 py-3 pr-6 font-sans text-xs font-extrabold uppercase tracking-[0.12em] text-[var(--bg-paper)] transition-colors hover:bg-[var(--accent-vermilion)] hover:text-[var(--ink-on-accent)]"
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
                  className="inline-flex cursor-pointer items-center justify-center border border-[var(--ink-primary)] bg-[var(--bg-panel)] px-5 py-2.5 font-sans text-xs font-extrabold uppercase tracking-[0.12em] text-[var(--ink-primary)] transition-colors hover:bg-[var(--ink-primary)] hover:text-[var(--bg-paper)]"
                >
                  Start a project
                </button>
              </div>

              {/* Right Column (Middle-Left of Viewport, Clear of Character): Compact Vertical 2-Col Key-Value Grid */}
              <dl className="grid grid-cols-[4.25rem_minmax(0,1fr)] gap-x-4 gap-y-2.5 sm:border-l sm:border-[var(--border-ink)] sm:pl-6">
                <dt className="pt-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--ink-secondary)]">
                  Now
                </dt>
                <dd className="font-sans text-xs leading-snug font-medium text-[var(--ink-primary)]">
                  {hero.currentRole}
                </dd>

                <dt className="pt-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--ink-secondary)]">
                  Stack
                </dt>
                <dd className="font-mono text-[11px] leading-snug text-[var(--ink-primary)]">
                  {hero.coreStack.join(" · ")}
                </dd>

                <dt className="pt-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--ink-secondary)]">
                  Status
                </dt>
                <dd className="flex items-center gap-2 font-sans text-xs leading-snug font-medium text-[var(--ink-primary)]">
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
              </dl>
            </div>
          </div>
        </div>
      </div>

      {/* Criss-Crossed Tilted Anton Display Tapes */}
      <CrossedMarqueePair
        topItems={hero.marqueeStack}
        bottomItems={hero.marqueeTaglines}
        topVariant="ink"
        bottomVariant="paper"
        topDirection="left"
        bottomDirection="right"
        className="z-20 -mb-10 sm:-mb-12"
      />
    </section>
  );
}
