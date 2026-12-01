"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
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
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const SPINE_STYLES: Record<ShelfProject["spineVariant"], string> = {
  paper:
    "bg-[var(--bg-panel)] text-[var(--ink-primary)] border-[var(--ink-primary)]",
  vermilion:
    "bg-[var(--accent-vermilion)] text-[var(--ink-on-accent)] border-[var(--ink-primary)]",
  ink: "bg-[#0A0A0A] text-[#F4F1EA] border-[#0A0A0A]",
  alt: "bg-[var(--paper-alt)] text-[var(--ink-primary)] border-[var(--ink-primary)]",
};

const COVER_STYLES: Record<ShelfProject["spineVariant"], string> = {
  paper:
    "bg-[var(--bg-paper)] text-[var(--ink-primary)] border-[var(--ink-primary)]",
  vermilion:
    "bg-[var(--accent-vermilion)] text-[var(--ink-on-accent)] border-[var(--ink-primary)]",
  ink: "bg-[#0A0A0A] text-[#F4F1EA] border-[#0A0A0A]",
  alt: "bg-[var(--bg-panel)] text-[var(--ink-primary)] border-[var(--ink-primary)]",
};

const PANEL_LAYOUTS = [
  {
    colSpan: "min-[900px]:col-span-7 min-[900px]:-mr-[1vw]",
    slashClass: "manga-slash-a-left",
    side: "left" as const,
    badgeOffset: "left-5",
  },
  {
    colSpan: "min-[900px]:col-span-5 min-[900px]:-ml-[1vw]",
    slashClass: "manga-slash-a-right",
    side: "right" as const,
    badgeOffset: "left-5 min-[900px]:left-[calc(1.25rem+2vw)]",
  },
  {
    colSpan: "min-[900px]:col-span-5 min-[900px]:-mr-[1vw]",
    slashClass: "manga-slash-b-left",
    side: "left" as const,
    badgeOffset: "left-5",
  },
  {
    colSpan: "min-[900px]:col-span-7 min-[900px]:-ml-[1vw]",
    slashClass: "manga-slash-b-right",
    side: "right" as const,
    badgeOffset: "left-5 min-[900px]:left-[calc(1.25rem+2vw)]",
  },
  {
    colSpan: "min-[900px]:col-span-7 min-[900px]:-mr-[1vw]",
    slashClass: "manga-slash-a-left",
    side: "left" as const,
    badgeOffset: "left-5",
  },
  {
    colSpan: "min-[900px]:col-span-5 min-[900px]:-ml-[1vw]",
    slashClass: "manga-slash-a-right",
    side: "right" as const,
    badgeOffset: "left-5 min-[900px]:left-[calc(1.25rem+2vw)]",
  },
];

const DARK_PANEL_NUMBERS = new Set(["01", "03"]);

export function Chapter02Work() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const router = useRouter();
  const [selectedProject, setSelectedProject] =
    useState<FlagshipProject | null>(null);
  const [activeShelfId, setActiveShelfId] = useState<string | null>(null);

  const { motionEnabled } = useMotion();
  const { chapters, flagshipProjects, shelfProjects } = portfolioData;
  const ch02 = chapters[1];
  const visibleFlagships = flagshipProjects.slice(0, 6);
  const additionalBuilds = shelfProjects.filter((item) => item.isSideBuild);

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
        { y: -24, opacity: 0 },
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
    if (spine.isSideBuild && spine.href) {
      router.push(spine.href);
      return;
    }
    const flagshipMatch = visibleFlagships.find(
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
      <div className="mx-auto max-w-7xl px-5 pt-20 pb-20 sm:px-8 sm:pt-28 sm:pb-24 lg:px-12">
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
            Six flagship production systems and AI pipelines built for real
            problems and real deadlines. Open any manga panel for a quick chapter
            brief, or launch its full dedicated case-study page.
          </p>
        </header>

        {/* 3 Balanced Asymmetric Diagonal Manga Rows (7/5, 5/7, 7/5 >= 900px) */}
        <div className="work-grid grid grid-cols-1 gap-5 min-[900px]:grid-cols-12 min-[900px]:gap-x-0 min-[900px]:gap-y-7">
          {visibleFlagships.map((project, index) => {
            const layout = PANEL_LAYOUTS[index] ?? PANEL_LAYOUTS[0];
            const isDarkCard = DARK_PANEL_NUMBERS.has(project.number);

            return (
              <article
                key={project.id}
                data-cursor="OPEN"
                className={cn(
                  "work-card group relative flex min-w-0 bg-[var(--ink-primary)] p-[2.5px] transition-colors duration-200",
                  layout.colSpan,
                  layout.slashClass
                )}
              >
                <div
                  className={cn(
                    "flex min-w-0 flex-1 flex-col justify-between transition-colors duration-200",
                    isDarkCard
                      ? "bg-[#0A0A0A] text-[#F4F1EA]"
                      : "bg-[#F4F1EA] text-[#0A0A0A]",
                    layout.slashClass
                  )}
                >
                  {/* Monochrome Preview Frame + Straddling Contrasting Square Number Stamp */}
                  <div className="relative">
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      aria-label={`Open ${project.title} case study`}
                      className="relative block aspect-[16/9] w-full cursor-pointer overflow-hidden border-b-[2.5px] border-[var(--ink-primary)] bg-[#0A0A0A] text-left"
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
                    </button>

                    <span
                      className={cn(
                        "font-display pointer-events-none absolute -bottom-5 z-10 grid h-11 w-11 place-items-center border-2 text-2xl leading-none tracking-tight select-none",
                        isDarkCard
                          ? "border-[#0A0A0A] bg-[#F4F1EA] text-[#0A0A0A]"
                          : "border-[#F4F1EA] bg-[#0A0A0A] text-[#F4F1EA]",
                        layout.badgeOffset
                      )}
                    >
                      <span className="sr-only">Project </span>
                      {project.number}
                    </span>
                  </div>

                  {/* Card Content */}
                  <div
                    className={cn(
                      "flex flex-1 flex-col justify-between px-5 pt-8 pb-5 sm:px-6 sm:pt-9 sm:pb-6",
                      layout.side === "left"
                        ? "min-[900px]:pr-[calc(2.5rem+3vw)]"
                        : "min-[900px]:pl-[calc(2.5rem+3vw)]"
                    )}
                  >
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span
                          className={cn(
                            "font-mono text-[11px] font-semibold uppercase tracking-[0.12em]",
                            isDarkCard ? "text-[#F4F1EA]/70" : "text-[#0A0A0A]/65"
                          )}
                        >
                          Project {project.number} · {project.role}
                        </span>
                        <span className="bg-[var(--accent-vermilion)] px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-[var(--ink-on-accent)]">
                          {project.awardBadge}
                        </span>
                      </div>

                      <h3
                        className={cn(
                          "font-display mt-3 text-4xl leading-[0.95] tracking-tight uppercase sm:text-5xl",
                          isDarkCard ? "text-[#F4F1EA]" : "text-[#0A0A0A]"
                        )}
                      >
                        {project.title}
                      </h3>

                      <p
                        className={cn(
                          "mt-2.5 font-sans text-sm leading-relaxed",
                          isDarkCard ? "text-[#F4F1EA]/80" : "text-[#0A0A0A]/75"
                        )}
                      >
                        {project.hook}
                      </p>
                    </div>

                    {/* Card Footer: Stack + Direct Controls */}
                    <div
                      className={cn(
                        "mt-5 flex flex-wrap items-center justify-between gap-3 border-t pt-4",
                        isDarkCard ? "border-[#F4F1EA]/20" : "border-[#0A0A0A]/20"
                      )}
                    >
                      <p
                        className={cn(
                          "font-mono text-[11px]",
                          isDarkCard ? "text-[#F4F1EA]/70" : "text-[#0A0A0A]/65"
                        )}
                      >
                        {project.stack.join(" · ")}
                      </p>

                      <div className="flex flex-wrap items-center gap-3">
                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`Open live demo for ${project.title}`}
                            className={cn(
                              "inline-flex items-center gap-1 font-mono text-[11px] font-semibold uppercase tracking-[0.1em] underline underline-offset-4 transition-colors hover:text-[var(--accent-vermilion)] hover:decoration-[var(--accent-vermilion)]",
                              isDarkCard
                                ? "text-[#F4F1EA]/80 decoration-[#F4F1EA]/30"
                                : "text-[#0A0A0A]/75 decoration-[#0A0A0A]/25"
                            )}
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
                          className={cn(
                            "inline-flex items-center gap-1 font-mono text-[11px] font-semibold uppercase tracking-[0.1em] underline underline-offset-4 transition-colors",
                            isDarkCard
                              ? "text-[#F4F1EA]/80 decoration-[#F4F1EA]/30 hover:text-[#F4F1EA] hover:decoration-[#F4F1EA]"
                              : "text-[#0A0A0A]/75 decoration-[#0A0A0A]/25 hover:text-[#0A0A0A] hover:decoration-[#0A0A0A]"
                          )}
                        >
                          <span>Code</span>
                          <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                        </a>

                        <Link
                          href={`/work/${project.slug}`}
                          aria-label={`Full chapter page for ${project.title}`}
                          className={cn(
                            "inline-flex items-center gap-1 font-mono text-[11px] font-semibold uppercase tracking-[0.1em] underline decoration-[var(--accent-vermilion)] decoration-2 underline-offset-4 transition-colors hover:text-[var(--accent-vermilion)]",
                            isDarkCard ? "text-[#F4F1EA]" : "text-[#0A0A0A]"
                          )}
                        >
                          <span>Full chapter</span>
                          <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                        </Link>

                        <button
                          type="button"
                          onClick={() => setSelectedProject(project)}
                          className={cn(
                            "inline-flex cursor-pointer items-center gap-1.5 border px-3 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] transition-colors",
                            isDarkCard
                              ? "border-[#F4F1EA] bg-[#0A0A0A] text-[#F4F1EA] hover:bg-[#F4F1EA] hover:text-[#0A0A0A]"
                              : "border-[#0A0A0A] bg-[#F4F1EA] text-[#0A0A0A] hover:bg-[#0A0A0A] hover:text-[#F4F1EA]"
                          )}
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

        {/* "Also on the shelf" — 2-Column Header Split + Compact Right-Aligned 3D Bookcase */}
        <div className="mt-20 sm:mt-24">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end lg:gap-6">
            <div className="lg:col-span-5">
              <h3 className="font-label-mono text-[var(--ink-secondary)]">
                Also on the shelf
              </h3>
              <p className="font-serif-quote mt-2 text-3xl leading-[1.06] sm:text-4xl">
                Every project as a volume.{" "}
                <em className="text-[var(--accent-vermilion)]">Pull one out.</em>
              </p>
              <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--ink-secondary)]">
                10 Volumes · 01–06 + Additional Builds A1–A4
              </p>
            </div>

            {/* Compact Right-Aligned 3D Bookcase of 10 Sleek Volumes */}
            <div className="min-w-0 max-w-full overflow-x-auto pt-8 pb-4 sm:overflow-visible lg:col-span-7 lg:flex lg:justify-end">
              <div className="shelf-rail shelf-stage-3d inline-flex w-max items-end gap-2 border-b-[3px] border-[var(--ink-primary)] pr-12 pl-3 sm:pl-4">
                {shelfProjects.map((spine, idx) => {
                  const isActive = activeShelfId === spine.id;
                  const heightPx = Math.round(176 * spine.heightScale);
                  const widthPx = Math.round(32 * spine.thicknessScale);
                  const depthPx = 82;
                  const isLastLeaning = idx === shelfProjects.length - 1;
                  const isVermilion = spine.spineVariant === "vermilion";
                  const neighborShiftX =
                    activeShelfIndex === -1 || isActive
                      ? undefined
                      : idx < activeShelfIndex
                        ? "-10px"
                        : "28px";

                  const bookStyle = {
                    height: `${heightPx}px`,
                    width: `${widthPx}px`,
                    ...(neighborShiftX
                      ? { "--book-shift-x": neighborShiftX }
                      : {}),
                    ...(isLastLeaning && !isActive
                      ? { "--book-rz": "-4deg" }
                      : {}),
                  } as React.CSSProperties;

                  return (
                    <button
                      key={spine.id}
                      type="button"
                      data-cursor="OPEN"
                      onMouseEnter={() => setActiveShelfId(spine.id)}
                      onMouseLeave={() => setActiveShelfId(null)}
                      onFocus={() => setActiveShelfId(spine.id)}
                      onBlur={() => setActiveShelfId(null)}
                      onClick={() => handleSpineClick(spine)}
                      aria-label={`${spine.number} ${spine.title} — ${spine.badge}`}
                      style={bookStyle}
                      className={cn(
                        "shelf-spine shelf-book-3d relative shrink-0 cursor-pointer text-left will-change-transform focus-visible:outline-offset-4",
                        isLastLeaning && "ml-2 origin-bottom-right",
                        isActive && "shelf-book-3d--pulled z-30"
                      )}
                    >
                      {/* Spine Face */}
                      <span
                        style={{ transform: "translateZ(0.5px)" }}
                        className={cn(
                          "shelf-face-3d absolute inset-0 flex flex-col items-center justify-between border px-1 py-2.5 shadow-[inset_-2px_0_0_rgba(0,0,0,0.08)]",
                          SPINE_STYLES[spine.spineVariant]
                        )}
                      >
                        <span
                          aria-hidden="true"
                          className="block h-[1.5px] w-3 bg-current opacity-55"
                        />
                        <span
                          style={{ writingMode: "vertical-rl" }}
                          className="font-display max-h-[72%] rotate-180 overflow-hidden text-xs tracking-wide whitespace-nowrap uppercase sm:text-[13px]"
                        >
                          {spine.title}
                        </span>
                        <span className="font-mono text-[8px] font-bold tracking-wider">
                          {spine.number}
                        </span>
                      </span>

                      {/* Front Cover Face (revealed cleanly at rotateY(-35deg) translateZ(24px)) */}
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
                          "shelf-face-3d absolute top-0 flex flex-col justify-between border border-l-0 p-2 shadow-[inset_4px_0_10px_rgba(0,0,0,0.14)]",
                          COVER_STYLES[spine.spineVariant]
                        )}
                      >
                        <div className="flex items-center justify-between gap-1 border-b border-current/25 pb-1">
                          <span className="font-mono text-[8px] font-bold tracking-wider">
                            {spine.number}
                          </span>
                          <span
                            className={cn(
                              "px-1 py-0.5 font-mono text-[7px] font-bold uppercase tracking-wider",
                              isVermilion
                                ? "bg-[#0A0A0A] text-[#F4F1EA]"
                                : "bg-[var(--accent-vermilion)] text-[var(--ink-on-accent)]"
                            )}
                          >
                            {spine.badge}
                          </span>
                        </div>

                        <div className="my-auto">
                          <span className="font-display block text-sm leading-[0.96] tracking-tight uppercase">
                            {spine.title}
                          </span>
                          <span className="mt-1 block font-mono text-[8px] leading-tight opacity-80">
                            {spine.shortLabel}
                          </span>
                        </div>

                        <span className="font-mono text-[7px] font-semibold uppercase tracking-[0.14em] opacity-70">
                          Vol. 01
                        </span>
                      </span>

                      {/* Cream Page-Edge Top Block */}
                      <span
                        aria-hidden="true"
                        style={{
                          width: `${Math.max(16, widthPx - 4)}px`,
                          height: `${depthPx - 4}px`,
                          top: "2px",
                          left: "2px",
                          transformOrigin: "top center",
                          transform: "rotateX(90deg)",
                          backgroundImage:
                            "repeating-linear-gradient(to bottom, #FAF5E8 0px, #FAF5E8 2px, #DFD6BF 2px, #DFD6BF 3px)",
                        }}
                        className="shelf-face-3d absolute border border-[#0A0A0A]/45"
                      />
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Spacious Full-Width Rows for Additional Builds Only (A1–A4) */}
          <ul className="mt-8 border-t border-[var(--ink-primary)]">
            {additionalBuilds.map((item) => {
              const isHighlighted = activeShelfId === item.id;
              const internalHref = item.href;
              const externalUrl = item.liveUrl ?? item.githubUrl;

              return (
                <li
                  key={item.id}
                  onMouseEnter={() => setActiveShelfId(item.id)}
                  onMouseLeave={() => setActiveShelfId(null)}
                  onFocus={() => setActiveShelfId(item.id)}
                  onBlur={(e) => {
                    if (!e.currentTarget.contains(e.relatedTarget)) {
                      setActiveShelfId(null);
                    }
                  }}
                  className={cn(
                    "group/shelf-row border-b border-[var(--ink-primary)]/25 transition-colors duration-150 hover:bg-[#0A0A0A] hover:text-[#F4F1EA] focus-within:bg-[#0A0A0A] focus-within:text-[#F4F1EA]",
                    isHighlighted
                      ? "bg-[#0A0A0A] text-[#F4F1EA]"
                      : "bg-transparent text-[var(--ink-primary)]"
                  )}
                >
                  <div className="grid grid-cols-1 items-center gap-3 px-3 py-5 sm:px-4 sm:py-6 md:grid-cols-[3.5rem_minmax(0,1.2fr)_minmax(0,1.6fr)_auto_auto] md:gap-6">
                    <span
                      className={cn(
                        "font-mono text-xs font-bold tracking-[0.14em] transition-colors duration-150",
                        isHighlighted
                          ? "text-[var(--accent-vermilion)]"
                          : "text-[var(--ink-secondary)] group-hover/shelf-row:text-[var(--accent-vermilion)] group-focus-within/shelf-row:text-[var(--accent-vermilion)]"
                      )}
                    >
                      {item.number}
                    </span>

                    {internalHref ? (
                      <Link
                        href={internalHref}
                        className={cn(
                          "font-display min-w-0 text-3xl leading-none tracking-tight uppercase transition-colors duration-150 hover:underline sm:text-4xl",
                          isHighlighted
                            ? "text-[#F4F1EA]"
                            : "text-[var(--ink-primary)] group-hover/shelf-row:text-[#F4F1EA] group-focus-within/shelf-row:text-[#F4F1EA]"
                        )}
                      >
                        {item.title}
                      </Link>
                    ) : externalUrl ? (
                      <a
                        href={externalUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={cn(
                          "font-display min-w-0 text-3xl leading-none tracking-tight uppercase transition-colors duration-150 hover:underline sm:text-4xl",
                          isHighlighted
                            ? "text-[#F4F1EA]"
                            : "text-[var(--ink-primary)] group-hover/shelf-row:text-[#F4F1EA] group-focus-within/shelf-row:text-[#F4F1EA]"
                        )}
                      >
                        {item.title}
                      </a>
                    ) : (
                      <span
                        className={cn(
                          "font-display min-w-0 text-3xl leading-none tracking-tight uppercase transition-colors duration-150 sm:text-4xl",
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
                        "min-w-0 font-sans text-sm leading-relaxed transition-colors duration-150",
                        isHighlighted
                          ? "text-[#D6D1C4]"
                          : "text-[var(--ink-secondary)] group-hover/shelf-row:text-[#D6D1C4] group-focus-within/shelf-row:text-[#D6D1C4]"
                      )}
                    >
                      {item.blurb}
                    </p>

                    <span
                      className={cn(
                        "justify-self-start border px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] transition-colors duration-150 md:justify-self-end",
                        isHighlighted
                          ? "border-[#D6D1C4]/50 text-[#F4F1EA]"
                          : "border-[var(--border-ink)] text-[var(--ink-secondary)] group-hover/shelf-row:border-[#D6D1C4]/50 group-hover/shelf-row:text-[#F4F1EA] group-focus-within/shelf-row:border-[#D6D1C4]/50 group-focus-within/shelf-row:text-[#F4F1EA]"
                      )}
                    >
                      {item.badge}
                    </span>

                    {internalHref ? (
                      <Link
                        href={internalHref}
                        aria-label={`Open ${item.title} case study`}
                        className={cn(
                          "inline-flex items-center justify-self-start font-mono text-xs transition-transform duration-150 group-hover/shelf-row:translate-x-0.5 group-hover/shelf-row:-translate-y-0.5 md:justify-self-end",
                          isHighlighted
                            ? "text-[#F4F1EA]"
                            : "text-[var(--ink-primary)] group-hover/shelf-row:text-[#F4F1EA] group-focus-within/shelf-row:text-[#F4F1EA]"
                        )}
                      >
                        <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
                      </Link>
                    ) : externalUrl ? (
                      <a
                        href={externalUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Open ${item.title}`}
                        className={cn(
                          "inline-flex items-center justify-self-start font-mono text-xs transition-transform duration-150 group-hover/shelf-row:translate-x-0.5 group-hover/shelf-row:-translate-y-0.5 md:justify-self-end",
                          isHighlighted
                            ? "text-[#F4F1EA]"
                            : "text-[var(--ink-primary)] group-hover/shelf-row:text-[#F4F1EA] group-focus-within/shelf-row:text-[#F4F1EA]"
                        )}
                      >
                        <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
                      </a>
                    ) : null}
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>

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
