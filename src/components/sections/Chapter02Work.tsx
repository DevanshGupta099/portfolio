"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { portfolioData, type ShelfProject } from "@/data/portfolio";
import { cn } from "@/lib/utils";

const PANEL_CLASSES = [
  "panel--a-left",
  "panel--a-right",
  "panel--b-left",
  "panel--b-right",
  "panel--a-left",
  "panel--a-right",
];

const SPINE_VARIANT_CLASS: Record<ShelfProject["spineVariant"], string> = {
  paper: "tome--paper",
  vermilion: "tome--accent",
  ink: "tome--ink",
  alt: "tome--alt",
};

export function Chapter02Work() {
  const router = useRouter();
  const [activeShelfId, setActiveShelfId] = useState<string | null>(null);

  const { chapters, flagshipProjects, shelfProjects } = portfolioData;
  const ch02 = chapters[1];
  const visibleFlagships = flagshipProjects.slice(0, 6);
  const additionalBuilds = shelfProjects.filter((item) => item.isSideBuild);

  const handleTomeClick = (spine: ShelfProject) => {
    if (spine.href) {
      router.push(spine.href);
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
      aria-labelledby="work-heading"
      className="chapter work on-paper-2 z-[2]"
    >
      {/* Chapter Header */}
      <header className="chead">
        <span
          aria-hidden="true"
          data-parallax="-14"
          className="chead__ghost outline-text"
        >
          02
        </span>

        <p className="chead__eyebrow label">
          <span lang="ja" aria-hidden="true" className="jp text-base accent">
            {ch02.kanji}
          </span>
          <span aria-hidden="true">//</span>
          <span>
            Chapter {ch02.no} — {ch02.title}
          </span>
        </p>

        <h2
          id="work-heading"
          data-reveal="lines"
          className="chead__title display"
        >
          Selected <span className="accent">work</span>
        </h2>

        <p className="chead__sub">
          Six products, each built for a real problem and shipped against a real
          deadline. Open a panel for the full chapter.
        </p>
      </header>

      {/* 6 Interlocking Diagonal Manga Panels (Uniform --paper at rest, inverting to --ink on hover) */}
      <ol className="panels">
        {visibleFlagships.map((project, index) => (
          <li
            key={project.id}
            data-reveal="clip"
            data-tilt="true"
            className={cn("panel", PANEL_CLASSES[index] ?? "panel--a-left")}
          >
            <Link
              href={`/work/${project.slug}`}
              data-cursor="Open"
              className="pcard"
            >
              <div className="pcard__media">
                <img
                  src={project.coverImage}
                  alt={`${project.title} preview`}
                  width={1200}
                  height={750}
                  loading="lazy"
                  data-parallax="6"
                  className="pcard__img"
                />
                <span aria-hidden="true" className="pcard__tone halftone" />
                <span className="pcard__index" aria-hidden="true">
                  {project.number}
                </span>
              </div>

              <div className="pcard__body">
                <div>
                  <div className="pcard__meta">
                    <span className="pcard__role label">{project.role}</span>
                    <span className="tag tag--accent">
                      {project.awardBadge}
                    </span>
                  </div>

                  <h3 className="pcard__title display">{project.title}</h3>
                  <p className="pcard__hook">{project.hook}</p>
                </div>

                <div className="pcard__foot">
                  <span className="pcard__stack">
                    {project.stack.slice(0, 3).join(" · ")}
                  </span>
                  <span className="pcard__read">
                    <span>Read</span>
                    <span aria-hidden="true" className="pcard__read-arrow">
                      →
                    </span>
                  </span>
                </div>
              </div>
            </Link>
          </li>
        ))}
      </ol>

      {/* Also On The Shelf — Right-Aligned 10-Volume 3D Manga Bookcase Flush Above Archive Rows */}
      <div className="archive">
        <div className="archive__top">
          <div>
            <h3 className="label text-[var(--mute)]">Also on the shelf</h3>
            <p className="archive__title serif">
              Every project as a volume.{" "}
              <em className="archive__pull-hint italic">Pull one out.</em>
            </p>
          </div>

          <div className="shelf-wrap">
            <div
              className="shelf"
              data-turn="7"
              data-reveal-group="drop"
              role="list"
              aria-label="Project manga volumes"
            >
              {shelfProjects.map((spine, idx) => {
                const isLast = idx === shelfProjects.length - 1;
                const isActive = activeShelfId === spine.id;
                const hUnits = Number((14.6 * spine.heightScale).toFixed(2));
                const tUnits = Number((2.75 * spine.thicknessScale).toFixed(2));

                return (
                  <button
                    key={spine.id}
                    type="button"
                    role="listitem"
                    data-reveal="drop"
                    data-cursor="Open"
                    onMouseEnter={() => setActiveShelfId(spine.id)}
                    onMouseLeave={() => setActiveShelfId(null)}
                    onFocus={() => setActiveShelfId(spine.id)}
                    onBlur={() => setActiveShelfId(null)}
                    onClick={() => handleTomeClick(spine)}
                    aria-label={`${spine.number} ${spine.title} — ${spine.badge}`}
                    style={
                      {
                        "--h": hUnits,
                        "--t": tUnits,
                      } as React.CSSProperties
                    }
                    className={cn(
                      "tome",
                      SPINE_VARIANT_CLASS[spine.spineVariant],
                      isLast && "tome--lean",
                      isActive && "is-pulled"
                    )}
                  >
                    {/* Spine Face (reads top-to-bottom) */}
                    <span className="tome__spine">
                      <span className="tome__spine-title">{spine.title}</span>
                      <span className="tome__spine-no">{spine.number}</span>
                    </span>

                    {/* Front Cover Face (swings cleanly toward viewer) */}
                    <span className="tome__cover" aria-hidden="true">
                      <span className="flex items-center justify-between gap-1 border-b border-current/25 pb-1">
                        <span className="tome__spine-no">{spine.number}</span>
                        <span className="tome__spine-no opacity-75">
                          {spine.badge}
                        </span>
                      </span>
                      <span className="my-auto block">
                        <span className="tome__cover-title block">
                          {spine.title}
                        </span>
                        <span className="tome__cover-sub block">
                          {spine.shortLabel}
                        </span>
                      </span>
                      <span className="tome__spine-no opacity-70">VOL. 01</span>
                    </span>

                    {/* Back Face */}
                    <span className="tome__side" aria-hidden="true" />

                    {/* Striated Top Page Block */}
                    <span className="tome__top" aria-hidden="true" />
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Flush Bordered Archive Rows for Additional Builds (A1–A4) */}
        <ul className="rows">
          {additionalBuilds.map((item) => {
            const isHighlighted = activeShelfId === item.id;
            const externalUrl = item.liveUrl ?? item.githubUrl ?? "#work";
            const rowInner = (
              <>
                <span className="row__no">{item.number}</span>
                <span className="row__title">{item.title}</span>
                <span className="row__blurb">{item.blurb}</span>
                <span className="row__meta">
                  {item.badge} · {item.shortLabel}
                </span>
                <span aria-hidden="true" className="row__arrow">
                  ↗
                </span>
              </>
            );

            return (
              <li
                key={item.id}
                className="row"
                onMouseEnter={() => setActiveShelfId(item.id)}
                onMouseLeave={() => setActiveShelfId(null)}
                onFocus={() => setActiveShelfId(item.id)}
                onBlur={(e) => {
                  if (!e.currentTarget.contains(e.relatedTarget)) {
                    setActiveShelfId(null);
                  }
                }}
              >
                {item.href ? (
                  <Link
                    href={item.href}
                    className={cn("row__link", isHighlighted && "is-active")}
                  >
                    {rowInner}
                  </Link>
                ) : (
                  <a
                    href={externalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={cn("row__link", isHighlighted && "is-active")}
                  >
                    {rowInner}
                  </a>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
