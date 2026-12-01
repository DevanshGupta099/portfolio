"use client";

import React from "react";

const SEGMENTS = [
  { text: "FULL STACK", accent: false },
  { text: "NO FLUFF", accent: false },
  { text: "REAL SHIP", accent: false },
  { text: "SHIPPING > SCROLLING", accent: true },
];

export function IntermissionBand() {
  return (
    <section
      aria-label="Engineering thesis intermission"
      className="statement on-ink z-[2]"
    >
      {/* Full-Bleed Manga Eyes Cut with Stepped Slit Reveal, Warm Paper Multiply & Animated Speed-Lines */}
      <div className="statement__cut" data-reveal="slit">
        <img
          src="/art/intermission-eyes.webp"
          alt=""
          aria-hidden="true"
          width={2200}
          height={943}
          loading="lazy"
          data-zoom="1.16"
          className="statement__img"
        />
        <span aria-hidden="true" className="statement__lines" />
      </div>

      {/* Giant Scroll-Scrubbed Single-Line Display Strip with Per-Span Ink-Fill Sweep */}
      <div className="statement__strip">
        <p
          className="statement__text"
          data-scrub-x="-52"
          data-inkfill="true"
        >
          {SEGMENTS.map((seg, idx) => (
            <React.Fragment key={seg.text}>
              <span
                className={
                  seg.accent
                    ? "statement__span statement__span--accent"
                    : "statement__span"
                }
              >
                {seg.text}
              </span>
              {idx < SEGMENTS.length - 1 && (
                <span aria-hidden="true" className="statement__star">
                  ✦
                </span>
              )}
            </React.Fragment>
          ))}
        </p>
      </div>
    </section>
  );
}
