import Link from "next/link";

export default function NotFound() {
  return (
    <main
      id="main"
      className="on-paper relative flex min-h-svh flex-col items-center justify-center overflow-hidden px-[var(--gut)] pt-[calc(var(--bar-h)+2rem)] pb-16"
    >
      {/* Subtle Radial Halftone Screen Background */}
      <div
        aria-hidden="true"
        className="halftone pointer-events-none absolute inset-0 text-[var(--ink)] opacity-15"
      />

      {/* Giant Outline 404 Watermark */}
      <span
        aria-hidden="true"
        className="display outline-text pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[clamp(10rem,34vw,24rem)] leading-none opacity-15 select-none"
      >
        404
      </span>

      {/* Torn-Page Editorial Card */}
      <div className="relative z-10 w-full max-w-2xl drop-shadow-[0_3px_0_var(--ink)]">
        <section
          aria-labelledby="not-found-heading"
          style={{
            clipPath:
              "polygon(0 0, 100% 0, 100% 94%, 94% 98%, 87% 93%, 80% 98%, 73% 94%, 66% 99%, 59% 94%, 52% 98%, 45% 93%, 38% 98%, 31% 94%, 24% 99%, 17% 94%, 10% 98%, 4% 94%, 0 98%)",
          }}
          className="border-t-[3px] border-x-[3px] border-[var(--ink)] bg-[var(--paper)] px-6 pt-8 pb-16 sm:px-10 sm:pt-10 sm:pb-20"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-dashed border-[var(--ink)] pb-4">
            <span className="label inline-flex items-center gap-2 text-[var(--mute)]">
              <span
                lang="ja"
                aria-hidden="true"
                className="jp text-base text-[var(--accent)]"
              >
                欠頁
              </span>
              <span>// Missing Chapter</span>
            </span>
            <span className="tag tag--accent">ERR 404</span>
          </div>

          <p className="display mt-6 text-6xl leading-[0.88] text-[var(--ink)] sm:text-8xl">
            404
          </p>

          <h1
            id="not-found-heading"
            className="serif mt-3 text-3xl leading-tight text-[var(--ink)] sm:text-5xl"
          >
            This page was <em className="accent italic">torn out.</em>
          </h1>

          <p className="mt-4 max-w-md text-[var(--ink)]">
            The chapter or URL you requested does not exist in Volume 01. Return
            to the cover spread to inspect the shipped builds.
          </p>

          <div className="mt-8">
            <Link href="/" data-magnetic="true" className="btn">
              <span>Back to Volume 01</span>
              <span aria-hidden="true" className="btn__arrow">
                →
              </span>
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}
