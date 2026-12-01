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
        gsap.set([".service-row", ".services-aura"], {
          clearProps: "all",
        });
        return;
      }

      gsap.fromTo(
        ".services-aura",
        { yPercent: -6 },
        {
          yPercent: 6,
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
        ".service-row",
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.5,
          stagger: 0.083,
          ease: "power4.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: ".services-list",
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
      className="relative overflow-x-clip border-b border-[var(--ink-primary)] bg-[var(--accent-vermilion)] text-[var(--ink-on-accent)]"
    >
      <div className="mx-auto max-w-7xl px-5 pt-24 pb-20 sm:px-8 sm:pt-32 sm:pb-28 lg:px-12">
        {/* Top Header Split: Left Intro + Right mix-blend-multiply Aura Character over Translucent 07 */}
        <header className="relative mb-14 grid items-center gap-8 sm:mb-16 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-6">
            <p className="font-label-mono flex flex-wrap items-baseline gap-2.5 text-[var(--ink-on-accent)]/85">
              <span
                lang="ja"
                aria-hidden="true"
                className="font-kanji-stamp text-base text-white"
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
              className="font-display mt-3 text-6xl leading-[0.88] tracking-tight uppercase text-white sm:text-8xl lg:text-[7rem]"
            >
              For hire
            </h2>

            <p className="mt-5 max-w-lg font-sans text-base leading-relaxed text-[var(--ink-on-accent)]/90 sm:text-lg">
              Four engineering capabilities I execute end to end — each backed
              by production systems already shipped.
            </p>
          </div>

          <div className="relative flex items-center justify-center lg:col-span-6">
            <span
              aria-hidden="true"
              className="font-display-manga pointer-events-none absolute -top-6 right-0 text-[8.5rem] leading-none text-transparent opacity-25 select-none sm:text-[13rem] lg:text-[16rem]"
              style={{ WebkitTextStroke: "2px rgba(255, 255, 255, 0.85)" }}
            >
              07
            </span>

            <div className="relative w-full max-w-[34rem] overflow-hidden">
              <img
                src="/art/services-aura-char.webp"
                alt="Monochrome manga silhouette surrounded by swirling ink aura"
                loading="lazy"
                style={{
                  maskImage:
                    "radial-gradient(ellipse 92% 90% at 50% 50%, #000 72%, transparent 100%)",
                  WebkitMaskImage:
                    "radial-gradient(ellipse 92% 90% at 50% 50%, #000 72%, transparent 100%)",
                }}
                className="services-aura block h-auto w-full object-contain mix-blend-multiply select-none"
              />
            </div>
          </div>
        </header>

        {/* 4 Full-Width Horizontal Editorial Rows */}
        <ol className="services-list border-t border-[rgba(10,10,10,0.35)]">
          {services.map((service) => {
            const mappedCategory =
              SERVICE_CATEGORY_MAP[service.number] ?? "Full stack build";

            return (
              <li
                key={service.number}
                className="service-row grid gap-5 border-b border-[rgba(10,10,10,0.35)] py-7 sm:py-9 lg:grid-cols-12 lg:items-center lg:gap-10"
              >
                {/* Left: Index + Giant White Anton Title */}
                <div className="flex items-baseline gap-4 sm:gap-5 lg:col-span-6">
                  <span className="font-mono text-xs font-bold tracking-[0.14em] text-[#0A0A0A]/75">
                    {service.number}
                  </span>
                  <h3 className="font-display text-4xl leading-[0.94] tracking-tight uppercase text-white sm:text-6xl">
                    {service.title}
                  </h3>
                </div>

                {/* Right: Light Copy + Bordered PROOF Chip + Select Track */}
                <div className="flex flex-col gap-4 lg:col-span-6">
                  <p className="font-sans text-sm leading-relaxed text-[var(--ink-on-accent)]/90 sm:text-base">
                    {service.description}
                  </p>

                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <p className="flex flex-wrap items-center gap-2 font-mono text-xs uppercase tracking-[0.08em] text-white/90">
                      <span className="border border-white/60 px-2 py-0.5 text-[10px] font-bold text-white">
                        Proof
                      </span>
                      <span>{service.proof.join(" · ")}</span>
                    </p>

                    <button
                      type="button"
                      onClick={() => handleStartProject(mappedCategory)}
                      className="group inline-flex cursor-pointer items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-white underline decoration-white/50 underline-offset-4 transition-colors hover:text-[#0A0A0A] hover:decoration-[#0A0A0A]"
                    >
                      <span>Select track</span>
                      <ArrowRight
                        className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </button>
                  </div>
                </div>
              </li>
            );
          })}
        </ol>

        {/* Bottom CTA */}
        <div className="mt-10 flex flex-wrap items-center justify-between gap-5 sm:mt-12">
          <p className="font-serif-quote text-2xl italic text-white sm:text-3xl">
            Have an architecture, AI workflow, or product sprint in mind?
          </p>

          <button
            type="button"
            onClick={() => handleStartProject("Full stack build")}
            style={{
              clipPath:
                "polygon(0 0, 100% 0, calc(100% - 12px) 100%, 0 100%)",
            }}
            className="group inline-flex cursor-pointer items-center gap-2.5 bg-[#0A0A0A] px-6 py-3.5 pr-8 font-sans text-xs font-extrabold uppercase tracking-[0.12em] text-[#F4F1EA] transition-colors hover:bg-[#FAF8F3] hover:text-[#0A0A0A]"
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
