"use client";

import React from "react";
import { portfolioData } from "@/data/portfolio";
import { cn } from "@/lib/utils";

const QUOTE_HIGHLIGHT = "clean UX meets resilient architecture";

function renderHighlightedQuote(quote: string) {
  const idx = quote.indexOf(QUOTE_HIGHLIGHT);
  if (idx === -1) return quote;
  return (
    <>
      {quote.slice(0, idx)}
      <em className="accent italic">{QUOTE_HIGHLIGHT}</em>
      {quote.slice(idx + QUOTE_HIGHLIGHT.length)}
    </>
  );
}

const PANEL_ART: Record<
  string,
  { src: string; width: number; height: number; zoom: string; alt: string }
> = {
  place: {
    src: "/art/story-cliff.webp",
    width: 2200,
    height: 1505,
    zoom: "1.14",
    alt: "Silhouette standing on a cliff overlooking a city skyline under dramatic manga clouds",
  },
  build: {
    src: "/art/story-dash.webp",
    width: 1200,
    height: 896,
    zoom: "1.18",
    alt: "Manga silhouette sprinting forward through diagonal speed-lines",
  },
  now: {
    src: "/art/story-desk.webp",
    width: 896,
    height: 1200,
    zoom: "1.14",
    alt: "Focused manga developer working at a glowing laptop desk",
  },
  motto: {
    src: "/art/story-field.webp",
    width: 1200,
    height: 896,
    zoom: "1.16",
    alt: "Windswept silhouette standing across a dark ink horizon with manga speed-lines",
  },
};

export function Chapter04Story() {
  const { chapters, storyBeats, offThePagePhotos } = portfolioData;
  const ch04 = chapters[3];

  return (
    <section
      id="story"
      aria-labelledby="story-heading"
      className="chapter story on-paper z-[2]"
    >
      {/* Chapter Header */}
      <header className="chead">
        <span
          aria-hidden="true"
          data-parallax="-14"
          className="chead__ghost outline-text"
        >
          04
        </span>

        <p className="chead__eyebrow label">
          <span lang="ja" aria-hidden="true" className="jp text-base accent">
            {ch04.kanji}
          </span>
          <span aria-hidden="true">//</span>
          <span>
            Chapter {ch04.no} — {ch04.title}
          </span>
        </p>

        <h2
          id="story-heading"
          data-reveal="lines"
          className="chead__title display"
        >
          The <span className="accent">author</span>
        </h2>
      </header>

      {/* 5-Panel Asymmetric Manga Comic Spread (5+7 / 4+3+5) */}
      <div className="spage">
        {storyBeats.map((beat) => {
          const isQuote = beat.kind === "quote";
          const isMotto = beat.kind === "motto";
          const art = PANEL_ART[beat.kind];

          return (
            <article
              key={beat.number}
              data-reveal="clip"
              className={cn(
                "spanel",
                `spanel--${beat.number}`,
                isQuote && "spanel--quote",
                isMotto && "spanel--motto on-ink"
              )}
            >
              <span className="spanel__no" aria-hidden="true">
                {beat.number}
              </span>

              {art && (
                <img
                  src={art.src}
                  alt={art.alt}
                  width={art.width}
                  height={art.height}
                  loading="lazy"
                  data-zoom={art.zoom}
                  className="spanel__art"
                />
              )}

              {isQuote && (
                <>
                  <span aria-hidden="true" className="spanel__tone halftone" />
                  <blockquote className="relative z-10 m-0">
                    <p className="spanel__quote-text serif">
                      {renderHighlightedQuote(beat.body)}
                    </p>
                  </blockquote>
                  {beat.secondary && (
                    <p className="spanel__quote-sub">{beat.secondary}</p>
                  )}
                </>
              )}

              {!isQuote && !isMotto && (
                <div className="spanel__cap">
                  {beat.heading && (
                    <h3 className="spanel__cap-title display">
                      <span>{beat.heading}</span>
                      {beat.isLive && (
                        <span aria-hidden="true" className="status-dot" />
                      )}
                    </h3>
                  )}
                  <p className="spanel__cap-body">{beat.body}</p>
                </div>
              )}

              {isMotto && (
                <p className="spanel__motto display">
                  Shipping{" "}
                  <span aria-hidden="true" className="accent">
                    &gt;
                  </span>
                  <span className="sr-only"> over </span>
                  <br />
                  scrolling
                </p>
              )}
            </article>
          );
        })}
      </div>

      {/* Off The Page — 4-Card Tilted Polaroid Strip with 3D Card-Deal Reveal */}
      <div className="snaps-wrap">
        <h3 className="label text-[var(--mute)]">Off the page</h3>

        <ul className="snaps" data-reveal-group="deal">
          {offThePagePhotos.map((photo) => (
            <li key={photo.id} data-reveal="deal" className="snap">
              <figure className="m-0">
                <div className="snap__frame">
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    width={640}
                    height={800}
                    loading="lazy"
                    className="snap__img"
                  />
                </div>
                <figcaption className="snap__cap">{photo.caption}</figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
