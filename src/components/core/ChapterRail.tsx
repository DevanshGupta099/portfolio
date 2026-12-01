"use client";

import React, { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { portfolioData, type ChapterMeta } from "@/data/portfolio";
import { useLenis } from "./LenisProvider";
import { cn } from "@/lib/utils";

export function ChapterRail() {
  const pathname = usePathname();
  const { chapters } = portfolioData;
  const { scrollTo } = useLenis();
  const [activeId, setActiveId] = useState<ChapterMeta["id"]>("opening");

  useEffect(() => {
    if (pathname !== "/") return;
    const sections = chapters
      .map((ch) => document.getElementById(ch.id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (sections.length === 0) return;

    const intersecting = new Set<string>();

    const pickActive = () => {
      if (intersecting.size > 0) {
        // Pick the last intersecting chapter in document order near viewport center
        for (let i = chapters.length - 1; i >= 0; i--) {
          if (intersecting.has(chapters[i].id)) {
            setActiveId(chapters[i].id);
            return;
          }
        }
      }

      // Fallback to section closest to viewport center if none straddles the band
      const centerY = window.innerHeight * 0.45;
      let bestId: ChapterMeta["id"] = chapters[0].id;
      let bestDist = Number.POSITIVE_INFINITY;
      for (const ch of chapters) {
        const el = document.getElementById(ch.id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        const dist =
          centerY >= rect.top && centerY <= rect.bottom
            ? 0
            : Math.min(Math.abs(rect.top - centerY), Math.abs(rect.bottom - centerY));
        if (dist < bestDist) {
          bestDist = dist;
          bestId = ch.id;
        }
      }
      setActiveId(bestId);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            intersecting.add(entry.target.id);
          } else {
            intersecting.delete(entry.target.id);
          }
        }
        pickActive();
      },
      {
        rootMargin: "-42% 0px -42% 0px",
        threshold: 0,
      }
    );

    for (const section of sections) {
      observer.observe(section);
    }

    pickActive();

    return () => {
      observer.disconnect();
    };
  }, [chapters, pathname]);

  if (pathname !== "/") return null;

  const handleJump = (id: ChapterMeta["id"]) => {
    scrollTo(id === "opening" ? 0 : `#${id}`);
    window.history.replaceState(null, "", `#${id}`);
  };

  const isOnInk = activeId === "contact";
  const isOnAccent = activeId === "services";

  return (
    <nav
      aria-label="Chapter progress"
      className="fixed top-1/2 right-4 z-30 hidden -translate-y-1/2 flex-col items-end gap-1.5 min-[1100px]:flex xl:right-6"
    >
      <ol className="flex flex-col items-end gap-1.5">
        {chapters.map((chapter) => {
          const isActive = activeId === chapter.id;

          return (
            <li key={chapter.id}>
              <button
                type="button"
                onClick={() => handleJump(chapter.id)}
                data-cursor="LINK"
                aria-label={`Jump to Chapter ${chapter.no}: ${chapter.title}`}
                aria-current={isActive ? "location" : undefined}
                className="group flex cursor-pointer items-center gap-2.5 py-0.5 focus-visible:outline-offset-2"
              >
                {/* Hover / Focus Chapter Label Reveal */}
                <span
                  className={cn(
                    "pointer-events-none translate-x-1.5 px-2 py-0.5 font-mono text-[10px] font-semibold tracking-[0.12em] whitespace-nowrap uppercase opacity-0 transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100",
                    isOnInk
                      ? "bg-[var(--bg-paper)] text-[var(--ink-primary)]"
                      : isOnAccent
                        ? "bg-[#111111] text-[#F4F1EA]"
                        : "border border-[var(--ink-primary)] bg-[var(--bg-panel)] text-[var(--ink-primary)]"
                  )}
                >
                  {chapter.no} {chapter.title}
                </span>

                {/* Subtle Numbered Tick + Active Marker */}
                <span className="inline-flex items-center gap-1.5">
                  <span
                    className={cn(
                      "font-mono text-[10px] tabular-nums leading-none transition-colors duration-200",
                      isActive
                        ? isOnAccent
                          ? "font-bold text-[#111111]"
                          : "font-bold text-[var(--accent-vermilion)]"
                        : isOnInk
                          ? "text-[var(--bg-paper)]/55 group-hover:text-[var(--bg-paper)]"
                          : isOnAccent
                            ? "text-[var(--ink-on-accent)]/75 group-hover:text-[var(--ink-on-accent)]"
                            : "text-[var(--ink-secondary)] group-hover:text-[var(--ink-primary)]"
                    )}
                  >
                    {chapter.no}
                  </span>

                  <span
                    aria-hidden="true"
                    className={cn(
                      "block h-[1.5px] transition-all duration-200",
                      isActive
                        ? isOnAccent
                          ? "w-5 bg-[#111111]"
                          : "w-5 bg-[var(--accent-vermilion)]"
                        : isOnInk
                          ? "w-2.5 bg-[var(--bg-paper)]/35 group-hover:w-4 group-hover:bg-[var(--bg-paper)]"
                          : isOnAccent
                            ? "w-2.5 bg-[var(--ink-on-accent)]/45 group-hover:w-4 group-hover:bg-[var(--ink-on-accent)]"
                            : "w-2.5 bg-[var(--border-ink)] group-hover:w-4 group-hover:bg-[var(--ink-primary)]"
                    )}
                  />
                </span>
              </button>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
