"use client";

import React from "react";
import { portfolioData } from "@/data/portfolio";
import { useLenis } from "@/components/core/LenisProvider";

export interface Chapter05ExperienceProps {
  onStartProject?: () => void;
}

export function Chapter05Experience({
  onStartProject,
}: Chapter05ExperienceProps) {
  const { scrollTo } = useLenis();
  const { chapters, experience } = portfolioData;
  const ch05 = chapters[4];

  const handleStartProject = () => {
    if (onStartProject) {
      onStartProject();
      return;
    }
    const event = new CustomEvent("dg:open-inquiry", { cancelable: true });
    const notHandled = window.dispatchEvent(event);
    if (notHandled) {
      scrollTo("#contact");
      window.history.replaceState(null, "", "#contact");
    }
  };

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="chapter experience on-paper-2 z-[2]"
    >
      {/* Chapter Header */}
      <header className="chead">
        <span
          aria-hidden="true"
          data-parallax="-14"
          className="chead__ghost outline-text"
        >
          05
        </span>

        <p className="chead__eyebrow label">
          <span lang="ja" aria-hidden="true" className="jp text-base accent">
            {ch05.kanji}
          </span>
          <span aria-hidden="true">//</span>
          <span>
            Chapter {ch05.no} — {ch05.title}
          </span>
        </p>

        <h2
          id="experience-heading"
          data-reveal="lines"
          className="chead__title display"
        >
          On the <span className="accent">job</span>
        </h2>
      </header>

      {/* Experience Timeline */}
      <ol className="xp-list">
        {/* 01 // Active Internship + Shipped Cards + Prior Internships */}
        <li className="xp__item">
          <div className="xp__side">
            <div className="xp__period label">
              <span>{experience.internship.period}</span>
              <span className="tag tag--accent">
                {experience.internship.statusBadge}
              </span>
            </div>
            <span aria-hidden="true" className="xp__no outline-text">
              {experience.internship.number}
            </span>
          </div>

          <div className="xp__main">
            <h3 className="xp__role display">{experience.internship.role}</h3>

            <p className="xp__org label">
              <span aria-hidden="true" className="xp__logo">
                CU
              </span>
              <span>
                {experience.internship.organization} ·{" "}
                {experience.internship.location}
              </span>
            </p>

            {/* 3 Bold-Bordered Shipped Cards */}
            <ul className="xp__ships">
              {experience.internship.deliverables.map((ship) => (
                <li key={ship.number} className="xp__ship">
                  <div>
                    <span className="tag">{ship.number}</span>
                    <h4 className="xp__ship-title display">{ship.label}</h4>
                  </div>
                  <p className="text-sm leading-relaxed text-[var(--ink)]">
                    {ship.detail}
                  </p>
                </li>
              ))}
            </ul>

            {/* Prior Internships */}
            <div className="xp__prev">
              {experience.internship.previousExperiences.map((prev) => (
                <div key={prev.organization} className="xp__prev-card">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 label text-[var(--mute)]">
                      <span>{prev.organization}</span>
                      <span>{prev.period}</span>
                    </div>
                    <p className="mt-2 font-sans text-base font-bold text-[var(--ink)]">
                      {prev.role}
                    </p>
                    <p className="mt-1.5 text-sm leading-relaxed text-[var(--mute)]">
                      {prev.summary}
                    </p>
                  </div>
                  {prev.liveUrl && (
                    <a
                      href={prev.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="textlink self-start"
                    >
                      <span>Inspect live build</span>
                      <span aria-hidden="true">↗</span>
                    </a>
                  )}
                </div>
              ))}
            </div>
          </div>
        </li>

        {/* 02 // Independent / Freelance */}
        <li className="xp__item">
          <div className="xp__side">
            <span className="xp__period label">
              {experience.freelance.period}
            </span>
            <span aria-hidden="true" className="xp__no outline-text">
              {experience.freelance.number}
            </span>
          </div>

          <div className="xp__main">
            <h3 className="xp__role display">{experience.freelance.role}</h3>
            <p className="xp__org label">{experience.freelance.organization}</p>

            <div className="xp__dash-row">
              <span aria-hidden="true" className="xp__dash" />
              <p className="text-[var(--ink)]">{experience.freelance.summary}</p>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              {experience.freelance.capabilities.map((cap) => (
                <span key={cap} className="tag tag--line">
                  {cap}
                </span>
              ))}

              <button
                type="button"
                onClick={handleStartProject}
                className="textlink textlink--sans ml-2"
              >
                <span>Start a project</span>
                <span aria-hidden="true" className="textlink__arrow">
                  →
                </span>
              </button>
            </div>
          </div>
        </li>

        {/* 03 // Academic Background */}
        <li className="xp__item">
          <div className="xp__side">
            <span className="xp__period label">
              {experience.education.period}
            </span>
            <span aria-hidden="true" className="xp__no outline-text">
              {experience.education.number}
            </span>
          </div>

          <div className="xp__main">
            <h3 className="xp__role display">{experience.education.degree}</h3>
            <p className="xp__org label">
              {experience.education.institution} ·{" "}
              {experience.education.location}
            </p>

            <div className="mt-4 flex flex-wrap items-center gap-3">
              <span className="tag tag--line">
                {experience.education.badge}
              </span>
              <span className="tag tag--line">
                {experience.education.priorDegree.degree} ·{" "}
                {experience.education.priorDegree.institution} (
                {experience.education.priorDegree.period})
              </span>
            </div>

            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[var(--mute)]">
              {experience.education.focus}
            </p>
          </div>
        </li>
      </ol>
    </section>
  );
}
