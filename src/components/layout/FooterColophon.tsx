"use client";

import React, { useState } from "react";
import { ArrowUp } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { useLenis } from "@/components/core/LenisProvider";
import { useMotion } from "@/components/core/MotionContext";

const RESTING_TILT = { rx: -12, ry: 22 };

export function FooterColophon() {
  const { scrollTo } = useLenis();
  const { motionEnabled } = useMotion();
  const { colophon } = portfolioData.contact;
  const [tilt, setTilt] = useState(RESTING_TILT);
  const [isHovering, setIsHovering] = useState(false);

  const handleReadAgain = () => {
    scrollTo(0);
    if (window.location.pathname === "/") {
      window.history.replaceState(null, "", "#opening");
    }
  };

  const handleBookPointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (!motionEnabled) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    setIsHovering(true);
    setTilt({
      rx: Math.max(-28, Math.min(8, RESTING_TILT.rx - ny * 16)),
      ry: Math.max(-18, Math.min(54, RESTING_TILT.ry + nx * 32)),
    });
  };

  const handleBookPointerLeave = () => {
    setIsHovering(false);
    setTilt(RESTING_TILT);
  };

  return (
    <footer className="relative overflow-x-clip border-t border-[var(--bg-paper)]/25 bg-[var(--ink-primary)] text-[var(--bg-paper)]">
      <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-20 lg:px-12">
        {/* Back-Cover Lockup + Interactive 3D 6-Face Tankobon Volume */}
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

          {/* Interactive 3D 6-Face Tankōbon Manga Book */}
          <button
            type="button"
            onClick={handleReadAgain}
            onPointerMove={handleBookPointerMove}
            onPointerLeave={handleBookPointerLeave}
            data-cursor="LINK"
            aria-label={`DG ${colophon.volumeLabel} Tankōbon volume — click to return to top`}
            style={{ perspective: "900px" }}
            className="group/book relative grid h-[176px] w-[154px] shrink-0 cursor-pointer place-items-center self-start focus-visible:outline-offset-4 sm:self-center"
          >
            <span
              style={{
                width: "112px",
                height: "154px",
                transformStyle: "preserve-3d",
                transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
                transition:
                  isHovering && motionEnabled
                    ? "transform 90ms linear"
                    : "transform 420ms var(--ease-slam)",
              }}
              className="relative block"
            >
              {/* 1. Front Cover (+Z) */}
              <span
                style={{
                  transform: "translateZ(13px)",
                  backfaceVisibility: "hidden",
                }}
                className="absolute inset-0 flex flex-col justify-between border border-[#111111] bg-[var(--bg-paper)] p-2.5 text-[var(--ink-primary)] shadow-lg"
              >
                <span className="flex items-center justify-between border-b border-[var(--ink-primary)]/25 pb-1 font-mono text-[8px] font-bold uppercase tracking-[0.12em]">
                  <span>DG {colophon.volumeLabel}</span>
                  <span className="text-[var(--accent-vermilion)]">2026</span>
                </span>

                <span className="my-auto flex flex-col items-start gap-1">
                  <span
                    style={{
                      clipPath:
                        "polygon(0 0, 100% 0, 100% 100%, 18% 100%, 0 82%)",
                    }}
                    className="font-display-manga grid h-9 w-9 place-items-center bg-[var(--ink-primary)] text-lg leading-none text-[var(--bg-paper)]"
                  >
                    DG
                  </span>
                  <span className="font-display-manga text-base leading-[0.95] tracking-tight">
                    {colophon.author}
                  </span>
                </span>

                <span className="flex items-end justify-between border-t border-[var(--ink-primary)]/20 pt-1">
                  <span className="font-mono text-[7px] uppercase tracking-[0.12em] text-[var(--ink-secondary)]">
                    Edition
                  </span>
                  <span
                    lang="ja"
                    className="font-kanji-stamp grid h-5 w-5 place-items-center bg-[var(--accent-vermilion)] text-[11px] leading-none text-[var(--ink-on-accent)]"
                  >
                    {colophon.endSealKanji}
                  </span>
                </span>
              </span>

              {/* 2. Back Cover (-Z) */}
              <span
                aria-hidden="true"
                style={{
                  transform: "rotateY(180deg) translateZ(13px)",
                  backfaceVisibility: "hidden",
                }}
                className="absolute inset-0 flex flex-col justify-between border border-[#F4F1EA]/30 bg-[#181817] p-2.5 text-[#F4F1EA]"
              >
                <span className="font-mono text-[7.5px] uppercase tracking-[0.14em] text-[#F4F1EA]/65">
                  Tankōbon Back
                </span>
                <span className="font-display-manga text-lg leading-none text-[var(--accent-vermilion)]">
                  {colophon.endLine}
                </span>
                <span className="flex gap-0.5 opacity-60">
                  <span className="h-3 w-1 bg-[#F4F1EA]" />
                  <span className="h-3 w-0.5 bg-[#F4F1EA]" />
                  <span className="h-3 w-1.5 bg-[#F4F1EA]" />
                  <span className="h-3 w-0.5 bg-[#F4F1EA]" />
                  <span className="h-3 w-1 bg-[#F4F1EA]" />
                </span>
              </span>

              {/* 3. Printed Left Spine (-X) */}
              <span
                aria-hidden="true"
                style={{
                  width: "26px",
                  height: "154px",
                  left: "50%",
                  marginLeft: "-13px",
                  transform: "rotateY(-90deg) translateZ(56px)",
                  backfaceVisibility: "hidden",
                }}
                className="absolute top-0 flex flex-col items-center justify-between border border-[#111111] bg-[var(--accent-vermilion)] py-2 text-[var(--ink-on-accent)]"
              >
                <span className="font-mono text-[7px] font-bold tracking-wider">
                  DG
                </span>
                <span
                  style={{ writingMode: "vertical-rl" }}
                  className="font-mono rotate-180 text-[8px] font-bold uppercase tracking-[0.16em]"
                >
                  {colophon.volumeLabel}
                </span>
                <span lang="ja" className="font-kanji-stamp text-[10px]">
                  {colophon.endSealKanji}
                </span>
              </span>

              {/* 4. Cream Textured Fore-Edge Page Block (+X) */}
              <span
                aria-hidden="true"
                style={{
                  width: "26px",
                  height: "152px",
                  left: "50%",
                  top: "1px",
                  marginLeft: "-13px",
                  transform: "rotateY(90deg) translateZ(55px)",
                  backfaceVisibility: "hidden",
                  backgroundImage:
                    "repeating-linear-gradient(to right, #FAF5E8 0px, #FAF5E8 2px, #D7CEB8 2px, #D7CEB8 3px)",
                }}
                className="absolute border-y border-[#111111]/40"
              />

              {/* 5. Cream Textured Top Page-Edge Block (-Y) */}
              <span
                aria-hidden="true"
                style={{
                  width: "110px",
                  height: "26px",
                  left: "1px",
                  top: "50%",
                  marginTop: "-13px",
                  transform: "rotateX(90deg) translateZ(76px)",
                  backfaceVisibility: "hidden",
                  backgroundImage:
                    "repeating-linear-gradient(to bottom, #FAF5E8 0px, #FAF5E8 2px, #D7CEB8 2px, #D7CEB8 3px)",
                }}
                className="absolute border-x border-[#111111]/40"
              />

              {/* 6. Cream Textured Bottom Page-Edge Block (+Y) */}
              <span
                aria-hidden="true"
                style={{
                  width: "110px",
                  height: "26px",
                  left: "1px",
                  top: "50%",
                  marginTop: "-13px",
                  transform: "rotateX(-90deg) translateZ(76px)",
                  backfaceVisibility: "hidden",
                  backgroundImage:
                    "repeating-linear-gradient(to bottom, #FAF5E8 0px, #FAF5E8 2px, #D7CEB8 2px, #D7CEB8 3px)",
                }}
                className="absolute border-x border-[#111111]/40"
              />
            </span>
          </button>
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
              data-cursor="LINK"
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
