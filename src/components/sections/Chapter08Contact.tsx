"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowRight, ArrowUpRight, Check, Copy } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { useMotion } from "@/components/core/MotionContext";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export interface Chapter08ContactProps {
  onStartProject?: () => void;
}

export function Chapter08Contact({ onStartProject }: Chapter08ContactProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const copyTimerRef = useRef<number | null>(null);
  const [copyStatus, setCopyStatus] = useState<"idle" | "copied" | "failed">(
    "idle"
  );

  const { motionEnabled } = useMotion();
  const { chapters, contact } = portfolioData;
  const ch08 = chapters[7];

  const [emailUser, emailDomain] = contact.email.split("@");

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  useGSAP(
    () => {
      if (!motionEnabled) {
        gsap.set(".contact-reveal", { clearProps: "all", opacity: 1, y: 0 });
        return;
      }

      gsap.fromTo(
        ".contact-reveal",
        { y: 22, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.55,
          stagger: 0.08,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 82%",
            once: true,
          },
        }
      );
    },
    { scope: sectionRef, dependencies: [motionEnabled], revertOnUpdate: true }
  );

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopyStatus("copied");
    } catch {
      setCopyStatus("failed");
    }

    if (copyTimerRef.current) {
      window.clearTimeout(copyTimerRef.current);
    }
    copyTimerRef.current = window.setTimeout(() => {
      setCopyStatus("idle");
    }, 2000);
  };

  const handleStartProject = () => {
    if (onStartProject) {
      onStartProject();
      return;
    }
    window.dispatchEvent(new CustomEvent("dg:open-inquiry", { cancelable: true }));
  };

  const socialLinks = [
    {
      label: "GitHub",
      handle: contact.githubHandle,
      href: contact.githubUrl,
    },
    {
      label: "LinkedIn",
      handle: contact.linkedinHandle,
      href: contact.linkedinUrl,
    },
    {
      label: contact.instagramUrl ? "Instagram" : "LeetCode",
      handle: contact.instagramHandle ?? contact.leetcodeHandle,
      href: contact.instagramUrl ?? contact.leetcodeUrl,
    },
  ];

  return (
    <section
      id="contact"
      ref={sectionRef}
      aria-labelledby="contact-heading"
      className="relative overflow-x-clip bg-[var(--ink-primary)] text-[var(--bg-paper)]"
    >
      {/* Subtle radial halftone corner accent */}
      <div
        aria-hidden="true"
        className="halftone-screen pointer-events-none absolute -top-12 -right-12 h-80 w-80 text-[var(--bg-paper)]"
        style={{
          maskImage:
            "radial-gradient(closest-side, #000 10%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(closest-side, #000 10%, transparent 100%)",
        }}
      />

      <div className="mx-auto max-w-7xl px-5 pt-20 pb-16 sm:px-8 sm:pt-28 sm:pb-24 lg:px-12">
        {/* Chapter Header */}
        <header className="relative mb-12 sm:mb-16">
          <span
            aria-hidden="true"
            className="font-display-manga pointer-events-none absolute -top-8 right-0 text-[7.5rem] leading-none text-transparent opacity-15 select-none sm:text-[13rem] lg:text-[17rem]"
            style={{ WebkitTextStroke: "1.5px var(--bg-paper)" }}
          >
            08
          </span>

          <p className="font-label-mono flex flex-wrap items-baseline gap-2.5 text-[var(--bg-paper)]/70">
            <span
              lang="ja"
              aria-hidden="true"
              className="font-kanji-stamp text-base text-[var(--accent-vermilion)]"
            >
              {ch08.kanji}
            </span>
            <span aria-hidden="true">//</span>
            <span>
              Chapter {ch08.no} — {ch08.title}
            </span>
          </p>

          <h2
            id="contact-heading"
            className="font-display-manga mt-3 max-w-3xl text-5xl leading-[0.9] sm:text-7xl lg:text-8xl"
          >
            Next chapter:{" "}
            <span className="text-[var(--accent-vermilion)]">
              your project.
            </span>
          </h2>
        </header>

        {/* Main Contact Grid */}
        <div className="contact-reveal grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-4">
            <p className="font-serif-quote text-2xl leading-snug text-[var(--bg-paper)]/90 sm:text-3xl">
              Have a product, AI workflow, or engineering role to build together?
              Tell me what you need and when it ships.
            </p>
          </div>

          <div className="lg:col-span-8">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[var(--bg-paper)]/65">
              Write to
            </p>

            <a
              href={`mailto:${contact.email}`}
              className="font-display-manga mt-2 inline-block max-w-full break-words text-[clamp(1.75rem,5.2vw,4.75rem)] leading-[1.06] text-[var(--bg-paper)] underline decoration-[var(--accent-vermilion)] decoration-[0.07em] underline-offset-[0.14em] transition-colors hover:text-[var(--accent-vermilion)]"
            >
              {emailUser}
              <wbr />@{emailDomain}
            </a>

            <div className="mt-7 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={handleStartProject}
                style={{
                  clipPath:
                    "polygon(0 0, 100% 0, calc(100% - 12px) 100%, 0 100%)",
                }}
                className="group inline-flex cursor-pointer items-center gap-2.5 bg-[var(--bg-paper)] px-6 py-3.5 pr-8 font-sans text-xs font-extrabold uppercase tracking-[0.12em] text-[var(--ink-primary)] transition-colors hover:bg-[var(--accent-vermilion)] hover:text-[var(--ink-on-accent)]"
              >
                <span>Start a project</span>
                <ArrowRight
                  aria-hidden="true"
                  className="h-4 w-4 transition-transform group-hover:translate-x-1"
                />
              </button>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex cursor-pointer items-center gap-2 border border-[var(--bg-paper)] px-5 py-3.5 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[var(--bg-paper)] transition-colors hover:bg-[var(--bg-paper)] hover:text-[var(--ink-primary)]"
              >
                <span aria-live="polite" className="inline-flex items-center gap-2">
                  {copyStatus === "copied" ? (
                    <>
                      <span>Copied</span>
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    </>
                  ) : copyStatus === "failed" ? (
                    <span>{contact.email}</span>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copy email</span>
                    </>
                  )}
                </span>
              </button>
            </div>
          </div>
        </div>

        {/* External Social Links Row */}
        <ul className="contact-reveal mt-16 grid grid-cols-1 border-t border-[var(--bg-paper)]/25 sm:grid-cols-3 sm:gap-6 sm:border-t-0">
          {socialLinks.map((item) => (
            <li key={item.label}>
              <a
                href={item.href}
                target="_blank"
                rel="noopener noreferrer me"
                className="group flex flex-col justify-between gap-3 border-b border-[var(--bg-paper)]/25 px-3 py-5 transition-colors hover:bg-[var(--bg-paper)] hover:text-[var(--ink-primary)] sm:border-t sm:px-4"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs font-semibold uppercase tracking-[0.14em] opacity-65 group-hover:opacity-100">
                    {item.label}
                  </span>
                  <ArrowUpRight
                    className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </div>
                <span className="font-display-manga break-all text-2xl leading-none sm:text-3xl">
                  {item.handle}
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
