import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function NotFound() {
  return (
    <main
      id="main"
      className="relative flex min-h-[calc(100svh-4rem)] flex-col items-center justify-center overflow-hidden px-5 py-16 sm:px-8"
    >
      {/* Subtle Radial Halftone Grain Background */}
      <div
        aria-hidden="true"
        className="halftone-screen pointer-events-none absolute inset-0 text-[var(--ink-primary)] opacity-15"
      />

      {/* Giant Outline 404 Watermark */}
      <span
        aria-hidden="true"
        className="font-display-manga outline-text pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[clamp(10rem,34vw,24rem)] leading-none opacity-15 select-none"
      >
        404
      </span>

      {/* Torn-Page Editorial Card */}
      <div className="relative z-10 w-full max-w-2xl drop-shadow-[0_3px_0_var(--ink-primary)]">
        <section
          aria-labelledby="not-found-heading"
          style={{
            clipPath:
              "polygon(0 0, 100% 0, 100% 94%, 94% 98%, 87% 93%, 80% 98%, 73% 94%, 66% 99%, 59% 94%, 52% 98%, 45% 93%, 38% 98%, 31% 94%, 24% 99%, 17% 94%, 10% 98%, 4% 94%, 0 98%)",
          }}
          className="border-t-[3px] border-x-[2px] border-[var(--ink-primary)] bg-[var(--bg-panel)] px-6 pt-8 pb-16 sm:px-10 sm:pt-10 sm:pb-20"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-ink)] pb-4 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[var(--ink-secondary)] sm:gap-4">
            <span className="inline-flex items-center gap-2">
              <span
                lang="ja"
                aria-hidden="true"
                className="font-kanji-stamp text-sm text-[var(--accent-vermilion)]"
              >
                欠頁
              </span>
              <span>// Missing Chapter</span>
            </span>
            <span className="bg-[var(--accent-vermilion)] px-2 py-0.5 text-[10px] font-bold text-[var(--ink-on-accent)]">
              ERR 404
            </span>
          </div>

          <p className="font-display-manga mt-6 text-6xl leading-[0.88] text-[var(--ink-primary)] sm:text-8xl">
            404
          </p>

          <h1
            id="not-found-heading"
            className="font-serif-quote mt-3 text-3xl leading-tight text-[var(--ink-primary)] sm:text-5xl"
          >
            This page was <em className="text-[var(--accent-vermilion)]">torn out.</em>
          </h1>

          <p className="mt-4 max-w-md font-sans text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-base">
            The chapter or URL you requested does not exist in Volume 01. Return
            to the cover spread to inspect the shipped builds.
          </p>

          <div className="mt-8">
            <Link
              href="/"
              data-cursor="LINK"
              style={{
                clipPath:
                  "polygon(0 0, 100% 0, calc(100% - 12px) 100%, 0 100%)",
              }}
              className="group inline-flex items-center gap-2.5 bg-[var(--ink-primary)] px-6 py-3.5 pr-8 font-sans text-xs font-extrabold uppercase tracking-[0.12em] text-[var(--bg-paper)] transition-colors hover:bg-[var(--accent-vermilion)] hover:text-[var(--ink-on-accent)]"
            >
              <span>Back to Volume 01</span>
              <ArrowRight
                aria-hidden="true"
                className="h-4 w-4 transition-transform group-hover:translate-x-1"
              />
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}
