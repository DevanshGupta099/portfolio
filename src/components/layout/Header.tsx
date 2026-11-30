"use client";

import React, { useState } from "react";
import { portfolioData } from "@/data/portfolio";
import { useLenis } from "@/components/core/LenisProvider";
import { useMotion } from "@/components/core/MotionContext";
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
  const { scrollTo } = useLenis();
  const { motionEnabled, toggleMotion } = useMotion();

  const handleJump = (
    e: React.MouseEvent<HTMLAnchorElement>,
    target: string | number
  ) => {
    e.preventDefault();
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
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-4 focus:z-[60] focus:border focus:border-[var(--ink-primary)] focus:bg-[var(--ink-primary)] focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:font-semibold focus:uppercase focus:tracking-[0.14em] focus:text-[var(--bg-paper)]"
      >
        Skip to content
      </a>

      <header className="sticky top-0 z-40 w-full border-b border-[var(--ink-primary)] bg-[var(--bg-paper)]/85 backdrop-blur-md">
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
            <span className="hidden font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[var(--ink-primary)] sm:inline-block">
              {portfolioData.contact.githubHandle}
            </span>
          </a>

          {/* Center Quick Links */}
          <nav
            aria-label="Primary chapters"
            className="hidden items-center gap-6 md:flex lg:gap-8"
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

          {/* Right Controls: Motion Pill + Menu Trigger */}
          <div className="flex items-center gap-2.5 sm:gap-3">
            <button
              type="button"
              onClick={toggleMotion}
              aria-pressed={motionEnabled}
              title={motionEnabled ? "Turn animation off" : "Turn animation on"}
              className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[var(--border-ink)] bg-[var(--bg-panel)] px-3 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--ink-primary)] transition-colors hover:border-[var(--ink-primary)]"
            >
              <span
                aria-hidden="true"
                className={cn(
                  "h-2 w-2 rounded-full transition-colors",
                  motionEnabled
                    ? "animate-pulse bg-[var(--accent-live)]"
                    : "border border-[var(--ink-secondary)] bg-transparent"
                )}
              />
              <span>Motion {motionEnabled ? "on" : "off"}</span>
            </button>

            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-haspopup="dialog"
              aria-expanded={menuOpen}
              className="inline-flex cursor-pointer items-center gap-2 border border-[var(--ink-primary)] bg-[var(--bg-panel)] px-3 py-1.5 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[var(--ink-primary)] transition-colors hover:bg-[var(--ink-primary)] hover:text-[var(--bg-paper)]"
            >
              <span
                aria-hidden="true"
                className="flex flex-col gap-1"
              >
                <span className="block h-[1.5px] w-3.5 bg-current" />
                <span className="block h-[1.5px] w-3.5 bg-current" />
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
