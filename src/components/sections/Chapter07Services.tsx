"use client";

import React from "react";
import { portfolioData } from "@/data/portfolio";
import { useLenis } from "@/components/core/LenisProvider";
import type { InquiryServiceCategory } from "@/components/ui/InquiryModal";

const SERVICE_CATEGORY_MAP: Record<string, InquiryServiceCategory> = {
  "01": "Full stack build",
  "02": "AI integration",
  "03": "APIs & DevOps",
  "04": "MVP sprint",
};

export interface Chapter07ServicesProps {
  onStartProject?: (service?: InquiryServiceCategory) => void;
}

export function Chapter07Services({ onStartProject }: Chapter07ServicesProps) {
  const { scrollTo } = useLenis();
  const { chapters, services } = portfolioData;
  const ch07 = chapters[6];

  const handleStartProject = (service?: InquiryServiceCategory) => {
    if (onStartProject) {
      onStartProject(service);
      return;
    }
    const event = new CustomEvent("dg:open-inquiry", {
      cancelable: true,
      detail: { service },
    });
    const notHandled = window.dispatchEvent(event);
    if (notHandled) {
      scrollTo("#contact");
      window.history.replaceState(null, "", "#contact");
    }
  };

  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="chapter services on-accent z-[2]"
    >
      {/* Right-Bleeding Multiply Manga Aura Silhouette with Smooth Vertical Fade Mask */}
      <div className="services__art" aria-hidden="true" data-parallax="7">
        <img
          src="/art/services-aura-char.webp"
          alt=""
          width={2200}
          height={1505}
          decoding="async"
          className="aspect-[2200/1505]"
        />
      </div>

      {/* Chapter Header */}
      <header className="chead z-[2]">
        <span
          aria-hidden="true"
          data-parallax="-14"
          className="chead__ghost outline-text"
        >
          07
        </span>

        <p className="chead__eyebrow label">
          <span lang="ja" aria-hidden="true" className="jp text-base">
            {ch07.kanji}
          </span>
          <span aria-hidden="true">//</span>
          <span>
            Chapter {ch07.no} — {ch07.title}
          </span>
        </p>

        <h2
          id="services-heading"
          data-reveal="lines"
          className="chead__title display"
        >
          For hire
        </h2>

        <p className="chead__sub">
          I take freelance and engineering builds. These are the four things I
          do best, each backed by something already shipped.
        </p>
      </header>

      {/* 4 Bold 3px-Ruled Service Rows */}
      <ol className="svc">
        {services.map((service) => {
          const mappedCategory =
            SERVICE_CATEGORY_MAP[service.number] ?? "Full stack build";

          return (
            <li
              key={service.number}
              onClick={() => handleStartProject(mappedCategory)}
              className="svc__row cursor-pointer"
            >
              <span className="svc__no">{service.number}</span>
              <h3 className="svc__title display">{service.title}</h3>
              <div>
                <p className="svc__desc">{service.description}</p>
                <p className="svc__proof">
                  <span className="tag">Proof</span>
                  <span>{service.proof.join(" · ")}</span>
                </p>
              </div>
            </li>
          );
        })}
      </ol>

      <div className="services__cta">
        <button
          type="button"
          onClick={() => handleStartProject("Full stack build")}
          data-magnetic="true"
          className="btn"
        >
          <span>Start a project</span>
          <span aria-hidden="true" className="btn__arrow">
            →
          </span>
        </button>
      </div>
    </section>
  );
}
