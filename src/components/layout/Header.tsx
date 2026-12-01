"use client";

import React, { useEffect, useState } from "react";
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
import { MenuDrawer } from "./MenuDrawer";
import { cn } from "@/lib/utils";

const QUICK_NAV = [
  { no: "02", label: "Work", target: "#work" },
  { no: "03", label: "Stack", target: "#stack" },
  { no: "04", label: "About", target: "#story" },
  { no: "08", label: "Contact", target: "#contact" },
];

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [stuck, setStuck] = useState(false);
  const [activeTheme, setActiveTheme] = useState<ThemeId>("blood");
  const pathname = usePathname();
  const router = useRouter();
  const { scrollTo } = useLenis();
  const { motionEnabled, toggleMotion } = useMotion();

  useEffect(() => {
    setActiveTheme(getActiveTheme());
    return subscribeTheme((theme) => setActiveTheme(theme));
  }, []);

  useEffect(() => {
    const onScroll = () => {
      setStuck(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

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
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-4 focus:z-[110] focus:bg-[var(--ink)] focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:font-semibold focus:uppercase focus:tracking-[0.14em] focus:text-[var(--paper)]"
      >
        Skip to content
      </a>

      <header className={cn("topbar", stuck && "is-stuck")}>
        <a
          href="#opening"
          onClick={(e) => handleJump(e, 0)}
          aria-label={`${portfolioData.hero.name} — back to top`}
          className="brand"
        >
          <span aria-hidden="true" className="brand__mark">
            DG
          </span>
          <span className="brand__handle">
            {portfolioData.contact.githubHandle}
          </span>
        </a>

        <div className="topbar__right">
          <nav aria-label="Primary chapters" className="topbar__nav">
            {QUICK_NAV.map((item) => (
              <a
                key={item.target}
                href={item.target}
                onClick={(e) => handleJump(e, item.target)}
                className="topbar__link"
              >
                <span aria-hidden="true" className="topbar__link-no">
                  {item.no}
                </span>
                <span>{item.label}</span>
              </a>
            ))}
          </nav>

          <div className="topbar__tools">
            <span aria-hidden="true" className="topbar__sep" />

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
                    title={`${theme.label} edition`}
                    style={
                      { "--swatch": theme.swatch } as React.CSSProperties
                    }
                    className="theme-dot"
                  />
                );
              })}
            </div>

            <span aria-hidden="true" className="topbar__sep" />

            <button
              type="button"
              onClick={toggleMotion}
              aria-pressed={motionEnabled}
              title={motionEnabled ? "Turn animation off" : "Turn animation on"}
              className="motion-toggle"
            >
              <span aria-hidden="true" className="motion-toggle__dot" />
              <span>Motion {motionEnabled ? "on" : "off"}</span>
            </button>
          </div>

          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-haspopup="dialog"
            aria-expanded={menuOpen}
            className="menu-btn"
          >
            <span aria-hidden="true" className="menu-btn__bars">
              <span />
              <span />
            </span>
            <span>Menu</span>
          </button>
        </div>
      </header>

      <MenuDrawer isOpen={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  );
}
