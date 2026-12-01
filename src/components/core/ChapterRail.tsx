"use client";

import React, { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { portfolioData, type ChapterMeta } from "@/data/portfolio";

export function ChapterRail() {
  const pathname = usePathname();
  const barRef = useRef<HTMLDivElement | null>(null);
  const { chapters } = portfolioData;
  const [activeId, setActiveId] = useState<ChapterMeta["id"]>("opening");

  // Scroll progress bar (active on ALL pages)
  useEffect(() => {
    const bar = barRef.current;
    if (!bar) return;

    let rafId = 0;
    const updateBar = () => {
      rafId = 0;
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      const ratio = Math.max(0, Math.min(1, window.scrollY / maxScroll));
      bar.style.transform = `scaleY(${ratio})`;
    };

    const schedule = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateBar);
      }
    };

    updateBar();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [pathname]);

  // Active chapter tracker on Home route
  useEffect(() => {
    if (pathname !== "/") return;

    const sections = chapters
      .map((ch) => document.getElementById(ch.id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (sections.length === 0) return;

    const intersecting = new Set<string>();

    const pickActive = () => {
      if (intersecting.size > 0) {
        for (let i = chapters.length - 1; i >= 0; i--) {
          if (intersecting.has(chapters[i].id)) {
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

    for (const sec of sections) {
      observer.observe(sec);
    }

    pickActive();
    return () => observer.disconnect();
  }, [chapters, pathname]);

  const activeChapter =
    chapters.find((ch) => ch.id === activeId) ?? chapters[0];

  const chapterText =
    pathname === "/"
      ? `${activeChapter.no} / 08 — ${activeChapter.title}`
      : "02 / 08 — Case Study";

  return (
    <>
      <div className="rail" aria-hidden="true">
        <div ref={barRef} className="rail__bar" />
      </div>
      <span
        key={chapterText}
        aria-hidden="true"
        className="rail__chapter rail__chapter--anim"
      >
        {chapterText}
      </span>
    </>
  );
}
