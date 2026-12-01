"use client";

import React from "react";
import { portfolioData } from "@/data/portfolio";

export function Chapter06Receipts() {
  const { chapters, receipts } = portfolioData;
  const ch06 = chapters[5];

  return (
    <section
      id="receipts"
      aria-labelledby="receipts-heading"
      className="chapter receipts on-paper z-[2]"
    >
      {/* Chapter Header */}
      <header className="chead">
        <span
          aria-hidden="true"
          data-parallax="-14"
          className="chead__ghost outline-text"
        >
          06
        </span>

        <p className="chead__eyebrow label">
          <span lang="ja" aria-hidden="true" className="jp text-base accent">
            {ch06.kanji}
          </span>
          <span aria-hidden="true">//</span>
          <span>
            Chapter {ch06.no} — {ch06.title}
          </span>
        </p>

        <h2
          id="receipts-heading"
          data-reveal="lines"
          className="chead__title display"
        >
          The <span className="accent">receipts</span>
        </h2>

        <p className="chead__sub">
          Verified credentials, hackathon results, and shipped products — each
          tied directly to the build that earned it.
        </p>
      </header>

      {/* 12-Col Thermal Serrated Receipt Grid */}
      <ul className="tickets" data-reveal-group="tickets">
        {receipts.map((receipt) => (
          <li
            key={receipt.id}
            data-reveal="fold"
            className="ticket-slot"
          >
            <article className="ticket">
              <div>
                <p className="ticket__head label">{receipt.receiptNumber}</p>

                <span
                  aria-hidden="true"
                  data-reveal="stamp"
                  className="ticket__stamp"
                >
                  RECEIVED
                </span>

                <p className="ticket__rank display">{receipt.rank}</p>

                <h3 className="ticket__event">{receipt.event}</h3>
                <p className="ticket__org label">{receipt.organizer}</p>
              </div>

              <div className="ticket__foot">
                <p>
                  <span className="mr-2 uppercase tracking-[0.12em]">
                    Built
                  </span>
                  {receipt.projectUrl ? (
                    <a
                      href={receipt.projectUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="textlink textlink--sans"
                    >
                      <span>{receipt.projectBuilt}</span>
                    </a>
                  ) : (
                    <span className="font-semibold text-[var(--ink)]">
                      {receipt.projectBuilt}
                    </span>
                  )}
                </p>

                {receipt.note && (
                  <p className="mt-1.5 font-sans text-xs text-[var(--mute)]">
                    {receipt.note}
                  </p>
                )}
              </div>
            </article>
          </li>
        ))}
      </ul>
    </section>
  );
}
