"use client";

import React, { useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import {
  portfolioData,
  type FlagshipProject,
  type ShelfProject,
} from "@/data/portfolio";
import { useMotion } from "@/components/core/MotionContext";
import { ProjectDrawer } from "@/components/ui/ProjectDrawer";
import { MarqueeRibbon } from "@/components/ui/MarqueeRibbon";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const SPINE_STYLES: Record<ShelfProject["spineVariant"], string> = {
  paper:
    "bg-[var(--bg-panel)] text-[var(--ink-primary)] border-[var(--ink-primary)]",
  vermilion:
    "bg-[var(--accent-vermilion)] text-[var(--ink-on-accent)] border-[var(--ink-primary)]",
  ink: "bg-[var(--ink-primary)] text-[var(--bg-paper)] border-[var(--ink-primary)]",
  alt: "bg-[var(--paper-alt)] text-[var(--ink-primary)] border-[var(--ink-primary)]",
};

export function Chapter02Work() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [selectedProject, setSelectedProject] =
    useState<FlagshipProject | null>(null);
  const [activeShelfId, setActiveShelfId] = useState<string | null>(null);

  const { motionEnabled } = useMotion();
  const { chapters, flagshipProjects, shelfProjects, hero } = portfolioData;
  const ch02 = chapters[1];

  useGSAP(
    () => {
      if (!motionEnabled) {
        gsap.set(".work-card, .shelf-spine", {
          clearProps: "all",
          opacity: 1,
          y: 0,
        });
        return;
      }

      gsap.fromTo(
        ".work-card",
        { y: 28, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.55,
          stagger: 0.08,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: ".work-grid",
            start: "top 86%",
            once: true,
          },
        }
      );

      gsap.fromTo(
        ".shelf-spine",
        { y: -32, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.48,
          stagger: 0.04,
          ease: "back.out(1.4)",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: ".shelf-rail",
            start: "top 88%",
            once: true,
          },
        }
      );
    },
    { scope: sectionRef, dependencies: [motionEnabled], revertOnUpdate: true }
  );

  const handleSpineClick = (spine: ShelfProject) => {
    const flagshipMatch = flagshipProjects.find(
      (p) => spine.href && `/work/${p.slug}` === spine.href
    );
    if (flagshipMatch) {
      setSelectedProject(flagshipMatch);
      return;
    }
    const targetUrl = spine.liveUrl ?? spine.githubUrl;
    if (targetUrl) {
      window.open(targetUrl, "_blank", "noopener,noreferrer");
    }
  };

  return (
    <section
      id="work"
      ref={sectionRef}
      aria-labelledby="work-heading"
      className="relative overflow-x-clip border-b border-[var(--ink-primary)] bg-[var(--paper-alt)]/45"
    >
      <div className="mx-auto max-w-7xl px-5 pt-20 pb-16 sm:px-8 sm:pt-28 sm:pb-24 lg:px-12">
        {/* Chapter Header */}
        <header className="relative mb-12 sm:mb-16">
          <span
            aria-hidden="true"
            className="font-display-manga outline-text pointer-events-none absolute -top-8 right-0 -z-10 text-[7.5rem] leading-none opacity-15 select-none sm:text-[13rem] lg:text-[17rem]"
          >
            02
          </span>

          <p className="font-label-mono flex flex-wrap items-baseline gap-2.5 text-[var(--ink-secondary)]">
            <span
              lang="ja"
              aria-hidden="true"
              className="font-kanji-stamp text-base text-[var(--accent-vermilion)]"
            >
              {ch02.kanji}
            </span>
            <span aria-hidden="true">//</span>
            <span>
              Chapter {ch02.no} — {ch02.title}
            </span>
          </p>

          <h2
            id="work-heading"
            className="font-display-manga mt-3 text-5xl leading-[0.9] sm:text-7xl lg:text-8xl"
          >
            Selected{" "}
            <span className="text-[var(--accent-vermilion)]">work</span>
          </h2>

          <p className="mt-4 max-w-xl font-sans text-base leading-relaxed text-[var(--ink-secondary)]">
            Six production systems and AI pipelines built for real problems and
            real deadlines. Open any manga panel for the full architectural
            chapter, or jump straight to live builds and code.
          </p>
        </header>

        {/* 6-Card Manga Panel Grid */}
        <div className="work-grid grid grid-cols-1 gap-5 md:grid-cols-2">
          {flagshipProjects.map((project) => (
            <article
              key={project.id}
              className="work-card group flex flex-col justify-between border border-[var(--ink-primary)] bg-[var(--bg-panel)] transition-colors duration-200 hover:border-[var(--ink-primary)]"
            >
              {/* Monochrome Preview Frame */}
              <div className="relative aspect-[16/9] overflow-hidden border-b border-[var(--ink-primary)] bg-[var(--ink-primary)]">
                <img
                  src={project.coverImage}
                  alt={`${project.title} preview`}
                  loading="lazy"
                  className="h-full w-full object-cover grayscale contrast-125 transition-all duration-500 group-hover:scale-[1.03] group-hover:grayscale-0 group-hover:contrast-105"
                />
                <div
                  aria-hidden="true"
                  className="halftone-screen absolute inset-0 text-[var(--ink-primary)] transition-opacity duration-300 group-hover:opacity-0"
                />
                <span className="font-display-manga absolute bottom-0 left-0 bg-[var(--ink-primary)] px-3 py-1.5 text-xl leading-none text-[var(--bg-paper)] sm:text-2xl">
                  <span className="sr-only">Project </span>
                  {project.number}
                </span>
              </div>

              {/* Card Content */}
              <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--ink-secondary)]">
                      Project {project.number} · {project.role}
                    </span>
                    <span className="bg-[var(--accent-vermilion)] px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-[var(--ink-on-accent)]">
                      {project.awardBadge}
                    </span>
                  </div>

                  <h3 className="mt-3 font-sans text-2xl font-bold tracking-tight text-[var(--ink-primary)] sm:text-3xl">
                    {project.title}
                  </h3>

                  <p className="mt-2 font-sans text-sm leading-relaxed text-[var(--ink-secondary)]">
                    {project.hook}
                  </p>
                </div>

                {/* Card Footer: Stack + Direct Links + Read Trigger */}
                <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-ink)] pt-4">
                  <p className="font-mono text-[11px] text-[var(--ink-secondary)]">
                    {project.stack.join(" · ")}
                  </p>

                  <div className="flex items-center gap-3">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Open live demo for ${project.title}`}
                        className="inline-flex items-center gap-1 font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-[var(--ink-secondary)] underline decoration-[var(--border-ink)] underline-offset-4 transition-colors hover:text-[var(--accent-vermilion)] hover:decoration-[var(--accent-vermilion)]"
                      >
                        <span>Live</span>
                        <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                      </a>
                    )}
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`View GitHub repository for ${project.title}`}
                      className="inline-flex items-center gap-1 font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-[var(--ink-secondary)] underline decoration-[var(--border-ink)] underline-offset-4 transition-colors hover:text-[var(--ink-primary)] hover:decoration-[var(--ink-primary)]"
                    >
                      <span>Code</span>
                      <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                    </a>

                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="inline-flex cursor-pointer items-center gap-1.5 border border-[var(--ink-primary)] bg-[var(--bg-paper)] px-3 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--ink-primary)] transition-colors hover:bg-[var(--ink-primary)] hover:text-[var(--bg-paper)]"
                    >
                      <span>Read</span>
                      <ArrowRight className="h-3 w-3" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* "Also on the shelf" Interactive Bookshelf */}
        <div className="mt-20 sm:mt-24">
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <div>
              <h3 className="font-label-mono text-[var(--ink-secondary)]">
                Also on the shelf
              </h3>
              <p className="font-serif-quote mt-2 text-3xl sm:text-4xl">
                Every build as a volume.{" "}
                <em className="text-[var(--accent-vermilion)]">Pull one out.</em>
              </p>
            </div>

            {/* Horizontal Shelf of Vertical Book Spines (01–06 + A1–A4) */}
            <div className="min-w-0 max-w-full overflow-x-auto pb-2">
              <div className="shelf-rail flex w-max items-end gap-1 border-b-2 border-[var(--ink-primary)] px-2 pt-5">
                {shelfProjects.map((spine, idx) => {
                  const isActive = activeShelfId === spine.id;
                  const heightPx = Math.round(188 * spine.heightScale);
                  const widthPx = Math.round(38 * spine.thicknessScale);
                  const isLastLeaning = idx === shelfProjects.length - 1;

                  return (
                    <button
                      key={spine.id}
                      type="button"
                      onMouseEnter={() => setActiveShelfId(spine.id)}
                      onMouseLeave={() => setActiveShelfId(null)}
                      onFocus={() => setActiveShelfId(spine.id)}
                      onBlur={() => setActiveShelfId(null)}
                      onClick={() => handleSpineClick(spine)}
                      aria-label={`${spine.number} ${spine.title} — ${spine.badge}`}
                      style={{
                        height: `${heightPx}px`,
                        width: `${widthPx}px`,
                      }}
                      className={cn(
                        "shelf-spine relative flex cursor-pointer flex-col items-center justify-between border px-1 py-2.5 transition-all duration-200 focus-visible:outline-offset-2",
                        SPINE_STYLES[spine.spineVariant],
                        isLastLeaning && "ml-3 origin-bottom-right -rotate-6",
                        isActive &&
                          "-translate-y-3 -rotate-2 shadow-[4px_6px_0px_rgba(17,17,17,0.85)]"
                      )}
                    >
                      <span
                        style={{ writingMode: "vertical-rl" }}
                        className="font-display-manga max-h-[78%] rotate-180 overflow-hidden whitespace-nowrap text-base tracking-wide"
                      >
                        {spine.title}
                      </span>
                      <span className="font-mono text-[10px] font-bold tracking-wider">
                        {spine.number}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Interactive Shelf Index Table */}
          <ul className="mt-6 border-t border-[var(--ink-primary)]">
            {shelfProjects.map((item) => {
              const isHighlighted = activeShelfId === item.id;
              const flagshipMatch = flagshipProjects.find(
                (p) => item.href && `/work/${p.slug}` === item.href
              );
              const externalUrl = item.liveUrl ?? item.githubUrl;

              return (
                <li
                  key={item.id}
                  onMouseEnter={() => setActiveShelfId(item.id)}
                  onMouseLeave={() => setActiveShelfId(null)}
                  className={cn(
                    "border-b border-[var(--border-ink)] transition-colors duration-150",
                    isHighlighted
                      ? "bg-[var(--ink-primary)] text-[var(--bg-paper)]"
                      : "bg-transparent text-[var(--ink-primary)]"
                  )}
                >
                  <div className="grid grid-cols-1 items-center gap-2 px-3 py-3.5 sm:grid-cols-[3.5rem_1.2fr_1.8fr_auto_auto] sm:gap-4 sm:px-4">
                    <span
                      className={cn(
                        "font-mono text-xs font-semibold",
                        isHighlighted
                          ? "text-[var(--accent-vermilion)]"
                          : "text-[var(--ink-secondary)]"
                      )}
                    >
                      {item.number}
                    </span>

                    {flagshipMatch ? (
                      <button
                        type="button"
                        onClick={() => setSelectedProject(flagshipMatch)}
                        className="cursor-pointer text-left font-sans text-base font-bold tracking-tight hover:underline sm:text-lg"
                      >
                        {item.title}
                      </button>
                    ) : (
                      <span className="font-sans text-base font-bold tracking-tight sm:text-lg">
                        {item.title}
                      </span>
                    )}

                    <p
                      className={cn(
                        "font-sans text-xs sm:text-sm",
                        isHighlighted
                          ? "text-[var(--bg-paper)]/80"
                          : "text-[var(--ink-secondary)]"
                      )}
                    >
                      {item.blurb}
                    </p>

                    <span
                      className={cn(
                        "justify-self-start border px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] sm:justify-self-end",
                        isHighlighted
                          ? "border-[var(--bg-paper)]/40 text-[var(--bg-paper)]"
                          : "border-[var(--border-ink)] text-[var(--ink-secondary)]"
                      )}
                    >
                      {item.badge}
                    </span>

                    {externalUrl ? (
                      <a
                        href={externalUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Open ${item.title}`}
                        className="inline-flex items-center gap-1 justify-self-start font-mono text-xs font-semibold uppercase tracking-[0.12em] sm:justify-self-end"
                      >
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </a>
                    ) : (
                      <button
                        type="button"
                        onClick={() =>
                          flagshipMatch && setSelectedProject(flagshipMatch)
                        }
                        aria-label={`Open ${item.title} case study`}
                        className="inline-flex cursor-pointer items-center justify-self-start font-mono text-xs sm:justify-self-end"
                      >
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </button>
                    )}
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>

      {/* Dual Opposing Marquee Dividers */}
      <MarqueeRibbon
        items={hero.marqueeTaglines}
        direction="left"
        variant="paper"
      />
      <MarqueeRibbon
        items={hero.marqueeStack}
        direction="right"
        variant="ink"
        className="-mt-[1px]"
      />

      {/* Slide-Over Project Case Study Drawer */}
      <ProjectDrawer
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onSelectProject={(project) => setSelectedProject(project)}
        allProjects={flagshipProjects}
      />
    </section>
  );
}
