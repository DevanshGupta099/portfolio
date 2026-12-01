"use client";

import React, { useEffect, useRef, useState } from "react";
import { portfolioData } from "@/data/portfolio";

export interface Chapter08ContactProps {
  onStartProject?: () => void;
}

export function Chapter08Contact({ onStartProject }: Chapter08ContactProps) {
  const copyTimerRef = useRef<number | null>(null);
  const [copyStatus, setCopyStatus] = useState<"idle" | "copied" | "failed">(
    "idle"
  );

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
    window.dispatchEvent(
      new CustomEvent("dg:open-inquiry", { cancelable: true })
    );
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
      aria-labelledby="contact-heading"
      className="chapter contact on-ink z-[2]"
    >
      {/* Full-Height Dual-Masked Night City Skyline & Halftone Glow */}
      <div className="contact__art" aria-hidden="true">
        <img
          src="/art/contact-city.webp"
          alt=""
          width={2200}
          height={1505}
          loading="lazy"
          data-zoom="1.12"
        />
      </div>
      <span aria-hidden="true" className="contact__tone halftone" />

      <div className="contact__inner">
        {/* Chapter Header */}
        <header className="chead">
          <span
            aria-hidden="true"
            data-parallax="-14"
            className="chead__ghost outline-text"
          >
            08
          </span>

          <p className="chead__eyebrow label">
            <span lang="ja" aria-hidden="true" className="jp text-base accent">
              {ch08.kanji}
            </span>
            <span aria-hidden="true">//</span>
            <span>
              Chapter {ch08.no} — {ch08.title}
            </span>
          </p>

          <h2
            id="contact-heading"
            data-reveal="lines"
            className="chead__title display"
          >
            Next chapter:
            <br />
            <span className="accent">your project.</span>
          </h2>
        </header>

        {/* 4:8 Contact Row */}
        <div className="contact__grid">
          <p className="contact__lede serif">
            Have something that needs building? Tell me what it is and when you
            need it.
          </p>

          <div>
            <p className="label text-[var(--mute)]">Write to</p>

            <a
              href={`mailto:${contact.email}`}
              data-cursor="Write"
              data-reveal="chars"
              aria-label={`Email ${contact.email}`}
              className="contact__email"
            >
              <span data-char-seg="" className="contact__email-seg">
                {emailUser}
              </span>
              <span data-char-seg="" className="contact__email-seg">
                @{emailDomain}
              </span>
            </a>

            <div className="contact__actions">
              <button
                type="button"
                onClick={handleStartProject}
                data-magnetic="true"
                className="btn"
              >
                <span>Start a project</span>
                <span aria-hidden="true" className="btn__arrow">
                  →
                </span>
              </button>

              <button
                type="button"
                onClick={handleCopyEmail}
                data-magnetic="true"
                className="btn--ghost"
              >
                <span aria-live="polite">
                  {copyStatus === "copied"
                    ? "Copied ✓"
                    : copyStatus === "failed"
                      ? contact.email
                      : "Copy email"}
                </span>
              </button>
            </div>
          </div>
        </div>

        {/* 3-Column Social Links */}
        <ul className="contact__links">
          {socialLinks.map((item) => (
            <li key={item.label}>
              <a
                href={item.href}
                target="_blank"
                rel="noopener noreferrer me"
                className="contact__social"
              >
                <span className="contact__social-label label">
                  {item.label}
                </span>
                <span className="contact__social-handle display">
                  {item.handle}
                </span>
                <span aria-hidden="true" className="contact__social-arrow">
                  ↗
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
