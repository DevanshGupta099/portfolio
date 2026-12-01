"use client";

import React, { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { portfolioData, type ChapterMeta } from "@/data/portfolio";
import { cn } from "@/lib/utils";

type SurfaceTone = "paper" | "ink" | "accent";

export function ChapterRail() {
  const pathname = usePathname();
  const { chapters } = portfolioData;
  const [activeId, setActiveId] = useState<ChapterMeta["id"]>("opening");
  const [surfaceTone, setSurfaceTone] = useState<SurfaceTone>("paper");

  useEffect(() => {
    if (pathname !== "/") return;

    const sections = chapters
      .map((ch) => document.getElementById(ch.id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (sections.length === 0) return;

    const footerEl = document.querySelector("footer");
    const intersectingCenter = new Set<string>();
    const intersectingBottom = new Set<string>();

    const resolveToneFromKey = (key: string): SurfaceTone => {
      if (key === "services") return "accent";
      if (key === "stack" || key === "contact" || key === "footer") {
        return "ink";
      }
      return "paper";
    };

    const pickActive = () => {
      if (intersectingCenter.size > 0) {
        for (let i = chapters.length - 1; i >= 0; i--) {
          if (intersectingCenter.has(chapters[i].id)) {
            setActiveId(chapters[i].id);
            return;
          }
        }
      }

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
            : Math.min(
                Math.abs(rect.top - centerY),
                Math.abs(rect.bottom - centerY)
              );
        if (dist < bestDist) {
          bestDist = dist;
          bestId = ch.id;
        }
      }
      setActiveId(bestId);
    };

    const pickBottomTone = () => {
      if (intersectingBottom.has("footer")) {
        setSurfaceTone("ink");
        return;
      }
      if (intersectingBottom.size > 0) {
        for (let i = chapters.length - 1; i >= 0; i--) {
          if (intersectingBottom.has(chapters[i].id)) {
            setSurfaceTone(resolveToneFromKey(chapters[i].id));
            return;
          }
        }
      }

      const probeY = Math.max(0, window.innerHeight - 84);
      if (footerEl) {
        const fRect = footerEl.getBoundingClientRect();
        if (probeY >= fRect.top && probeY <= fRect.bottom) {
          setSurfaceTone("ink");
          return;
        }
      }
      for (let i = chapters.length - 1; i >= 0; i--) {
        const el = document.getElementById(chapters[i].id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (probeY >= rect.top && probeY <= rect.bottom) {
          setSurfaceTone(resolveToneFromKey(chapters[i].id));
          return;
        }
      }
      setSurfaceTone("paper");
    };

    const centerObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            intersectingCenter.add(entry.target.id);
          } else {
            intersectingCenter.delete(entry.target.id);
          }
        }
        pickActive();
      },
      {
        rootMargin: "-42% 0px -42% 0px",
        threshold: 0,
      }
    );

    const bottomObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const key = entry.target.tagName === "FOOTER" ? "footer" : entry.target.id;
          if (entry.isIntersecting) {
            intersectingBottom.add(key);
          } else {
            intersectingBottom.delete(key);
          }
        }
        pickBottomTone();
      },
      {
        rootMargin: "-84% 0px -4% 0px",
        threshold: 0,
      }
    );

    for (const section of sections) {
      centerObserver.observe(section);
      bottomObserver.observe(section);
    }
    if (footerEl) {
      bottomObserver.observe(footerEl);
    }

    pickActive();
    pickBottomTone();

    return () => {
      centerObserver.disconnect();
      bottomObserver.disconnect();
    };
  }, [chapters, pathname]);

  if (pathname !== "/") return null;

  const activeChapter =
    chapters.find((ch) => ch.id === activeId) ?? chapters[0];

  const textToneClass =
    surfaceTone === "ink"
      ? "text-[var(--bg-paper)]/75"
      : surfaceTone === "accent"
        ? "text-[var(--ink-on-accent)]/85"
        : "text-[var(--ink-secondary)]";

  const ruleToneClass =
    surfaceTone === "ink"
      ? "bg-[var(--bg-paper)]/30"
      : surfaceTone === "accent"
        ? "bg-[var(--ink-on-accent)]/35"
        : "bg-[var(--border-ink)]";

  return (
    <aside
      aria-label="Current chapter"
      className="pointer-events-none fixed bottom-6 left-3 z-30 hidden xl:block"
    >
      <span
        style={{ writingMode: "vertical-rl", transform: "rotate(180deg)" }}
        className={cn(
          "inline-flex items-center gap-3 font-mono text-[10px] font-semibold uppercase tracking-[0.22em] transition-colors duration-200 select-none",
          textToneClass
        )}
      >
        <span>
          {activeChapter.no} / 08 — {activeChapter.title}
        </span>
        <span
          aria-hidden="true"
          className={cn(
            "inline-block h-8 w-px transition-colors duration-200",
            ruleToneClass
          )}
        />
      </span>
    </aside>
  );
}
