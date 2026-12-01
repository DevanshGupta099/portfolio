"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ArrowLeft, ArrowRight, ArrowUpRight, X } from "lucide-react";
import type { FlagshipProject } from "@/data/portfolio";
import { useMotion } from "@/components/core/MotionContext";
import { useLenis } from "@/components/core/LenisProvider";

export interface ProjectDrawerProps {
  project: FlagshipProject | null;
  onClose: () => void;
  onSelectProject?: (project: FlagshipProject) => void;
  allProjects?: FlagshipProject[];
}

export function ProjectDrawer({
  project,
  onClose,
  onSelectProject,
  allProjects = [],
}: ProjectDrawerProps) {
  const panelRef = useRef<HTMLDivElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const { motionEnabled } = useMotion();
  const { stop, start } = useLenis();

  useEffect(() => {
    if (!project) return;

    stop();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const panel = panelRef.current;
    if (panel) {
      panel.scrollTop = 0;
      if (motionEnabled) {
        gsap.fromTo(
          panel,
          { xPercent: 100 },
          {
            xPercent: 0,
            duration: 0.42,
            ease: "power4.out",
            clearProps: "transform",
          }
        );
      } else {
        gsap.set(panel, { xPercent: 0, clearProps: "transform" });
      }
    }

    const focusTimer = window.setTimeout(() => {
      closeBtnRef.current?.focus();
    }, 30);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = prevOverflow;
      start();
    };
  }, [project, motionEnabled, onClose, stop, start]);

  if (!project) return null;

  const currentIdx = allProjects.findIndex((p) => p.id === project.id);
  const prevProject =
    currentIdx > 0 ? allProjects[currentIdx - 1] : undefined;
  const nextProject =
    currentIdx >= 0 && currentIdx < allProjects.length - 1
      ? allProjects[currentIdx + 1]
      : undefined;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-drawer-title"
      className="fixed inset-0 z-[60] flex justify-end"
    >
      {/* Backdrop */}
      <div
        aria-hidden="true"
        onClick={onClose}
        className="fixed inset-0 bg-[#111111]/65 backdrop-blur-[2px]"
      />

      {/* Slide-over Manga Chapter Drawer */}
      <div
        ref={panelRef}
        data-lenis-prevent="true"
        className="relative z-10 flex h-full w-full max-w-2xl flex-col overflow-y-auto border-l border-[var(--ink-primary)] bg-[var(--bg-panel)] text-[var(--ink-primary)] shadow-2xl"
      >
        {/* Sticky Drawer Header */}
        <div className="sticky top-0 z-20 flex items-center justify-between gap-4 border-b border-[var(--ink-primary)] bg-[var(--bg-panel)]/95 px-5 py-4 backdrop-blur-sm sm:px-8">
          <div className="flex items-center gap-3">
            <span
              lang="ja"
              className="font-kanji-stamp text-base text-[var(--accent-vermilion)]"
            >
              第二章
            </span>
            <span className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[var(--ink-secondary)]">
              Chapter 02.{project.number}
            </span>
          </div>

          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            className="inline-flex cursor-pointer items-center gap-2 border border-[var(--ink-primary)] bg-[var(--bg-paper)] px-3 py-1.5 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[var(--ink-primary)] transition-colors hover:bg-[var(--ink-primary)] hover:text-[var(--bg-paper)]"
          >
            <span>Close</span>
            <X className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>

        {/* Drawer Body */}
        <div className="flex-1 space-y-8 px-5 py-6 sm:px-8 sm:py-8">
          {/* Title + Badges */}
          <header className="space-y-4 border-b border-[var(--border-ink)] pb-6">
            <div className="flex flex-wrap items-center gap-2">
              <span className="border border-[var(--ink-primary)] px-2.5 py-0.5 font-mono text-[11px] font-semibold uppercase tracking-[0.12em]">
                {project.role}
              </span>
              <span className="bg-[var(--accent-vermilion)] px-2.5 py-0.5 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--ink-on-accent)]">
                {project.awardBadge}
              </span>
            </div>

            <h3
              id="project-drawer-title"
              className="font-display-manga text-4xl leading-[0.94] sm:text-6xl"
            >
              {project.title}
            </h3>

            <p className="font-serif-quote text-xl leading-snug text-[var(--ink-primary)] sm:text-2xl">
              {project.hook}
            </p>
          </header>

          {/* Visual Plate */}
          <div className="relative aspect-[16/9] w-full overflow-hidden border border-[var(--ink-primary)] bg-[var(--ink-primary)]">
            <img
              src={project.coverImage}
              alt={`${project.title} preview`}
              className="h-full w-full object-cover grayscale contrast-125"
            />
            <span className="absolute bottom-0 left-0 bg-[var(--ink-primary)] px-3 py-1 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[var(--bg-paper)]">
              Vol. 01 · Project {project.number}
            </span>
          </div>

          {/* Problem & Solution */}
          <section className="grid gap-5 border-b border-[var(--border-ink)] pb-6 sm:grid-cols-2">
            <div>
              <h4 className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--accent-vermilion)]">
                01 // The Problem
              </h4>
              <p className="mt-2 font-sans text-sm leading-relaxed text-[var(--ink-secondary)]">
                {project.caseStudy.problem}
              </p>
            </div>
            <div>
              <h4 className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--ink-primary)]">
                02 // The Architecture
              </h4>
              <p className="mt-2 font-sans text-sm leading-relaxed text-[var(--ink-secondary)]">
                {project.caseStudy.answer}
              </p>
            </div>
          </section>

          {/* System Flow */}
          <section className="space-y-3">
            <h4 className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--ink-secondary)]">
              03 // System Flow
            </h4>
            <ol className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {project.caseStudy.flowSteps.map((step) => (
                <li
                  key={step.step}
                  className="border border-[var(--border-ink)] bg-[var(--bg-paper)] p-3.5"
                >
                  <span className="inline-block bg-[var(--ink-primary)] px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-[var(--bg-paper)]">
                    {step.step}
                  </span>
                  <p className="font-display-manga mt-2 text-xl leading-none">
                    {step.label}
                  </p>
                  <p className="mt-1 font-sans text-xs text-[var(--ink-secondary)]">
                    {step.detail}
                  </p>
                </li>
              ))}
            </ol>
          </section>

          {/* Architecture Breakdown & Highlights */}
          <section className="space-y-4 border-t border-[var(--border-ink)] pt-6">
            <h4 className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--ink-secondary)]">
              04 // Implementation &amp; Highlights
            </h4>
            <ul className="space-y-2.5">
              {[...project.caseStudy.architecture, ...project.caseStudy.highlights].map(
                (point, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-3 font-sans text-sm leading-relaxed text-[var(--ink-primary)]"
                  >
                    <span className="mt-2 h-[2px] w-3 shrink-0 bg-[var(--accent-vermilion)]" />
                    <span>{point}</span>
                  </li>
                )
              )}
            </ul>
          </section>

          {/* Outcome Callout */}
          <div className="border border-[var(--ink-primary)] bg-[var(--bg-paper)] p-4">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--accent-vermilion)]">
              Outcome
            </p>
            <p className="font-serif-quote mt-1 text-xl text-[var(--ink-primary)]">
              {project.caseStudy.outcome}
            </p>
          </div>

          {/* Tech Stack Pills */}
          <section>
            <h4 className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--ink-secondary)]">
              Tech Stack
            </h4>
            <ul className="mt-2.5 flex flex-wrap gap-2">
              {project.stack.map((tech) => (
                <li
                  key={tech}
                  className="border border-[var(--ink-primary)] bg-[var(--bg-paper)] px-2.5 py-1 font-mono text-xs font-medium text-[var(--ink-primary)]"
                >
                  {tech}
                </li>
              ))}
            </ul>
          </section>

          {/* Action Links */}
          <div className="flex flex-wrap items-center gap-3 border-t border-[var(--border-ink)] pt-6">
            <Link
              href={`/work/${project.slug}`}
              onClick={onClose}
              data-cursor="OPEN"
              className="inline-flex items-center gap-2 bg-[var(--accent-vermilion)] px-5 py-3 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[var(--ink-on-accent)] transition-colors hover:bg-[var(--ink-primary)] hover:text-[var(--bg-paper)]"
            >
              <span>Full chapter page</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="VISIT"
                className="inline-flex items-center gap-2 bg-[var(--ink-primary)] px-5 py-3 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[var(--bg-paper)] transition-colors hover:bg-[var(--accent-vermilion)] hover:text-[var(--ink-on-accent)]"
              >
                <span>Live Demo</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            )}
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="VISIT"
              className="inline-flex items-center gap-2 border border-[var(--ink-primary)] bg-[var(--bg-paper)] px-5 py-3 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[var(--ink-primary)] transition-colors hover:bg-[var(--ink-primary)] hover:text-[var(--bg-paper)]"
            >
              <span>GitHub Source</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Drawer Footer Prev / Next Chapter Switcher */}
        {onSelectProject && (prevProject || nextProject) && (
          <div className="flex items-center justify-between gap-4 border-t border-[var(--ink-primary)] bg-[var(--bg-paper)] px-5 py-4 sm:px-8">
            {prevProject ? (
              <button
                type="button"
                onClick={() => onSelectProject(prevProject)}
                className="inline-flex cursor-pointer items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[var(--ink-secondary)] transition-colors hover:text-[var(--ink-primary)]"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                <span>
                  {prevProject.number} {prevProject.title}
                </span>
              </button>
            ) : (
              <span />
            )}

            {nextProject ? (
              <button
                type="button"
                onClick={() => onSelectProject(nextProject)}
                className="inline-flex cursor-pointer items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[var(--ink-primary)] transition-colors hover:text-[var(--accent-vermilion)]"
              >
                <span>
                  {nextProject.number} {nextProject.title}
                </span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            ) : (
              <span />
            )}
          </div>
        )}
      </div>
    </div>
  );
}
