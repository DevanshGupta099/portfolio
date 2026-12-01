"use client";

import React, { useEffect, useRef } from "react";
import { usePathname, useRouter } from "next/navigation";
import { X, ArrowUpRight } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { useLenis } from "@/components/core/LenisProvider";
import { useMotion } from "@/components/core/MotionContext";
import { cn } from "@/lib/utils";

export interface MenuDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export function MenuDrawer({ isOpen, onClose }: MenuDrawerProps) {
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const pathname = usePathname();
  const router = useRouter();
  const { scrollTo, stop, start } = useLenis();
  const { motionEnabled, toggleMotion } = useMotion();

  useEffect(() => {
    if (!isOpen) return;

    stop();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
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
  }, [isOpen, onClose, stop, start]);

  if (!isOpen) return null;

  const handleChapterNavigate = (chapterId: string) => {
    onClose();
    start();
    if (pathname !== "/") {
      router.push(chapterId === "opening" ? "/" : `/#${chapterId}`);
      return;
    }
    window.requestAnimationFrame(() => {
      scrollTo(`#${chapterId}`);
      window.history.replaceState(null, "", `#${chapterId}`);
    });
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Volume 01 — Contents"
      className="fixed inset-0 z-[60] flex flex-col justify-between overflow-y-auto bg-[#111111] px-5 py-6 text-[#F4F1EA] sm:px-10 sm:py-8"
    >
      {/* Top Bar */}
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between border-b border-[#F4F1EA]/20 pb-4">
        <div className="flex items-center gap-3">
          <span className="font-kanji-stamp text-base text-[var(--accent-vermilion)]">
            目次
          </span>
          <span className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#F4F1EA]/80">
            Volume 01 — Contents
          </span>
        </div>

        <button
          ref={closeButtonRef}
          type="button"
          onClick={onClose}
          className="inline-flex items-center gap-2 border border-[#F4F1EA]/30 px-3.5 py-2 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#F4F1EA] transition-colors hover:border-[var(--accent-vermilion)] hover:bg-[var(--accent-vermilion)] hover:text-[#FAF8F3]"
        >
          <span>Close</span>
          <X className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      </div>

      {/* 8-Chapter Bordered Grid */}
      <nav
        aria-label="Volume 01 Chapters"
        className="mx-auto my-8 w-full max-w-6xl"
      >
        <ol className="grid grid-cols-1 border-t border-l border-[#F4F1EA]/20 sm:grid-cols-2 lg:grid-cols-4">
          {portfolioData.chapters.map((chapter) => (
            <li
              key={chapter.id}
              className="border-r border-b border-[#F4F1EA]/20"
            >
              <button
                type="button"
                onClick={() => handleChapterNavigate(chapter.id)}
                className="group flex h-full w-full flex-col justify-between gap-6 p-5 text-left transition-colors hover:bg-[#F4F1EA] hover:text-[#111111] focus-visible:bg-[#F4F1EA] focus-visible:text-[#111111] sm:p-6"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs font-semibold tracking-[0.14em] text-[var(--accent-vermilion)]">
                    CH. {chapter.no}
                  </span>
                  <span
                    className="font-kanji-stamp text-sm opacity-65 transition-opacity group-hover:opacity-100"
                    lang="ja"
                    aria-hidden="true"
                  >
                    {chapter.kanji}
                  </span>
                </div>

                <div>
                  <span className="font-display-manga block text-3xl leading-none tracking-tight sm:text-4xl">
                    {chapter.title}
                  </span>
                  <span className="mt-2 block font-sans text-xs text-[#F4F1EA]/65 group-hover:text-[#111111]/75">
                    {chapter.subtitle}
                  </span>
                </div>

                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.12em] opacity-70 transition-transform group-hover:translate-x-1 group-hover:opacity-100">
                  <span>Jump to chapter</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </button>
            </li>
          ))}
        </ol>
      </nav>

      {/* Drawer Footer */}
      <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-4 border-t border-[#F4F1EA]/20 pt-4 font-mono text-xs text-[#F4F1EA]/70">
        <span>
          {portfolioData.hero.name} · {portfolioData.hero.location}
        </span>

        <div className="flex items-center gap-5">
          <a
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            data-cursor="VISIT"
            className="inline-flex items-center gap-1 uppercase tracking-[0.12em] text-[#F4F1EA]/75 underline decoration-[#F4F1EA]/30 underline-offset-4 transition-colors hover:text-[var(--accent-vermilion)] hover:decoration-[var(--accent-vermilion)]"
          >
            <span>Resume</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={toggleMotion}
            aria-pressed={motionEnabled}
            className="inline-flex cursor-pointer items-center gap-2 border border-[#F4F1EA]/25 px-3 py-1.5 uppercase tracking-[0.12em] text-[#F4F1EA] transition-colors hover:border-[#F4F1EA]"
          >
            <span
              aria-hidden="true"
              className={cn(
                "h-2 w-2 rounded-full",
                motionEnabled
                  ? "animate-pulse bg-[var(--accent-live)]"
                  : "border border-[#F4F1EA]/60 bg-transparent"
              )}
            />
            <span>Motion {motionEnabled ? "on" : "off"}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
