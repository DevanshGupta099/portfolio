"use client";

import React from "react";
import { portfolioData } from "@/data/portfolio";
import { cn } from "@/lib/utils";

export function Chapter03Stack() {
  const { chapters, stackLayers } = portfolioData;
  const ch03 = chapters[2];

  return (
    <section
      id="stack"
      aria-labelledby="stack-heading"
      className="chapter stack on-ink z-[2]"
    >
      {/* Chapter Header */}
      <header className="chead">
        <span
          aria-hidden="true"
          data-parallax="-14"
          className="chead__ghost outline-text"
        >
          03
        </span>

        <p className="chead__eyebrow label">
          <span lang="ja" aria-hidden="true" className="jp text-base accent">
            {ch03.kanji}
          </span>
          <span aria-hidden="true">//</span>
          <span>
            Chapter {ch03.no} — {ch03.title}
          </span>
        </p>

        <h2
          id="stack-heading"
          data-reveal="lines"
          className="chead__title display"
        >
          Every <span className="accent">layer</span>
        </h2>

        <p className="chead__sub">
          Not a wall of logos. Keep scrolling and the layers stack up: what I
          use at each level of a product, and where I have used it.
        </p>
      </header>

      {/* Edge-to-Edge Sticky Architectural Layer Deck */}
      <ol className="layers">
        {stackLayers.map((layer, index) => {
          const isFinal = index === stackLayers.length - 1;
          return (
            <li
              key={layer.number}
              style={{ "--i": index } as React.CSSProperties}
              className={cn("layer", isFinal && "layer--top on-accent")}
            >
              {/* Clean Single Strip Header (no duplicate hairline) */}
              <div className="layer__strip">
                <span className="layer__strip-left">
                  <span className="layer__badge">{layer.number}</span>
                  <span className="label">{layer.title}</span>
                </span>
                <span className="layer__hint label">{layer.subtitle}</span>
              </div>

              {/* Layer Body */}
              <div className="layer__body">
                <div>
                  <h3 className="layer__title display">{layer.title}</h3>
                  <p className="layer__sub serif">{layer.subtitle}</p>
                </div>

                <div>
                  <ul
                    aria-label={`${layer.title} tools`}
                    className="layer__tools"
                  >
                    {layer.tools.map((tool) => (
                      <li key={tool} className="layer__tool">
                        {tool}
                      </li>
                    ))}
                  </ul>

                  <p className="layer__used">
                    <span className="tag tag--line">Used in</span>
                    <span>{layer.usedIn.join(" · ")}</span>
                  </p>
                </div>
              </div>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
