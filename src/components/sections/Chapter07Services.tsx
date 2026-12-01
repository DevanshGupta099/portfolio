"use client";

import React, { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowRight } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { useMotion } from "@/components/core/MotionContext";
import { useLenis } from "@/components/core/LenisProvider";
import type { InquiryServiceCategory } from "@/components/ui/InquiryModal";

gsap.registerPlugin(ScrollTrigger, useGSAP);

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
  const sectionRef = useRef<HTMLElement | null>(null);
  const { motionEnabled } = useMotion();
  const { scrollTo } = useLenis();
  const { chapters, services } = portfolioData;
  const ch07 = chapters[6];

  useGSAP(
    () => {
      if (!motionEnabled) {
        gsap.set([".service-card", ".services-aura"], {
          clearProps: "all",
        });
        return;
      }

      gsap.fromTo(
        ".services-aura",
        { yPercent: -10 },
        {
          yPercent: 10,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        }
      );

      gsap.fromTo(
        ".service-card",
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.5,
          stagger: 0.083,
          ease: "power4.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: ".services-grid",
            start: "top 86%",
            once: true,
          },
        }
      );
    },
    { scope: sectionRef, dependencies: [motionEnabled], revertOnUpdate: true }
  );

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
      ref={sectionRef}
      aria-labelledby="services-heading"
      className="relative overflow-hidden border-b border-[var(--ink-primary)] bg-[var(--accent-vermilion)] text-[var(--ink-on-accent)]"
    >
      {/* Subtle Monochrome Radial Manga Speed-Line Parallax Aura */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <img
          src="/art/services-aura.webp"
          alt=""
          loading="lazy"
          className="services-aura absolute -inset-y-[14%] inset-x-0 h-[128%] w-full object-cover opacity-[0.22] mix-blend-multiply select-none"
        />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-5 pt-20 pb-20 sm:px-8 sm:pt-28 sm:pb-28 lg:px-12">
        {/* Chapter Header */}
        <header className="relative mb-12 sm:mb-16">
          <span
            aria-hidden="true"
            className="font-display-manga pointer-events-none absolute -top-8 right-0 text-[7.5rem] leading-none text-transparent opacity-20 select-none sm:text-[13rem] lg:text-[17rem]"
            style={{ WebkitTextStroke: "1.5px var(--ink-on-accent)" }}
          >
            07
          </span>

          <p className="font-label-mono flex flex-wrap items-baseline gap-2.5 text-[var(--ink-on-accent)]/85">
            <span
              lang="ja"
              aria-hidden="true"
              className="font-kanji-stamp text-base text-[var(--ink-on-accent)]"
            >
              {ch07.kanji}
            </span>
            <span aria-hidden="true">//</span>
            <span>
              Chapter {ch07.no} — {ch07.title}
            </span>
          </p>

          <h2
            id="services-heading"
            className="font-display-manga mt-3 text-5xl leading-[0.9] sm:text-7xl lg:text-8xl"
          >
            For hire
          </h2>

          <p className="mt-4 max-w-xl font-sans text-base leading-relaxed text-[var(--ink-on-accent)]/90">
            Four engineering capabilities I execute end to end — each backed by
            production systems already shipped.
          </p>
        </header>

        {/* 2x2 Bordered Capability Grid */}
        <ol className="services-grid grid grid-cols-1 gap-px border border-[#111111] bg-[#111111] md:grid-cols-2">
          {services.map((service) => {
            const mappedCategory =
              SERVICE_CATEGORY_MAP[service.number] ?? "Full stack build";

            return (
              <li
                key={service.number}
                className="service-card flex flex-col justify-between bg-[var(--bg-panel)] p-6 text-[var(--ink-primary)] sm:p-8"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="bg-[var(--ink-primary)] px-2.5 py-0.5 font-mono text-xs font-bold text-[var(--bg-paper)]">
                      {service.number}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleStartProject(mappedCategory)}
                      className="inline-flex cursor-pointer items-center gap-1 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--accent-vermilion)] underline underline-offset-4 transition-colors hover:text-[var(--ink-primary)]"
                    >
                      <span>Select track</span>
                      <ArrowRight className="h-3 w-3" aria-hidden="true" />
                    </button>
                  </div>

                  <h3 className="font-display-manga mt-5 text-4xl leading-[0.94] sm:text-5xl">
                    {service.title}
                  </h3>

                  <p className="mt-3 font-sans text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-base">
                    {service.description}
                  </p>
                </div>

                <p className="mt-6 flex flex-wrap items-center gap-2 border-t border-[var(--border-ink)] pt-4 font-mono text-xs uppercase tracking-[0.08em] text-[var(--ink-primary)]">
                  <span className="bg-[var(--ink-primary)] px-2 py-0.5 text-[10px] font-bold text-[var(--bg-paper)]">
                    Proof
                  </span>
                  <span>{service.proof.join(" · ")}</span>
                </p>
              </li>
            );
          })}
        </ol>

        {/* Bottom CTA */}
        <div className="mt-10 flex flex-wrap items-center justify-between gap-4">
          <p className="font-serif-quote text-2xl italic text-[var(--ink-on-accent)] sm:text-3xl">
            Have an architecture, AI workflow, or product sprint in mind?
          </p>

          <button
            type="button"
            onClick={() => handleStartProject("Full stack build")}
            style={{
              clipPath:
                "polygon(0 0, 100% 0, calc(100% - 12px) 100%, 0 100%)",
            }}
            className="group inline-flex cursor-pointer items-center gap-2.5 bg-[#111111] px-6 py-3.5 pr-8 font-sans text-xs font-extrabold uppercase tracking-[0.12em] text-[#F4F1EA] transition-colors hover:bg-[#FAF8F3] hover:text-[#111111]"
          >
            <span>Start a project</span>
            <ArrowRight
              aria-hidden="true"
              className="h-4 w-4 transition-transform group-hover:translate-x-1"
            />
          </button>
        </div>
      </div>
    </section>
  );
}
