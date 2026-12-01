"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ArrowUpRight, Check, X } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { useMotion } from "@/components/core/MotionContext";
import { useLenis } from "@/components/core/LenisProvider";
import { cn } from "@/lib/utils";

export type InquiryServiceCategory =
  | "Full stack build"
  | "AI integration"
  | "APIs & DevOps"
  | "MVP sprint";

export const INQUIRY_SERVICE_OPTIONS: InquiryServiceCategory[] = [
  "Full stack build",
  "AI integration",
  "APIs & DevOps",
  "MVP sprint",
];

const TIMELINE_OPTIONS = [
  "2–4 weeks",
  "1–2 months",
  "Quarter sprint",
  "Flexible / Ongoing",
];

export interface InquiryModalProps {
  isOpen: boolean;
  defaultService?: InquiryServiceCategory;
  onClose: () => void;
}

interface FormErrors {
  name?: string;
  email?: string;
  brief?: string;
}

export function InquiryModal({
  isOpen,
  defaultService = "Full stack build",
  onClose,
}: InquiryModalProps) {
  const panelRef = useRef<HTMLDivElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [serviceType, setServiceType] =
    useState<InquiryServiceCategory>(defaultService);
  const [timeline, setTimeline] = useState("2–4 weeks");
  const [brief, setBrief] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedSlip, setSubmittedSlip] = useState<{
    slipNumber: string;
    name: string;
    email: string;
    serviceType: InquiryServiceCategory;
    timeline: string;
    brief: string;
  } | null>(null);

  const { motionEnabled } = useMotion();
  const { stop, start } = useLenis();

  // Sync pre-selected service whenever modal opens with a specific service
  useEffect(() => {
    if (isOpen) {
      setServiceType(defaultService);
      setErrors({});
    }
  }, [isOpen, defaultService]);

  useEffect(() => {
    if (!isOpen) return;

    stop();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const panel = panelRef.current;
    if (panel) {
      if (motionEnabled) {
        gsap.fromTo(
          panel,
          { y: 28, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.36,
            ease: "power3.out",
            clearProps: "transform,opacity",
          }
        );
      } else {
        gsap.set(panel, { clearProps: "all", opacity: 1, y: 0 });
      }
    }

    const focusTimer = window.setTimeout(() => {
      closeBtnRef.current?.focus();
    }, 30);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = prevOverflow;
      start();
    };
  }, [isOpen, motionEnabled, onClose, stop, start]);

  if (!isOpen) return null;

  const validate = (): boolean => {
    const nextErrors: FormErrors = {};
    if (name.trim().length < 2) {
      nextErrors.name = "Please enter your name (at least 2 characters).";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (brief.trim().length < 10) {
      nextErrors.brief =
        "Please share a brief overview (at least 10 characters).";
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const slipSuffix = String(Math.floor(100 + Math.random() * 899));
    setSubmittedSlip({
      slipNumber: `SLIP-${slipSuffix}`,
      name: name.trim(),
      email: email.trim(),
      serviceType,
      timeline,
      brief: brief.trim(),
    });
  };

  const handleReset = () => {
    setSubmittedSlip(null);
    setName("");
    setEmail("");
    setBrief("");
    setErrors({});
  };

  const mailtoHref = submittedSlip
    ? `mailto:${portfolioData.contact.email}?subject=${encodeURIComponent(
        `[${submittedSlip.serviceType}] Project Inquiry — ${submittedSlip.name}`
      )}&body=${encodeURIComponent(
        `Name: ${submittedSlip.name}\nEmail: ${submittedSlip.email}\nService: ${submittedSlip.serviceType}\nTimeline: ${submittedSlip.timeline}\n\nBrief:\n${submittedSlip.brief}`
      )}`
    : `mailto:${portfolioData.contact.email}`;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="inquiry-modal-title"
      className="fixed inset-0 z-[95] flex items-center justify-center p-4 sm:p-6"
    >
      {/* Backdrop */}
      <div
        aria-hidden="true"
        onClick={onClose}
        className="fixed inset-0 bg-[#111111]/70 backdrop-blur-[2px]"
      />

      {/* Modal Container */}
      <div
        ref={panelRef}
        data-lenis-prevent="true"
        className="relative z-10 max-h-[90svh] w-full max-w-xl overflow-y-auto border border-[var(--ink-primary)] bg-[var(--bg-panel)] text-[var(--ink-primary)] shadow-[10px_10px_0px_#111111]"
      >
        {/* Modal Header */}
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-[var(--ink-primary)] bg-[var(--bg-panel)] px-5 py-4 sm:px-7">
          <div className="flex items-center gap-3">
            <span
              lang="ja"
              aria-hidden="true"
              className="font-kanji-stamp text-base text-[var(--accent-vermilion)]"
            >
              第八章
            </span>
            <h2
              id="inquiry-modal-title"
              className="font-mono text-xs font-semibold uppercase tracking-[0.16em]"
            >
              Start a project — Dispatch
            </h2>
          </div>

          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label="Close inquiry modal"
            className="inline-flex cursor-pointer items-center gap-1.5 border border-[var(--ink-primary)] bg-[var(--bg-paper)] px-3 py-1.5 font-mono text-xs font-semibold uppercase tracking-[0.12em] transition-colors hover:bg-[var(--ink-primary)] hover:text-[var(--bg-paper)]"
          >
            <span>Close</span>
            <X className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>

        {/* Modal Body: Either Stamped Slip Confirmation or Inquiry Form */}
        {submittedSlip ? (
          <div className="p-6 sm:p-8">
            <div className="relative border border-dashed border-[#111111]/60 bg-[var(--bg-paper)] p-5 sm:p-6">
              <div className="flex items-center justify-between border-b border-dashed border-[#111111]/35 pb-3 font-mono text-xs uppercase tracking-[0.14em] text-[var(--ink-secondary)]">
                <span>{submittedSlip.slipNumber}</span>
                <span>Vol. 01 · Project Brief</span>
              </div>

              <div className="mt-5 flex items-start justify-between gap-4">
                <div>
                  <p className="font-display-manga text-4xl leading-none text-[var(--ink-primary)]">
                    Brief Logged
                  </p>
                  <p className="mt-2 font-sans text-sm text-[var(--ink-secondary)]">
                    Ready for dispatch to{" "}
                    <strong className="text-[var(--ink-primary)]">
                      {portfolioData.contact.email}
                    </strong>
                    .
                  </p>
                </div>

                <span className="font-display-manga -rotate-3 border-2 border-[var(--accent-vermilion)] px-2.5 py-1 text-sm leading-none tracking-wider text-[var(--accent-vermilion)] select-none">
                  RECEIVED
                </span>
              </div>

              <dl className="mt-6 space-y-2.5 border-t border-dashed border-[#111111]/30 pt-4 font-mono text-xs">
                <div className="flex justify-between gap-3">
                  <dt className="text-[var(--ink-secondary)]">From</dt>
                  <dd className="text-right font-semibold">
                    {submittedSlip.name} ({submittedSlip.email})
                  </dd>
                </div>
                <div className="flex justify-between gap-3">
                  <dt className="text-[var(--ink-secondary)]">Track</dt>
                  <dd className="text-right font-semibold text-[var(--accent-vermilion)]">
                    {submittedSlip.serviceType}
                  </dd>
                </div>
                <div className="flex justify-between gap-3">
                  <dt className="text-[var(--ink-secondary)]">Timeline</dt>
                  <dd className="text-right font-semibold">
                    {submittedSlip.timeline}
                  </dd>
                </div>
              </dl>

              <p className="mt-4 border-t border-dashed border-[#111111]/30 pt-3 font-sans text-xs leading-relaxed text-[var(--ink-secondary)]">
                {submittedSlip.brief}
              </p>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
              <a
                href={mailtoHref}
                className="inline-flex items-center gap-2 bg-[var(--ink-primary)] px-5 py-3 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[var(--bg-paper)] transition-colors hover:bg-[var(--accent-vermilion)] hover:text-[var(--ink-on-accent)]"
              >
                <span>Send via mail app</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>

              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={handleReset}
                  className="cursor-pointer border border-[var(--border-ink)] px-4 py-2.5 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[var(--ink-secondary)] transition-colors hover:border-[var(--ink-primary)] hover:text-[var(--ink-primary)]"
                >
                  New brief
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  className="cursor-pointer border border-[var(--ink-primary)] px-4 py-2.5 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[var(--ink-primary)] transition-colors hover:bg-[var(--ink-primary)] hover:text-[var(--bg-paper)]"
                >
                  Done
                </button>
              </div>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="space-y-5 p-5 sm:p-7">
            {/* Name & Email */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="inquiry-name"
                  className="block font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--ink-secondary)]"
                >
                  Name *
                </label>
                <input
                  id="inquiry-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Alex Mercer"
                  aria-invalid={Boolean(errors.name)}
                  className="mt-1.5 w-full border border-[var(--ink-primary)] bg-[var(--bg-paper)] px-3.5 py-2.5 font-sans text-sm text-[var(--ink-primary)] placeholder:text-[var(--ink-secondary)]/60"
                />
                {errors.name && (
                  <p role="alert" className="mt-1 font-mono text-[11px] text-[var(--accent-vermilion)]">
                    {errors.name}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="inquiry-email"
                  className="block font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--ink-secondary)]"
                >
                  Email *
                </label>
                <input
                  id="inquiry-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@company.com"
                  aria-invalid={Boolean(errors.email)}
                  className="mt-1.5 w-full border border-[var(--ink-primary)] bg-[var(--bg-paper)] px-3.5 py-2.5 font-sans text-sm text-[var(--ink-primary)] placeholder:text-[var(--ink-secondary)]/60"
                />
                {errors.email && (
                  <p role="alert" className="mt-1 font-mono text-[11px] text-[var(--accent-vermilion)]">
                    {errors.email}
                  </p>
                )}
              </div>
            </div>

            {/* Service Type Selector */}
            <fieldset>
              <legend className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--ink-secondary)]">
                Service Type
              </legend>
              <div className="mt-2 grid grid-cols-2 gap-2">
                {INQUIRY_SERVICE_OPTIONS.map((option) => {
                  const selected = serviceType === option;
                  return (
                    <button
                      key={option}
                      type="button"
                      onClick={() => setServiceType(option)}
                      aria-pressed={selected}
                      className={cn(
                        "flex cursor-pointer items-center justify-between border px-3 py-2.5 text-left font-mono text-xs font-semibold transition-colors",
                        selected
                          ? "border-[var(--ink-primary)] bg-[var(--ink-primary)] text-[var(--bg-paper)]"
                          : "border-[var(--border-ink)] bg-[var(--bg-paper)] text-[var(--ink-primary)] hover:border-[var(--ink-primary)]"
                      )}
                    >
                      <span>{option}</span>
                      {selected && <Check className="h-3.5 w-3.5" aria-hidden="true" />}
                    </button>
                  );
                })}
              </div>
            </fieldset>

            {/* Target Timeline */}
            <div>
              <label
                htmlFor="inquiry-timeline"
                className="block font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--ink-secondary)]"
              >
                Target Timeline
              </label>
              <select
                id="inquiry-timeline"
                value={timeline}
                onChange={(e) => setTimeline(e.target.value)}
                className="mt-1.5 w-full border border-[var(--ink-primary)] bg-[var(--bg-paper)] px-3.5 py-2.5 font-mono text-xs font-medium text-[var(--ink-primary)]"
              >
                {TIMELINE_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>

            {/* Project Brief */}
            <div>
              <label
                htmlFor="inquiry-brief"
                className="block font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--ink-secondary)]"
              >
                Project Brief *
              </label>
              <textarea
                id="inquiry-brief"
                rows={4}
                required
                value={brief}
                onChange={(e) => setBrief(e.target.value)}
                placeholder="What are we building, what stack or constraints exist, and what does shipped look like?"
                aria-invalid={Boolean(errors.brief)}
                className="mt-1.5 w-full resize-y border border-[var(--ink-primary)] bg-[var(--bg-paper)] px-3.5 py-2.5 font-sans text-sm text-[var(--ink-primary)] placeholder:text-[var(--ink-secondary)]/60"
              />
              {errors.brief && (
                <p role="alert" className="mt-1 font-mono text-[11px] text-[var(--accent-vermilion)]">
                  {errors.brief}
                </p>
              )}
            </div>

            {/* Submit Actions */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-ink)] pt-4">
              <span className="font-mono text-[11px] text-[var(--ink-secondary)]">
                Or email directly: {portfolioData.contact.email}
              </span>

              <button
                type="submit"
                style={{
                  clipPath:
                    "polygon(0 0, 100% 0, calc(100% - 12px) 100%, 0 100%)",
                }}
                className="cursor-pointer bg-[var(--ink-primary)] px-6 py-3 pr-8 font-sans text-xs font-extrabold uppercase tracking-[0.12em] text-[var(--bg-paper)] transition-colors hover:bg-[var(--accent-vermilion)] hover:text-[var(--ink-on-accent)]"
              >
                Stamp &amp; Send →
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
