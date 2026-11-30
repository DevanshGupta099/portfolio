"use client";

import React from "react";
import { ArrowUp } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { useLenis } from "@/components/core/LenisProvider";

export function FooterColophon() {
  const { scrollTo } = useLenis();
  const { colophon } = portfolioData.contact;

  const handleReadAgain = () => {
    scrollTo(0);
    window.history.replaceState(null, "", "#opening");
  };

  return (
    <footer className="border-t border-[var(--bg-paper)]/25 bg-[var(--ink-primary)] text-[var(--bg-paper)]">
      <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-20 lg:px-12">
        {/* Back-Cover Lockup */}
        <div className="flex flex-col justify-between gap-8 border-b border-[var(--bg-paper)]/20 pb-12 sm:flex-row sm:items-center">
          <div className="flex items-center gap-5 sm:gap-7">
            <span
              lang="ja"
              aria-hidden="true"
              className="font-kanji-stamp grid h-20 w-20 shrink-0 place-items-center bg-[var(--accent-vermilion)] text-5xl leading-none text-[var(--ink-on-accent)] sm:h-24 sm:w-24 sm:text-6xl"
            >
              {colophon.endSealKanji}
            </span>
            <div>
              <p className="font-display-manga text-4xl leading-[0.9] sm:text-6xl lg:text-7xl">
                {colophon.endLine}
              </p>
              <p className="mt-2 font-mono text-xs uppercase tracking-[0.16em] text-[var(--bg-paper)]/65">
                Back cover seal · Tankōbon Edition
              </p>
            </div>
          </div>

          {/* DG Vol. 01 Lockup Badge */}
          <div className="inline-flex items-center gap-3 self-start border border-[var(--bg-paper)]/30 bg-[var(--bg-paper)]/5 px-4 py-3 sm:self-center">
            <span
              style={{
                clipPath: "polygon(0 0, 100% 0, 100% 100%, 18% 100%, 0 82%)",
              }}
              className="font-display-manga grid h-10 w-10 place-items-center bg-[var(--bg-paper)] text-xl text-[var(--ink-primary)]"
            >
              DG
            </span>
            <div className="font-mono text-xs uppercase tracking-[0.14em]">
              <p className="font-bold text-[var(--bg-paper)]">
                DG {colophon.volumeLabel}
              </p>
              <p className="text-[10px] text-[var(--bg-paper)]/65">
                {colophon.author}
              </p>
            </div>
          </div>
        </div>

        {/* Multi-column Colophon Metadata Table */}
        <div className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--bg-paper)]/60">
              Author
            </p>
            <p className="mt-2 font-sans text-sm leading-relaxed text-[var(--bg-paper)]/90">
              {colophon.author}
              <br />
              {colophon.roleAndCity}
            </p>
          </div>

          <div>
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--bg-paper)]/60">
              Set in
            </p>
            <p className="mt-2 font-sans text-sm leading-relaxed text-[var(--bg-paper)]/90">
              {colophon.typefaces.join(", ")}
            </p>
          </div>

          <div>
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--bg-paper)]/60">
              Made with
            </p>
            <p className="mt-2 font-sans text-sm leading-relaxed text-[var(--bg-paper)]/90">
              Next.js, TypeScript, GSAP, Lenis and hand-written WebGL
            </p>
          </div>

          <div className="flex flex-col items-start justify-between gap-4">
            <div>
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--bg-paper)]/60">
                © {colophon.copyrightYear}
              </p>
              <p className="mt-2 font-sans text-sm text-[var(--bg-paper)]/90">
                {colophon.author}.
              </p>
            </div>

            <button
              type="button"
              onClick={handleReadAgain}
              className="group inline-flex cursor-pointer items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[var(--bg-paper)] underline decoration-[var(--accent-vermilion)] decoration-2 underline-offset-4 transition-colors hover:text-[var(--accent-vermilion)]"
            >
              <span>Read it again</span>
              <ArrowUp
                className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
