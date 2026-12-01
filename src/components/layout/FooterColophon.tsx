"use client";

import React from "react";
import { portfolioData } from "@/data/portfolio";
import { useLenis } from "@/components/core/LenisProvider";

export function FooterColophon() {
  const { scrollTo } = useLenis();
  const { hero, contact } = portfolioData;
  const { colophon } = contact;

  const handleReadAgain = () => {
    scrollTo(0);
    if (window.location.pathname === "/") {
      window.history.replaceState(null, "", "#opening");
    }
  };

  return (
    <footer className="credits on-ink">
      <div className="credits__top">
        <div className="credits__lockup">
          <span lang="ja" aria-hidden="true" className="credits__seal jp">
            {colophon.endSealKanji}
          </span>
          <p className="credits__end display">{colophon.endLine}</p>
        </div>

        {/* Interactive 6-Face 3D Tankobon Volume Book */}
        <button
          type="button"
          onClick={handleReadAgain}
          aria-label={`DG ${colophon.volumeLabel} — back to top`}
          className="volume"
        >
          <span className="volume__lean">
            <span className="volume__body">
              {/* 1. Front Cover */}
              <span className="volume__face volume__front">
                <span className="relative z-10 flex items-center justify-between font-mono text-[9px] font-bold uppercase tracking-[0.14em]">
                  <span className="bg-[var(--ink)] px-1.5 py-0.5 text-[var(--paper)]">
                    DG
                  </span>
                  <span className="text-[var(--mute)]">
                    {colophon.volumeLabel}
                  </span>
                </span>

                <img
                  src="/art/hero-character.webp"
                  alt=""
                  aria-hidden="true"
                  width={2200}
                  height={1505}
                  loading="lazy"
                  className="volume__front-art"
                />

                <span className="relative z-10 mt-auto">
                  <span className="display block text-[clamp(1.35rem,2.4vw,2.15rem)] leading-[0.88] text-[var(--ink)]">
                    {hero.firstName}
                  </span>
                  <span className="display block text-[clamp(1.35rem,2.4vw,2.15rem)] leading-[0.88] text-[var(--accent)]">
                    {hero.lastName}
                  </span>
                  <span className="mt-1 block font-mono text-[7.5px] font-semibold uppercase tracking-[0.14em] text-[var(--mute)]">
                    Full-Stack &amp; AI Engineer
                  </span>
                </span>
              </span>

              {/* 2. Back Cover */}
              <span aria-hidden="true" className="volume__face volume__back">
                <span
                  lang="ja"
                  className="jp grid h-12 w-12 place-items-center bg-[var(--accent)] text-2xl text-[var(--on-accent)]"
                >
                  {colophon.endSealKanji}
                </span>
                <span className="font-mono text-[8px] uppercase tracking-[0.18em] text-[var(--paper)]/70">
                  {colophon.volumeLabel} · {colophon.copyrightYear}
                </span>
              </span>

              {/* 3. Crimson Spine */}
              <span aria-hidden="true" className="volume__face volume__spine">
                <span className="font-mono text-[7.5px] font-bold tracking-wider">
                  DG
                </span>
                <span
                  style={{ writingMode: "vertical-rl" }}
                  className="display text-[11px] tracking-wider uppercase"
                >
                  {colophon.author} · {colophon.volumeLabel}
                </span>
                <span lang="ja" className="jp text-[10px]">
                  {colophon.endSealKanji}
                </span>
              </span>

              {/* 4. Striated Fore-Edge */}
              <span aria-hidden="true" className="volume__face volume__fore" />

              {/* 5. Striated Head Edge */}
              <span aria-hidden="true" className="volume__face volume__head" />

              {/* 6. Striated Tail Edge */}
              <span aria-hidden="true" className="volume__face volume__tail" />
            </span>
          </span>
        </button>
      </div>

      {/* 4-Column Colophon Metadata */}
      <div className="credits__cols">
        <div>
          <p className="credits__col-label label">Author</p>
          <p className="credits__col-text">
            {colophon.author}
            <br />
            {colophon.roleAndCity}
          </p>
        </div>

        <div>
          <p className="credits__col-label label">Set in</p>
          <p className="credits__col-text">{colophon.typefaces.join(", ")}</p>
        </div>

        <div>
          <p className="credits__col-label label">Made with</p>
          <p className="credits__col-text">
            Next.js, TypeScript, GSAP, Lenis and hand-written WebGL
          </p>
        </div>

        <div className="flex flex-col items-start justify-between gap-4">
          <div>
            <p className="credits__col-label label">
              © {colophon.copyrightYear}
            </p>
            <p className="credits__col-text">{colophon.author}.</p>
          </div>

          <button
            type="button"
            onClick={handleReadAgain}
            className="textlink"
          >
            <span>Read it again</span>
            <span aria-hidden="true">↑</span>
          </button>
        </div>
      </div>
    </footer>
  );
}
