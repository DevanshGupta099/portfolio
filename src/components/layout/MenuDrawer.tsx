"use client";

import React, { useEffect, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { portfolioData } from "@/data/portfolio";
import { useLenis } from "@/components/core/LenisProvider";
import { useMotion } from "@/components/core/MotionContext";
import {
  applyTheme,
  getActiveTheme,
  subscribeTheme,
  THEME_OPTIONS,
  type ThemeId,
} from "@/lib/theme";

export interface MenuDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export function MenuDrawer({ isOpen, onClose }: MenuDrawerProps) {
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const [activeTheme, setActiveTheme] = useState<ThemeId>("blood");
  const pathname = usePathname();
  const router = useRouter();
  const { scrollTo, stop, start } = useLenis();
  const { motionEnabled, toggleMotion } = useMotion();

  useEffect(() => {
    setActiveTheme(getActiveTheme());
    return subscribeTheme((theme) => setActiveTheme(theme));
  }, []);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen) {
      stop();
      if (!dialog.open) {
        dialog.showModal();
      }
      document.body.style.overflow = "hidden";
    } else {
      if (dialog.open) {
        dialog.close();
      }
      document.body.style.overflow = "";
      start();
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen, stop, start]);

  const handleChapterNavigate = (chapterId: string) => {
    onClose();
    start();
    if (pathname !== "/") {
      router.push(chapterId === "opening" ? "/" : `/#${chapterId}`);
      return;
    }
    window.requestAnimationFrame(() => {
      scrollTo(chapterId === "opening" ? 0 : `#${chapterId}`);
      window.history.replaceState(null, "", `#${chapterId}`);
    });
  };

  return (
    <dialog
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      className="menu"
      aria-label="Volume 01 — Contents"
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
    >
      <div className="menu__head">
        <span className="label flex items-center gap-2.5 text-[var(--paper)]">
          <span lang="ja" className="jp text-base text-[var(--accent-hi)]">
            目次
          </span>
          <span>Volume 01 — Contents</span>
        </span>

        <button
          type="button"
          onClick={onClose}
          className="label cursor-pointer border-2 border-[var(--paper)] px-3 py-1.5 text-[var(--paper)] transition-colors hover:bg-[var(--paper)] hover:text-[var(--ink)]"
        >
          Close ✕
        </button>
      </div>

      <ol className="menu__list">
        {portfolioData.chapters.map((chapter) => (
          <li key={chapter.id} className="menu__row">
            <button
              type="button"
              onClick={() => handleChapterNavigate(chapter.id)}
              className="menu__btn"
            >
              <span className="label text-[var(--accent-hi)]">
                {chapter.no}
              </span>
              <span className="display whitespace-nowrap text-[clamp(1.42rem,4.6vh,2.75rem)] leading-none">
                {chapter.title}
              </span>
              <span
                lang="ja"
                aria-hidden="true"
                className="jp text-sm opacity-65"
              >
                {chapter.kanji}
              </span>
            </button>
          </li>
        ))}
      </ol>

      <div className="menu__foot">
        <div role="group" aria-label="Color theme" className="theme-dots">
          {THEME_OPTIONS.map((theme) => {
            const isActive = activeTheme === theme.id;
            return (
              <button
                key={theme.id}
                type="button"
                onClick={() => applyTheme(theme.id, true)}
                aria-pressed={isActive}
                aria-label={`${theme.label} theme`}
                style={
                  {
                    "--swatch": theme.swatch,
                    color: "var(--paper)",
                  } as React.CSSProperties
                }
                className="theme-dot"
              />
            );
          })}
        </div>

        <div className="flex items-center gap-5">
          <a
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="textlink"
          >
            <span>Resume</span>
            <span aria-hidden="true">↗</span>
          </a>

          <button
            type="button"
            onClick={toggleMotion}
            aria-pressed={motionEnabled}
            className="motion-toggle"
          >
            <span aria-hidden="true" className="motion-toggle__dot" />
            <span>Motion {motionEnabled ? "on" : "off"}</span>
          </button>
        </div>
      </div>
    </dialog>
  );
}
