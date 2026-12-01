"use client";

import React, { useEffect, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { portfolioData } from "@/data/portfolio";
import { useLenis } from "@/components/core/LenisProvider";
import { useMotion } from "@/components/core/MotionContext";
import { MenuDrawer } from "./MenuDrawer";
import { cn } from "@/lib/utils";

type ThemeId = "paper" | "blood" | "aged" | "indigo" | "moss";

const THEME_STORAGE_KEY = "dg-theme";

const THEME_DOTS: {
  id: Exclude<ThemeId, "paper">;
  label: string;
  swatch: string;
}[] = [
  { id: "blood", label: "Blood", swatch: "#B4101C" },
  { id: "aged", label: "Aged", swatch: "#C29B61" },
  { id: "indigo", label: "Indigo", swatch: "#1F3FAE" },
  { id: "moss", label: "Moss", swatch: "#33603B" },
];

const VALID_THEMES: ThemeId[] = ["paper", "blood", "aged", "indigo", "moss"];

const QUICK_NAV = [
  { no: "02", label: "Work", target: "#work" },
  { no: "03", label: "Stack", target: "#stack" },
  { no: "04", label: "About", target: "#story" },
  { no: "08", label: "Contact", target: "#contact" },
];

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeTheme, setActiveTheme] = useState<ThemeId>("paper");
  const themeTimerRef = useRef<number | null>(null);
  const pathname = usePathname();
  const router = useRouter();
  const { scrollTo } = useLenis();
  const { motionEnabled, toggleMotion } = useMotion();

  useEffect(() => {
    let initial: ThemeId = "paper";
    const domTheme = document.documentElement.getAttribute("data-theme");
    if (domTheme && VALID_THEMES.includes(domTheme as ThemeId)) {
      initial = domTheme as ThemeId;
    } else {
      try {
        const saved = localStorage.getItem(THEME_STORAGE_KEY);
        if (saved && VALID_THEMES.includes(saved as ThemeId)) {
          initial = saved as ThemeId;
        }
      } catch {
        // Ignore storage access errors in restricted contexts
      }
    }
    setActiveTheme(initial);

    return () => {
      if (themeTimerRef.current) {
        window.clearTimeout(themeTimerRef.current);
      }
    };
  }, []);

  const handleThemeSelect = (id: Exclude<ThemeId, "paper">) => {
    const nextTheme: ThemeId = activeTheme === id ? "paper" : id;
    const root = document.documentElement;

    if (themeTimerRef.current) {
      window.clearTimeout(themeTimerRef.current);
    }
    root.classList.add("theme-shift");
    root.setAttribute("data-theme", nextTheme);
    setActiveTheme(nextTheme);

    try {
      localStorage.setItem(THEME_STORAGE_KEY, nextTheme);
    } catch {
      // Ignore storage access errors
    }

    themeTimerRef.current = window.setTimeout(() => {
      root.classList.remove("theme-shift");
    }, 420);
  };

  const handleJump = (
    e: React.MouseEvent<HTMLAnchorElement>,
    target: string | number
  ) => {
    e.preventDefault();
    if (pathname !== "/") {
      router.push(typeof target === "string" ? `/${target}` : "/");
      return;
    }
    scrollTo(target);
    if (typeof target === "string") {
      window.history.replaceState(null, "", target);
    } else {
      window.history.replaceState(null, "", "#opening");
    }
  };

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-4 focus:z-[90] focus:border focus:border-[var(--ink-primary)] focus:bg-[var(--ink-primary)] focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:font-semibold focus:uppercase focus:tracking-[0.14em] focus:text-[var(--bg-paper)]"
      >
        Skip to content
      </a>

      <header className="sticky top-0 z-50 w-full border-b border-[var(--ink-primary)] bg-[var(--bg-paper)]/85 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-5 sm:px-8 lg:px-12">
          {/* Left Monogram + Handle */}
          <a
            href="#opening"
            onClick={(e) => handleJump(e, 0)}
            aria-label={`${portfolioData.hero.name} — back to top`}
            className="group inline-flex items-center gap-3 focus-visible:outline-offset-4"
          >
            <span
              aria-hidden="true"
              style={{
                clipPath: "polygon(0 0, 100% 0, 100% 100%, 18% 100%, 0 82%)",
              }}
              className="grid h-9 w-9 place-items-center bg-[var(--ink-primary)] font-display text-lg leading-none tracking-tight text-[var(--bg-paper)] transition-colors group-hover:bg-[var(--accent-vermilion)] group-hover:text-[var(--ink-on-accent)]"
            >
              DG
            </span>
            <span className="hidden font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[var(--ink-primary)] lg:inline-block">
              {portfolioData.contact.githubHandle}
            </span>
          </a>

          {/* Right-Aligned Nav Links, Theme Dots, Motion Toggle & Mobile Menu Trigger */}
          <div className="flex items-center gap-2.5 sm:gap-3.5 lg:gap-5">
            <nav
              aria-label="Primary chapters"
              className="hidden items-center gap-5 min-[900px]:flex lg:gap-6"
            >
              {QUICK_NAV.map((item) => (
                <a
                  key={item.target}
                  href={item.target}
                  onClick={(e) => handleJump(e, item.target)}
                  className="group relative inline-flex items-baseline gap-1.5 py-1.5 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[var(--ink-primary)] after:absolute after:right-0 after:bottom-0.5 after:left-0 after:h-[2px] after:origin-left after:scale-x-0 after:bg-[var(--accent-vermilion)] after:transition-transform after:duration-200 hover:after:scale-x-100"
                >
                  <span
                    aria-hidden="true"
                    className="text-[10px] text-[var(--ink-secondary)]"
                  >
                    {item.no}
                  </span>
                  <span>{item.label}</span>
                </a>
              ))}
            </nav>

            <span
              aria-hidden="true"
              className="hidden h-3.5 w-px bg-[var(--border-ink)] min-[900px]:block"
            />

            <div
              role="group"
              aria-label="Color theme"
              className="flex items-center gap-1"
            >
              {THEME_DOTS.map((theme) => {
                const isActive = activeTheme === theme.id;
                return (
                  <button
                    key={theme.id}
                    type="button"
                    onClick={() => handleThemeSelect(theme.id)}
                    aria-pressed={isActive}
                    aria-label={`${theme.label} theme`}
                    title={
                      isActive
                        ? `${theme.label} theme active (click to reset)`
                        : `${theme.label} theme`
                    }
                    className="group/dot grid h-5 w-5 cursor-pointer place-items-center rounded-full focus-visible:outline-offset-1"
                  >
                    <span
                      aria-hidden="true"
                      style={{ backgroundColor: theme.swatch }}
                      className={cn(
                        "block h-2.5 w-2.5 rounded-full transition-transform duration-150",
                        isActive
                          ? "scale-105 ring-[1.5px] ring-[var(--ink-primary)] ring-offset-2 ring-offset-[var(--bg-paper)]"
                          : "opacity-85 ring-1 ring-[var(--ink-primary)]/20 group-hover/dot:scale-110 group-hover/dot:opacity-100"
                      )}
                    />
                  </button>
                );
              })}
            </div>

            <span
              aria-hidden="true"
              className="h-3 w-px bg-[var(--border-ink)]"
            />

            <button
              type="button"
              onClick={toggleMotion}
              aria-pressed={motionEnabled}
              title={motionEnabled ? "Turn animation off" : "Turn animation on"}
              className="inline-flex cursor-pointer items-center gap-2 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-[var(--ink-secondary)] transition-colors hover:text-[var(--ink-primary)] sm:text-[11px]"
            >
              <span
                aria-hidden="true"
                className={cn(
                  "h-1.5 w-1.5 rounded-full transition-colors",
                  motionEnabled
                    ? "animate-pulse bg-[var(--accent-vermilion)]"
                    : "border border-[var(--ink-secondary)] bg-transparent"
                )}
              />
              <span>Motion {motionEnabled ? "on" : "off"}</span>
            </button>

            <span
              aria-hidden="true"
              className="h-3 w-px bg-[var(--border-ink)] min-[900px]:hidden"
            />

            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-haspopup="dialog"
              aria-expanded={menuOpen}
              className="group/menu inline-flex cursor-pointer items-center gap-2 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--ink-primary)] transition-colors hover:text-[var(--accent-vermilion)] min-[900px]:hidden sm:text-xs"
            >
              <span
                aria-hidden="true"
                className="flex flex-col gap-[3.5px]"
              >
                <span className="block h-[1.5px] w-3.5 bg-current transition-transform duration-150 group-hover/menu:translate-x-0.5" />
                <span className="block h-[1.5px] w-3.5 bg-current transition-transform duration-150 group-hover/menu:-translate-x-0.5" />
              </span>
              <span>Menu</span>
            </button>
          </div>
        </div>
      </header>

      <MenuDrawer isOpen={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  );
}
