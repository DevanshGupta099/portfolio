"use client";

import React, { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ArrowRight } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { useMotion } from "@/components/core/MotionContext";
import { useLenis } from "@/components/core/LenisProvider";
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
          opacity: 1,
          y: 0,
          yPercent: 0,
          clipPath: "none",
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
            { clipPath: "inset(0 100% 0 0)" },
            {
              clipPath: "inset(0 0% 0 0)",
              duration: 0.52,
              ease: "power3.inOut",
              clearProps: "clipPath",
            },
            0.08
          )
          .fromTo(
            ".hero-fade",
            { y: 18, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.52,
              stagger: 0.08,
              ease: "power3.out",
              clearProps: "transform,opacity",
            },
            0.2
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
      className="relative overflow-hidden border-b border-[var(--ink-primary)]"
    >
      {/* Subtle corner halftone accents matching archival print plates */}
      <div
        aria-hidden="true"
        className="halftone-screen pointer-events-none absolute -top-12 -right-12 h-72 w-72 rotate-[-8deg] text-[var(--ink-primary)]"
        style={{
          maskImage: "radial-gradient(closest-side, #000 10%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(closest-side, #000 10%, transparent 100%)",
        }}
      />

      <div className="mx-auto max-w-7xl px-5 pt-8 pb-12 sm:px-8 sm:pt-12 sm:pb-16 lg:px-12">
        {/* Top Metadata Header */}
        <div className="hero-fade flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-ink)] pb-4">
          <div className="flex flex-wrap items-center gap-4">
            <span className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[var(--ink-secondary)]">
              {ch01.no} / 08 — {ch01.title}
            </span>
            <span className="inline-flex items-baseline gap-2">
              <span
                lang="ja"
                className="font-kanji-stamp text-lg text-[var(--accent-vermilion)] sm:text-xl"
              >
                {ch01.kanji}
              </span>
              <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--ink-secondary)]">
                Chapter {ch01.no}
              </span>
            </span>
          </div>

          <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[var(--accent-vermilion)]">
            {hero.role} · {hero.location}
          </p>
        </div>

        {/* Monumental Anton Headline + Rough Brush Slash */}
        <div className="relative mt-8 sm:mt-12">
          <svg
            aria-hidden="true"
            focusable="false"
            viewBox="0 0 1300 320"
            preserveAspectRatio="none"
            className="hero-slash pointer-events-none absolute top-[26%] -left-[8vw] -z-10 h-[56%] w-[116vw] fill-[var(--accent-vermilion)] opacity-90"
          >
            <defs>
              <filter id="hero-brush-edge" x="-5%" y="-25%" width="110%" height="150%">
                <feTurbulence
                  type="fractalNoise"
                  baseFrequency="0.018 0.09"
                  numOctaves="3"
                  seed="7"
                />
                <feDisplacementMap in="SourceGraphic" scale="38" />
              </filter>
            </defs>
            <path
              filter="url(#hero-brush-edge)"
              d="M-20 225 L1320 45 L1320 112 L-20 295 Z"
            />
          </svg>

          <h1
            id="hero-title"
            className="font-display-manga text-[clamp(3.75rem,16.5vw,13.5rem)] leading-[0.88] tracking-[-0.01em] select-none"
          >
            <span className="block overflow-hidden">
              <span className="hero-line block text-[var(--ink-primary)]">
                {hero.firstName}
              </span>
            </span>
            <span className="block overflow-hidden sm:ml-16 md:ml-28">
              <span className="hero-line outline-text block">
                {hero.lastName}
              </span>
            </span>
          </h1>
        </div>

        {/* Positioning Statement & Dual CTAs */}
        <div className="hero-fade mt-8 grid gap-8 lg:mt-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="font-serif-quote max-w-2xl text-3xl leading-[1.08] sm:text-4xl lg:text-5xl">
              {hero.tagline}{" "}
              <em className="text-[var(--accent-vermilion)]">
                {hero.taglineHighlight}
              </em>
            </p>
            <p className="mt-4 max-w-xl font-sans text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-base">
              Full-stack web systems, distributed Kafka pipelines, and
              dual-model AI workflows engineered for real deadlines — from
              Bengaluru &amp; New Delhi.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3.5 lg:col-span-5 lg:justify-end">
            <a
              href="#work"
              onClick={handleWorkClick}
              style={{
                clipPath:
                  "polygon(0 0, 100% 0, calc(100% - 12px) 100%, 0 100%)",
              }}
              className="group inline-flex items-center gap-2.5 bg-[var(--ink-primary)] px-6 py-3.5 pr-8 font-sans text-xs font-extrabold uppercase tracking-[0.12em] text-[var(--bg-paper)] transition-colors hover:bg-[var(--accent-vermilion)] hover:text-[var(--ink-on-accent)]"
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
              className="inline-flex cursor-pointer items-center border border-[var(--ink-primary)] bg-[var(--bg-panel)] px-6 py-3.5 font-sans text-xs font-extrabold uppercase tracking-[0.12em] text-[var(--ink-primary)] transition-colors hover:bg-[var(--ink-primary)] hover:text-[var(--bg-paper)]"
            >
              Start a project
            </button>
          </div>
        </div>

        {/* 3-Column Metadata Strip */}
        <dl className="hero-fade mt-10 grid grid-cols-1 gap-6 border-t border-[var(--border-ink)] pt-6 md:grid-cols-3">
          <div>
            <dt className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--ink-secondary)]">
              Now
            </dt>
            <dd className="mt-1.5 font-sans text-sm font-medium text-[var(--ink-primary)]">
              {hero.currentRole}
            </dd>
          </div>

          <div>
            <dt className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--ink-secondary)]">
              Stack
            </dt>
            <dd className="mt-1.5 font-mono text-xs leading-relaxed text-[var(--ink-primary)]">
              {hero.coreStack.join(" · ")}
            </dd>
          </div>

          <div>
            <dt className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--ink-secondary)]">
              Status
            </dt>
            <dd className="mt-1.5 flex items-center gap-2.5 font-sans text-sm font-medium text-[var(--ink-primary)]">
              <span className="relative flex h-2.5 w-2.5 shrink-0" aria-hidden="true">
                {motionEnabled && (
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--accent-live)] opacity-75" />
                )}
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[var(--accent-live)]" />
              </span>
              <span>{hero.availabilityStatus}</span>
            </dd>
          </div>
        </dl>
      </div>

      {/* Opposing Marquee Ribbons */}
      <div className="relative">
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
