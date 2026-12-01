"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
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

const COVER_STYLES: Record<ShelfProject["spineVariant"], string> = {
  paper:
    "bg-[var(--bg-paper)] text-[var(--ink-primary)] border-[var(--ink-primary)]",
  vermilion:
    "bg-[var(--accent-vermilion)] text-[var(--ink-on-accent)] border-[var(--ink-primary)]",
  ink: "bg-[#181817] text-[#F4F1EA] border-[var(--ink-primary)]",
  alt: "bg-[var(--bg-panel)] text-[var(--ink-primary)] border-[var(--ink-primary)]",
};

const PANEL_LAYOUTS = [
  {
    colSpan: "min-[900px]:col-span-7 min-[900px]:-mr-[1vw]",
    slashClass: "manga-slash-a-left",
    side: "left" as const,
    badgeOffset: "",
  },
  {
    colSpan: "min-[900px]:col-span-5 min-[900px]:-ml-[1vw]",
    slashClass: "manga-slash-a-right",
    side: "right" as const,
    badgeOffset: "min-[900px]:left-[1.75vw]",
  },
  {
    colSpan: "min-[900px]:col-span-5 min-[900px]:-mr-[1vw]",
    slashClass: "manga-slash-b-left",
    side: "left" as const,
    badgeOffset: "",
  },
  {
    colSpan: "min-[900px]:col-span-7 min-[900px]:-ml-[1vw]",
    slashClass: "manga-slash-b-right",
    side: "right" as const,
    badgeOffset: "min-[900px]:left-[2.2vw]",
  },
  {
    colSpan: "min-[900px]:col-span-7 min-[900px]:-mr-[1vw]",
    slashClass: "manga-slash-a-left",
    side: "left" as const,
    badgeOffset: "",
  },
  {
    colSpan: "min-[900px]:col-span-5 min-[900px]:-ml-[1vw]",
    slashClass: "manga-slash-a-right",
    side: "right" as const,
    badgeOffset: "min-[900px]:left-[1.75vw]",
    isFullSpread: false,
  },
  {
    colSpan: "min-[900px]:col-span-12",
    slashClass: "",
    side: "left" as const,
    badgeOffset: "",
    isFullSpread: true,
  },
];

export function Chapter02Work() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [selectedProject, setSelectedProject] =
    useState<FlagshipProject | null>(null);
  const [activeShelfId, setActiveShelfId] = useState<string | null>(null);

  const { motionEnabled } = useMotion();
  const { chapters, flagshipProjects, shelfProjects, hero } = portfolioData;
  const ch02 = chapters[1];
  const activeShelfIndex = activeShelfId
    ? shelfProjects.findIndex((s) => s.id === activeShelfId)
    : -1;

  useGSAP(
    () => {
      if (!motionEnabled) {
        gsap.set(".work-card, .shelf-spine", {
          clearProps: "all",
        });
        return;
      }

      gsap.fromTo(
        ".work-card",
        { y: 28, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.5,
          stagger: 0.083,
          ease: "power4.out",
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
          duration: 0.5,
          stagger: 0.042,
          ease: "power4.out",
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
        <header className="relative isolate mb-12 sm:mb-16">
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
            Seven production systems and AI pipelines built for real problems
            and real deadlines. Open any manga panel for a quick chapter brief,
            or launch its full dedicated case-study page.
          </p>
        </header>

        {/* Asymmetric Diagonal Slashed Manga Spread (12-col >= 900px, stacked below) */}
        <div className="work-grid grid grid-cols-1 gap-5 min-[900px]:grid-cols-12 min-[900px]:gap-x-0 min-[900px]:gap-y-7">
          {flagshipProjects.map((project, index) => {
            const layout = PANEL_LAYOUTS[index] ?? PANEL_LAYOUTS[PANEL_LAYOUTS.length - 1];
            const isFullSpread = Boolean(
              "isFullSpread" in layout && layout.isFullSpread
            );

            return (
              <article
                key={project.id}
                data-cursor="OPEN"
                className={cn(
                  "work-card group relative flex min-w-0 bg-[var(--ink-primary)] p-[1.5px] transition-colors duration-200",
                  layout.colSpan,
                  layout.slashClass
                )}
              >
                <div
                  className={cn(
                    "flex min-w-0 flex-1 flex-col justify-between bg-[var(--bg-panel)]",
                    layout.slashClass
                  )}
                >
                  {/* Monochrome Preview Frame */}
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    aria-label={`Open ${project.title} case study`}
                    className={cn(
                      "relative block w-full cursor-pointer overflow-hidden border-b border-[var(--ink-primary)] bg-[var(--ink-primary)] text-left",
                      isFullSpread
                        ? "aspect-[16/9] min-[900px]:aspect-[21/9]"
                        : "aspect-[16/9]"
                    )}
                  >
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
                    <span
                      className={cn(
                        "font-display-manga absolute bottom-0 left-0 bg-[var(--ink-primary)] px-3 py-1.5 text-xl leading-none text-[var(--bg-paper)] sm:text-2xl",
                        layout.badgeOffset
                      )}
                    >
                      <span className="sr-only">Project </span>
                      {project.number}
                    </span>
                  </button>

                  {/* Card Content */}
                  <div
                    className={cn(
                      "flex flex-1 flex-col justify-between p-5 sm:p-6",
                      !isFullSpread &&
                        (layout.side === "left"
                          ? "min-[900px]:pr-[calc(2.5rem+3vw)]"
                          : "min-[900px]:pl-[calc(2.5rem+3vw)]")
                    )}
                  >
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

                      <div className="flex flex-wrap items-center gap-3">
                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            data-cursor="VISIT"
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
                          data-cursor="VISIT"
                          aria-label={`View GitHub repository for ${project.title}`}
                          className="inline-flex items-center gap-1 font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-[var(--ink-secondary)] underline decoration-[var(--border-ink)] underline-offset-4 transition-colors hover:text-[var(--ink-primary)] hover:decoration-[var(--ink-primary)]"
                        >
                          <span>Code</span>
                          <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                        </a>

                        <Link
                          href={`/work/${project.slug}`}
                          data-cursor="OPEN"
                          aria-label={`Full chapter page for ${project.title}`}
                          className="inline-flex items-center gap-1 font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-[var(--ink-primary)] underline decoration-[var(--accent-vermilion)] decoration-2 underline-offset-4 transition-colors hover:text-[var(--accent-vermilion)]"
                        >
                          <span>Full chapter page</span>
                          <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                        </Link>

                        <button
                          type="button"
                          onClick={() => setSelectedProject(project)}
                          data-cursor="READ"
                          className="inline-flex cursor-pointer items-center gap-1.5 border border-[var(--ink-primary)] bg-[var(--bg-paper)] px-3 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--ink-primary)] transition-colors hover:bg-[var(--ink-primary)] hover:text-[var(--bg-paper)]"
                        >
                          <span>Read</span>
                          <ArrowRight className="h-3 w-3" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* "Also on the shelf" Full-Width Interactive 3D CSS Bookshelf */}
        <div className="mt-20 sm:mt-24">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h3 className="font-label-mono text-[var(--ink-secondary)]">
                Also on the shelf
              </h3>
              <p className="font-serif-quote mt-2 text-3xl sm:text-4xl">
                Every build as a volume.{" "}
                <em className="text-[var(--accent-vermilion)]">Pull one out.</em>
              </p>
            </div>
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--ink-secondary)]">
              10 Volumes · 01–07 + Side Builds A1–A3
            </p>
          </div>

          {/* Full-Width 3D Shelf Stage */}
          <div className="mt-4 min-w-0 max-w-full overflow-x-auto overscroll-x-contain pt-12 pb-10">
            <div className="shelf-rail shelf-stage-3d mx-auto flex w-max min-w-full items-end justify-start gap-3 border-b-[3px] border-[var(--ink-primary)] px-10 sm:gap-4 sm:px-14 lg:justify-center">
              {shelfProjects.map((spine, idx) => {
                const isActive = activeShelfId === spine.id;
                const heightPx = Math.round(236 * spine.heightScale);
                const widthPx = Math.round(54 * spine.thicknessScale);
                const depthPx = 136;
                const isLastLeaning = idx === shelfProjects.length - 1;
                const isVermilion = spine.spineVariant === "vermilion";
                const neighborShiftX =
                  activeShelfIndex === -1 || isActive
                    ? undefined
                    : idx < activeShelfIndex
                      ? "-14px"
                      : "44px";

                const bookStyle = {
                  height: `${heightPx}px`,
                  width: `${widthPx}px`,
                  ...(neighborShiftX
                    ? { "--book-shift-x": neighborShiftX }
                    : {}),
                  ...(isLastLeaning && !isActive
                    ? { "--book-rz": "-6deg" }
                    : {}),
                } as React.CSSProperties;

                return (
                  <button
                    key={spine.id}
                    type="button"
                    data-cursor="PULL"
                    onMouseEnter={() => setActiveShelfId(spine.id)}
                    onMouseLeave={() => setActiveShelfId(null)}
                    onFocus={() => setActiveShelfId(spine.id)}
                    onBlur={() => setActiveShelfId(null)}
                    onClick={() => handleSpineClick(spine)}
                    aria-label={`${spine.number} ${spine.title} — ${spine.badge}`}
                    style={bookStyle}
                    className={cn(
                      "shelf-spine shelf-book-3d relative shrink-0 cursor-pointer text-left focus-visible:outline-offset-4",
                      isLastLeaning && "ml-4 origin-bottom-right",
                      isActive && "shelf-book-3d--pulled z-30"
                    )}
                  >
                    {/* Spine Face */}
                    <span
                      className={cn(
                        "shelf-face-3d absolute inset-0 flex flex-col items-center justify-between border px-1.5 py-3 shadow-[inset_-2px_0_0_rgba(0,0,0,0.08)]",
                        SPINE_STYLES[spine.spineVariant]
                      )}
                    >
                      <span
                        aria-hidden="true"
                        className="block h-[2px] w-4 bg-current opacity-55"
                      />
                      <span
                        style={{ writingMode: "vertical-rl" }}
                        className="font-display-manga max-h-[72%] rotate-180 overflow-hidden whitespace-nowrap text-lg tracking-wide sm:text-xl"
                      >
                        {spine.title}
                      </span>
                      <span className="font-mono text-[10px] font-bold tracking-wider">
                        {spine.number}
                      </span>
                    </span>

                    {/* Front Cover Face (revealed when pulled outward via rotateY(-28deg)) */}
                    <span
                      aria-hidden="true"
                      style={{
                        width: `${depthPx}px`,
                        height: `${heightPx}px`,
                        left: `${widthPx}px`,
                        transformOrigin: "left center",
                        transform: "rotateY(90deg)",
                      }}
                      className={cn(
                        "shelf-face-3d absolute top-0 flex flex-col justify-between border border-l-0 p-3 shadow-[inset_4px_0_12px_rgba(0,0,0,0.14)]",
                        COVER_STYLES[spine.spineVariant]
                      )}
                    >
                      <div className="flex items-center justify-between gap-1 border-b border-current/25 pb-1.5">
                        <span className="font-mono text-[9px] font-bold tracking-wider">
                          {spine.number}
                        </span>
                        <span
                          className={cn(
                            "px-1.5 py-0.5 font-mono text-[8px] font-bold uppercase tracking-wider",
                            isVermilion
                              ? "bg-[#111111] text-[#F4F1EA]"
                              : "bg-[var(--accent-vermilion)] text-[var(--ink-on-accent)]"
                          )}
                        >
                          {spine.badge}
                        </span>
                      </div>

                      <div className="my-auto">
                        <span className="font-display-manga block text-lg leading-[0.96] tracking-tight">
                          {spine.title}
                        </span>
                        <span className="mt-1.5 block font-mono text-[9px] leading-tight opacity-80">
                          {spine.shortLabel}
                        </span>
                      </div>

                      <span className="font-mono text-[8px] font-semibold uppercase tracking-[0.14em] opacity-70">
                        Vol. 01
                      </span>
                    </span>

                    {/* Cream Page-Edge Top Block */}
                    <span
                      aria-hidden="true"
                      style={{
                        width: `${Math.max(20, widthPx - 4)}px`,
                        height: `${depthPx - 4}px`,
                        top: "2px",
                        left: "2px",
                        transformOrigin: "top center",
                        transform: "rotateX(90deg)",
                        backgroundImage:
                          "repeating-linear-gradient(to bottom, #FAF5E8 0px, #FAF5E8 2px, #DFD6BF 2px, #DFD6BF 3px)",
                      }}
                      className="shelf-face-3d absolute border border-[#111111]/45"
                    />
                  </button>
                );
              })}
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
                  data-cursor="PULL"
                  onMouseEnter={() => setActiveShelfId(item.id)}
                  onMouseLeave={() => setActiveShelfId(null)}
                  onFocus={() => setActiveShelfId(item.id)}
                  onBlur={(e) => {
                    if (!e.currentTarget.contains(e.relatedTarget)) {
                      setActiveShelfId(null);
                    }
                  }}
                  className={cn(
                    "group/shelf-row border-b border-[var(--border-ink)] transition-colors duration-150 hover:bg-[var(--ink-primary)] hover:text-[#F4F1EA] focus-within:bg-[var(--ink-primary)] focus-within:text-[#F4F1EA]",
                    isHighlighted
                      ? "bg-[var(--ink-primary)] text-[#F4F1EA]"
                      : "bg-transparent text-[var(--ink-primary)]"
                  )}
                >
                  <div className="grid grid-cols-1 items-center gap-2 px-3 py-3.5 md:grid-cols-[3rem_minmax(0,1.15fr)_minmax(0,1.65fr)_auto_auto] md:gap-4 md:px-4">
                    <span
                      className={cn(
                        "font-mono text-xs font-semibold transition-colors duration-150",
                        isHighlighted
                          ? "text-[#F4F1EA]"
                          : "text-[var(--ink-secondary)] group-hover/shelf-row:text-[#F4F1EA] group-focus-within/shelf-row:text-[#F4F1EA]"
                      )}
                    >
                      {item.number}
                    </span>

                    {flagshipMatch ? (
                      <button
                        type="button"
                        onClick={() => setSelectedProject(flagshipMatch)}
                        className={cn(
                          "min-w-0 cursor-pointer text-left font-sans text-base font-bold tracking-tight transition-colors duration-150 hover:underline sm:text-lg",
                          isHighlighted
                            ? "text-[#F4F1EA]"
                            : "text-[var(--ink-primary)] group-hover/shelf-row:text-[#F4F1EA] group-focus-within/shelf-row:text-[#F4F1EA]"
                        )}
                      >
                        {item.title}
                      </button>
                    ) : (
                      <span
                        className={cn(
                          "min-w-0 font-sans text-base font-bold tracking-tight transition-colors duration-150 sm:text-lg",
                          isHighlighted
                            ? "text-[#F4F1EA]"
                            : "text-[var(--ink-primary)] group-hover/shelf-row:text-[#F4F1EA] group-focus-within/shelf-row:text-[#F4F1EA]"
                        )}
                      >
                        {item.title}
                      </span>
                    )}

                    <p
                      className={cn(
                        "min-w-0 font-sans text-xs transition-colors duration-150 sm:text-sm",
                        isHighlighted
                          ? "text-[#D6D1C4]"
                          : "text-[var(--ink-secondary)] group-hover/shelf-row:text-[#D6D1C4] group-focus-within/shelf-row:text-[#D6D1C4]"
                      )}
                    >
                      {item.blurb}
                    </p>

                    <span
                      className={cn(
                        "justify-self-start border px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] transition-colors duration-150 md:justify-self-end",
                        isHighlighted
                          ? "border-[#D6D1C4]/50 text-[#F4F1EA]"
                          : "border-[var(--border-ink)] text-[var(--ink-secondary)] group-hover/shelf-row:border-[#D6D1C4]/50 group-hover/shelf-row:text-[#F4F1EA] group-focus-within/shelf-row:border-[#D6D1C4]/50 group-focus-within/shelf-row:text-[#F4F1EA]"
                      )}
                    >
                      {item.badge}
                    </span>

                    {externalUrl ? (
                      <a
                        href={externalUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        data-cursor="VISIT"
                        aria-label={`Open ${item.title}`}
                        className={cn(
                          "inline-flex items-center gap-1 justify-self-start font-mono text-xs font-semibold uppercase tracking-[0.12em] transition-colors duration-150 md:justify-self-end",
                          isHighlighted
                            ? "text-[#F4F1EA]"
                            : "text-[var(--ink-primary)] group-hover/shelf-row:text-[#F4F1EA] group-focus-within/shelf-row:text-[#F4F1EA]"
                        )}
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
                        className={cn(
                          "inline-flex cursor-pointer items-center justify-self-start font-mono text-xs transition-colors duration-150 md:justify-self-end",
                          isHighlighted
                            ? "text-[#F4F1EA]"
                            : "text-[var(--ink-primary)] group-hover/shelf-row:text-[#F4F1EA] group-focus-within/shelf-row:text-[#F4F1EA]"
                        )}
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
