"use client";

import React, { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { useMotion } from "@/components/core/MotionContext";
import { useLenis } from "@/components/core/LenisProvider";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export interface Chapter05ExperienceProps {
  onStartProject?: () => void;
}

export function Chapter05Experience({
  onStartProject,
}: Chapter05ExperienceProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const { motionEnabled } = useMotion();
  const { scrollTo } = useLenis();
  const { chapters, experience } = portfolioData;
  const ch05 = chapters[4];

  useGSAP(
    () => {
      if (!motionEnabled) {
        gsap.set(".xp-entry", { clearProps: "all", opacity: 1, y: 0 });
        return;
      }

      gsap.fromTo(
        ".xp-entry",
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.5,
          stagger: 0.083,
          ease: "power4.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: ".xp-list",
            start: "top 86%",
            once: true,
          },
        }
      );
    },
    { scope: sectionRef, dependencies: [motionEnabled], revertOnUpdate: true }
  );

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
      id="experience"
      ref={sectionRef}
      aria-labelledby="experience-heading"
      className="relative overflow-x-clip border-b border-[var(--ink-primary)] bg-[var(--paper-alt)]/45"
    >
      <div className="mx-auto max-w-7xl px-5 pt-20 pb-16 sm:px-8 sm:pt-28 sm:pb-24 lg:px-12">
        {/* Chapter Header */}
        <header className="relative isolate mb-12 sm:mb-16">
          <span
            aria-hidden="true"
            className="font-display-manga outline-text pointer-events-none absolute -top-8 right-0 -z-10 text-[7.5rem] leading-none opacity-15 select-none sm:text-[13rem] lg:text-[17rem]"
          >
            05
          </span>

          <p className="font-label-mono flex flex-wrap items-baseline gap-2.5 text-[var(--ink-secondary)]">
            <span
              lang="ja"
              aria-hidden="true"
              className="font-kanji-stamp text-base text-[var(--accent-vermilion)]"
            >
              {ch05.kanji}
            </span>
            <span aria-hidden="true">//</span>
            <span>
              Chapter {ch05.no} — {ch05.title}
            </span>
          </p>

          <h2
            id="experience-heading"
            className="font-display-manga mt-3 text-5xl leading-[0.9] sm:text-7xl lg:text-8xl"
          >
            On the{" "}
            <span className="text-[var(--accent-vermilion)]">job</span>
          </h2>
        </header>

        {/* Chronological Timeline Entries */}
        <ol className="xp-list border-t border-[var(--ink-primary)]">
          {/* 01 // Active Internship + Shipped Deliverables */}
          <li className="xp-entry grid gap-6 border-b border-[var(--ink-primary)] py-10 sm:py-12 lg:grid-cols-12 lg:gap-10">
            <div className="flex flex-col justify-between gap-4 lg:col-span-3">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[var(--ink-secondary)]">
                  {experience.internship.period}
                </span>
                <span className="inline-flex items-center gap-1.5 bg-[var(--accent-live)] px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-white">
                  <span
                    aria-hidden="true"
                    className={cn(
                      "h-1.5 w-1.5 rounded-full bg-white",
                      motionEnabled && "animate-pulse"
                    )}
                  />
                  {experience.internship.statusBadge}
                </span>
              </div>

              <span
                aria-hidden="true"
                className="font-display outline-text hidden text-[clamp(4.5rem,8vw,7rem)] leading-none tracking-tight opacity-50 select-none lg:block"
              >
                {experience.internship.number}
              </span>
            </div>

            <div className="lg:col-span-9">
              <h3 className="font-display text-4xl leading-[0.94] tracking-tight uppercase sm:text-5xl lg:text-[3.5rem]">
                {experience.internship.role}
              </h3>
              <p className="mt-2.5 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[var(--ink-secondary)]">
                {experience.internship.organization} ·{" "}
                {experience.internship.location}
              </p>

              {/* 3-Column Nested Shipped Deliverables */}
              <ul className="mt-7 grid grid-cols-1 gap-4 md:grid-cols-3">
                {experience.internship.deliverables.map((ship) => (
                  <li
                    key={ship.number}
                    className="flex flex-col justify-between border border-[var(--ink-primary)] bg-[var(--bg-panel)] p-5"
                  >
                    <div>
                      <span className="block font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[var(--accent-vermilion)]">
                        {ship.number}
                      </span>
                      <h4 className="font-display mt-2.5 text-3xl leading-[0.95] tracking-tight uppercase text-[var(--ink-primary)] sm:text-[2.1rem]">
                        {ship.label}
                      </h4>
                    </div>
                    <p className="mt-3 font-sans text-xs leading-relaxed text-[var(--ink-secondary)] sm:text-sm">
                      {ship.detail}
                    </p>
                  </li>
                ))}
              </ul>

              {/* Prior Production Internships — Breathable Aligned Sub-Grid */}
              <div className="mt-7 grid grid-cols-1 gap-4 border-t border-[var(--border-ink)] pt-6 md:grid-cols-2">
                {experience.internship.previousExperiences.map((prev) => (
                  <div
                    key={prev.organization}
                    className="flex flex-col justify-between border border-[var(--border-ink)] bg-[var(--bg-paper)] p-5"
                  >
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-[var(--ink-secondary)]">
                        <span>{prev.organization}</span>
                        <span>{prev.period}</span>
                      </div>
                      <p className="mt-2 font-sans text-base font-bold text-[var(--ink-primary)]">
                        {prev.role}
                      </p>
                      <p className="mt-1.5 font-sans text-xs leading-relaxed text-[var(--ink-secondary)] sm:text-sm">
                        {prev.summary}
                      </p>
                    </div>
                    {prev.liveUrl && (
                      <a
                        href={prev.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-4 inline-flex items-center gap-1 self-start font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--accent-vermilion)] underline underline-offset-4 transition-colors hover:text-[var(--ink-primary)]"
                      >
                        <span>Inspect live build</span>
                        <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </li>

          {/* 02 // Independent / Freelance Capabilities */}
          <li className="xp-entry grid gap-6 border-b border-[var(--ink-primary)] py-10 sm:py-12 lg:grid-cols-12 lg:gap-10">
            <div className="flex flex-col justify-between gap-4 lg:col-span-3">
              <span className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[var(--ink-secondary)]">
                {experience.freelance.period}
              </span>
              <span
                aria-hidden="true"
                className="font-display outline-text hidden text-[clamp(4.5rem,8vw,7rem)] leading-none tracking-tight opacity-50 select-none lg:block"
              >
                {experience.freelance.number}
              </span>
            </div>

            <div className="lg:col-span-9">
              <h3 className="font-display text-4xl leading-[0.94] tracking-tight uppercase sm:text-5xl lg:text-[3.5rem]">
                {experience.freelance.role}
              </h3>
              <p className="mt-2.5 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[var(--ink-secondary)]">
                {experience.freelance.organization}
              </p>

              <p className="mt-4 max-w-2xl font-sans text-base leading-relaxed text-[var(--ink-primary)]">
                {experience.freelance.summary}
              </p>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
                <ul className="flex flex-wrap gap-2">
                  {experience.freelance.capabilities.map((cap) => (
                    <li
                      key={cap}
                      className="border border-[var(--ink-primary)] bg-[var(--bg-panel)] px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-[var(--ink-primary)]"
                    >
                      {cap}
                    </li>
                  ))}
                </ul>

                <button
                  type="button"
                  onClick={handleStartProject}
                  className="group inline-flex cursor-pointer items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[var(--ink-primary)] underline decoration-[var(--accent-vermilion)] decoration-2 underline-offset-4 transition-colors hover:text-[var(--accent-vermilion)]"
                >
                  <span>Start a project</span>
                  <ArrowRight
                    className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </button>
              </div>
            </div>
          </li>

          {/* 03 // Academic Background */}
          <li className="xp-entry grid gap-6 border-b border-[var(--ink-primary)] py-10 sm:py-12 lg:grid-cols-12 lg:gap-10">
            <div className="flex flex-col justify-between gap-4 lg:col-span-3">
              <span className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[var(--ink-secondary)]">
                {experience.education.period}
              </span>
              <span
                aria-hidden="true"
                className="font-display outline-text hidden text-[clamp(4.5rem,8vw,7rem)] leading-none tracking-tight opacity-50 select-none lg:block"
              >
                {experience.education.number}
              </span>
            </div>

            <div className="lg:col-span-9">
              <div className="flex flex-wrap items-center gap-3">
                <h3 className="font-display text-4xl leading-[0.94] tracking-tight uppercase sm:text-5xl lg:text-[3.5rem]">
                  {experience.education.degree}
                </h3>
                <span className="border border-[var(--ink-primary)] bg-[var(--bg-panel)] px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.12em]">
                  {experience.education.badge}
                </span>
              </div>

              <p className="mt-2.5 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[var(--ink-secondary)]">
                {experience.education.institution} ·{" "}
                {experience.education.location}
              </p>

              <p className="mt-3 max-w-2xl font-sans text-sm leading-relaxed text-[var(--ink-secondary)]">
                {experience.education.focus}
              </p>

              <div className="mt-6 border-t border-[var(--border-ink)] pt-4">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <p className="font-sans text-base font-bold text-[var(--ink-primary)]">
                    {experience.education.priorDegree.degree} —{" "}
                    {experience.education.priorDegree.institution}
                  </p>
                  <span className="font-mono text-xs text-[var(--ink-secondary)]">
                    {experience.education.priorDegree.period}
                  </span>
                </div>
                <p className="mt-1 font-sans text-xs leading-relaxed text-[var(--ink-secondary)]">
                  {experience.education.priorDegree.focus}
                </p>
              </div>
            </div>
          </li>
        </ol>
      </div>
    </section>
  );
}
