"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CustomEase } from "gsap/CustomEase";
import { useGSAP } from "@gsap/react";
import { portfolioData } from "@/data/portfolio";
import { useMotion } from "@/components/core/MotionContext";
import { useLenis } from "@/components/core/LenisProvider";
import { WebGLCanvas } from "@/components/core/WebGLCanvas";
import { LivingArtCanvas } from "@/components/core/LivingArtCanvas";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, CustomEase, useGSAP);
  CustomEase.create("slam", ".16,1,.3,1");
}

const F = (n: number) => n / 24;
const CHAR_WEIGHTS = [-0.7, 0.5, -0.25, 1, -0.9, 0.35, -0.55, 0.8, -0.3];

export interface Chapter01OpeningProps {
  onStartProject?: () => void;
}

export function Chapter01Opening({ onStartProject }: Chapter01OpeningProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const { motionEnabled } = useMotion();
  const { scrollTo } = useLenis();
  const { hero, chapters } = portfolioData;
  const ch01 = chapters[0];

  const firstChars = Array.from(hero.firstName);
  const lastChars = Array.from(hero.lastName);

  // Desktop per-character 3D mouse parallax on hero display letters
  useEffect(() => {
    if (!motionEnabled) return;
    const section = sectionRef.current;
    if (!section) return;

    const fineDesktop = window.matchMedia(
      "(hover: hover) and (pointer: fine) and (min-width: 900px)"
    ).matches;
    if (!fineDesktop) return;

    const chars = Array.from(section.querySelectorAll<HTMLElement>(".hero__ch"));
    if (!chars.length) return;

    const controllers = chars.map((ch, idx) => {
      const w = CHAR_WEIGHTS[idx % CHAR_WEIGHTS.length];
      gsap.set(ch, { transformPerspective: 700 });
      return {
        w,
        xTo: gsap.quickTo(ch, "x", { duration: 0.45, ease: "power3" }),
        yTo: gsap.quickTo(ch, "y", { duration: 0.45, ease: "power3" }),
        ryTo: gsap.quickTo(ch, "rotationY", { duration: 0.45, ease: "power3" }),
      };
    });

    const onMove = (e: PointerEvent) => {
      const nx = (e.clientX / Math.max(1, window.innerWidth) - 0.5) * 2;
      const ny = (e.clientY / Math.max(1, window.innerHeight) - 0.5) * 2;
      for (const ctrl of controllers) {
        ctrl.xTo(nx * 10 * ctrl.w);
        ctrl.yTo(ny * 8 * ctrl.w);
        ctrl.ryTo(nx * 9 * ctrl.w);
      }
    };

    const onLeave = () => {
      for (const ctrl of controllers) {
        ctrl.xTo(0);
        ctrl.yTo(0);
        ctrl.ryTo(0);
      }
    };

    section.addEventListener("pointermove", onMove, { passive: true });
    section.addEventListener("pointerleave", onLeave);
    return () => {
      section.removeEventListener("pointermove", onMove);
      section.removeEventListener("pointerleave", onLeave);
    };
  }, [motionEnabled]);

  useGSAP(
    () => {
      const section = sectionRef.current;
      if (!section) return;

      if (!motionEnabled) {
        gsap.set(
          [
            ".hero__slash",
            ".hero__art",
            ".hero__canvas",
            ".hero__top",
            ".hero__foot",
            ".hero__name-wrap",
          ],
          { clearProps: "all" }
        );
        return;
      }

      // Intro reveal once preloader completes (or immediately on revisit)
      const playIntro = () => {
        const tl = gsap.timeline({ defaults: { ease: "slam" } });
        tl.fromTo(
          ".hero__slash",
          { scaleX: 0, opacity: 0 },
          {
            scaleX: 1,
            opacity: 1,
            transformOrigin: "left center",
            duration: F(14),
            clearProps: "transform,opacity",
          },
          0
        )
          .fromTo(
            ".hero__art",
            { y: 26, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: F(15),
              clearProps: "transform,opacity",
            },
            F(2)
          )
          .fromTo(
            "[data-intro]",
            { y: 20, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: F(12),
              stagger: F(2),
              clearProps: "transform,opacity",
            },
            F(3)
          );
      };

      if (document.documentElement.hasAttribute("data-loading")) {
        const onIntro = () => playIntro();
        window.addEventListener("dg:intro", onIntro, { once: true });
        return () => window.removeEventListener("dg:intro", onIntro);
      }

      playIntro();

      // Desktop smooth non-pinned multi-layer parallax scrub (matches reference scroll feel)
      const mm = gsap.matchMedia();
      mm.add("(min-width: 900px)", () => {
        const scrollTl = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });

        scrollTl
          .to(
            ".hero__name",
            { yPercent: -4, duration: 1, ease: "none" },
            0
          )
          .to(
            ".hero__slash",
            { yPercent: 14, rotate: -1.5, duration: 1, ease: "none" },
            0
          )
          .to(
            ".hero__art",
            { scale: 1.05, yPercent: 4, duration: 1, ease: "none" },
            0
          )
          .to(
            ".hero__canvas",
            { yPercent: 12, duration: 1, ease: "none" },
            0
          );
      });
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
      className="hero on-paper z-[1]"
    >
      {/* Hero-scoped WebGL Halftone & Horizontal Wind Streaks */}
      <WebGLCanvas />

      {/* 12fps Living Ink Hero Character Silhouette */}
      <div className="hero__art" aria-hidden="true">
        <LivingArtCanvas src="/art/hero-character.webp" />
      </div>

      {/* Top Eyebrow */}
      <div className="hero__top" data-intro="">
        <span lang="ja" className="hero__kanji jp">
          {ch01.kanji}
        </span>
        <span className="label text-[var(--mute)]">Chapter {ch01.no}</span>
        <span className="hero__role-wrap">
          <span aria-hidden="true" className="hero__rule" />
          <p className="label text-[var(--accent)]">
            {hero.role} · {hero.location}
          </p>
        </span>
      </div>

      {/* Monumental Hero Name + Confined Crimson Brush Slash + Preloader Liquid-Ink Wave Mask */}
      <div className="hero__name-wrap">
        {/* Crimson Displaced Brushstroke Slash — bold upward diagonal strictly behind Line 2 & character */}
        <svg
          aria-hidden="true"
          focusable="false"
          viewBox="0 0 1300 320"
          preserveAspectRatio="none"
          className="hero__slash"
        >
          <defs>
            <filter
              id="hero-brush-edge"
              x="-8%"
              y="-35%"
              width="116%"
              height="170%"
            >
              <feTurbulence
                type="fractalNoise"
                baseFrequency="0.018 0.085"
                numOctaves="3"
                seed="7"
              />
              <feDisplacementMap in="SourceGraphic" scale="38" />
            </filter>
          </defs>
          <path
            filter="url(#hero-brush-edge)"
            d="M-20 228 L1320 44 L1320 128 L-20 304 Z"
          />
        </svg>

        <h1 id="hero-title" className="hero__name">
          <span className="hero__line text-[var(--ink)]">
            {firstChars.map((ch, idx) => (
              <span key={`f-${idx}`} className="hero__ch">
                {ch}
              </span>
            ))}
          </span>
          <span className="hero__line hero__line--b outline-text">
            {lastChars.map((ch, idx) => (
              <span key={`l-${idx}`} className="hero__ch">
                {ch}
              </span>
            ))}
          </span>
        </h1>

        {/* Preloader Outlined Mask (drains upward via 13-point sine polygon) */}
        <div className="hero__inkmask" aria-hidden="true">
          <div className="hero__name">
            <span className="hero__line outline-text">{hero.firstName}</span>
            <span className="hero__line hero__line--b outline-text">
              {hero.lastName}
            </span>
          </div>
        </div>
      </div>

      {/* Tight 2-Column Foot: Lede + Magnetic CTAs left, Meta Table right */}
      <div className="hero__foot" data-intro="">
        <div>
          <p className="hero__lede">
            {hero.tagline}{" "}
            <em className="accent italic">{hero.taglineHighlight}</em>
          </p>
          <div className="hero__cta">
            <a
              href="#work"
              onClick={handleWorkClick}
              data-magnetic="true"
              className="btn"
            >
              <span>View the work</span>
              <span aria-hidden="true" className="btn__arrow">
                →
              </span>
            </a>
            <button
              type="button"
              onClick={handleStartProject}
              data-magnetic="true"
              className="btn--ghost"
            >
              Start a project
            </button>
          </div>
        </div>

        <dl className="hero__meta">
          <dt>Now</dt>
          <dd>{hero.currentRole}</dd>

          <dt>Stack</dt>
          <dd>{hero.coreStack.join(" · ")}</dd>

          <dt>Status</dt>
          <dd>
            <span aria-hidden="true" className="status-dot" />
            {hero.availabilityStatus}
          </dd>
        </dl>
      </div>
    </section>
  );
}
