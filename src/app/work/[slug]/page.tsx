import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { portfolioData } from "@/data/portfolio";
import { ScrollChoreographer } from "@/components/core/ScrollChoreographer";
import { FooterColophon } from "@/components/layout/FooterColophon";

export function generateStaticParams() {
  return portfolioData.flagshipProjects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = portfolioData.flagshipProjects.find((p) => p.slug === slug);

  if (!project) {
    return {
      title: "Chapter Not Found — Devansh Gupta",
    };
  }

  return {
    title: `${project.number} ${project.title} — Devansh Gupta · Vol. 01`,
    description: project.hook,
    alternates: {
      canonical: `/work/${project.slug}`,
    },
    openGraph: {
      title: `${project.title} — Devansh Gupta`,
      description: project.hook,
      url: `/work/${project.slug}`,
      images: [
        {
          url: project.coverImage,
          alt: `${project.title} architecture preview`,
        },
      ],
    },
  };
}

export default async function WorkCaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const { flagshipProjects } = portfolioData;
  const currentIdx = flagshipProjects.findIndex((p) => p.slug === slug);

  if (currentIdx === -1) {
    notFound();
  }

  const project = flagshipProjects[currentIdx];
  const nextProject =
    flagshipProjects[(currentIdx + 1) % flagshipProjects.length];

  const myCutItems = [
    ...project.caseStudy.architecture,
    ...project.caseStudy.highlights,
  ];

  return (
    <main id="main" className="focus:outline-none">
      <ScrollChoreographer />

      {/* Band 1: Full-Bleed on-paper Hero, 3px 4-Col Meta & 3D Tilt-Flat Cover */}
      <section className="chapter work-hero on-paper">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <Link href="/#work" className="textlink">
            <span aria-hidden="true">←</span>
            <span>All work</span>
          </Link>
        </div>

        <header className="chead mb-0">
          <span
            aria-hidden="true"
            data-parallax="-12"
            className="chead__ghost outline-text"
          >
            {project.number}
          </span>

          <div className="flex flex-wrap items-center gap-3">
            <p className="label flex items-center gap-2 text-[var(--mute)]">
              <span lang="ja" aria-hidden="true" className="jp text-base accent">
                第二章
              </span>
              <span aria-hidden="true">//</span>
              <span>Chapter 02.{project.number}</span>
            </p>
            <span className="tag tag--accent">{project.awardBadge}</span>
          </div>

          <h1 data-reveal="lines" className="chead__title work-hero__title display">
            {project.title}
          </h1>

          <p className="serif mt-4 max-w-3xl text-[clamp(1.5rem,2.8vw,2.6rem)] leading-[1.1] text-[var(--ink)]">
            {project.hook}
          </p>
        </header>

        {/* 3px-Ruled 4-Column Meta Strip */}
        <dl className="work-meta">
          <div className="work-meta__cell">
            <dt className="label text-[var(--mute)]">Role</dt>
            <dd className="mt-1.5 font-sans text-sm font-semibold text-[var(--ink)]">
              {project.role}
            </dd>
          </div>
          <div className="work-meta__cell">
            <dt className="label text-[var(--mute)]">Status</dt>
            <dd className="mt-1.5 font-sans text-sm font-semibold text-[var(--ink)]">
              {project.awardBadge}
            </dd>
          </div>
          <div className="work-meta__cell">
            <dt className="label text-[var(--mute)]">Stack</dt>
            <dd className="mt-1.5 font-mono text-xs text-[var(--ink)]">
              {project.stack.slice(0, 4).join(" · ")}
            </dd>
          </div>
          <div className="work-meta__cell">
            <dt className="label text-[var(--mute)]">Chapter</dt>
            <dd className="mt-1.5 font-mono text-xs font-bold uppercase text-[var(--accent)]">
              Vol. 01 · #{project.number}
            </dd>
          </div>
        </dl>

        {/* Notched Cover Plate with 3D Tilt-Flat Scroll Reveal */}
        <div className="work-cover-stage">
          <figure className="work-cover m-0" data-screen="true">
            <img
              src={project.coverImage}
              alt={`${project.title} visual showcase`}
              width={1376}
              height={768}
              className="h-full w-full object-cover"
            />
          </figure>
        </div>
      </section>

      {/* Band 2: 7:5 Brief (on-paper) */}
      <section className="chapter on-paper border-t-2 border-[var(--ink)]">
        <div className="work-brief">
          <div>
            <p className="label text-[var(--accent)]">01 // The problem</p>
            <h2 className="display mt-3 text-[clamp(2.5rem,5.5vw,5rem)] leading-[0.92]">
              Why it needed building
            </h2>
            <p className="mt-5 max-w-2xl text-[var(--ink)]">
              {project.caseStudy.problem}
            </p>
          </div>

          <div className="border-2 border-[var(--ink)] bg-[var(--paper-2)] p-6 sm:p-8">
            <p className="label text-[var(--mute)]">02 // The answer</p>
            <p className="serif mt-4 text-[clamp(1.45rem,2.3vw,2.15rem)] leading-[1.15] text-[var(--ink)]">
              {project.caseStudy.answer}
            </p>
          </div>
        </div>
      </section>

      {/* Band 3: Numbered "My Cut" (on-ink) */}
      <section className="chapter on-ink">
        <header className="chead">
          <p className="chead__eyebrow label">
            <span>03 // My cut — architecture &amp; shipped proof</span>
          </p>
          <h2 data-reveal="lines" className="chead__title display">
            How it <span className="accent">works</span>
          </h2>
        </header>

        <ol className="work-cut__list">
          {myCutItems.map((item, idx) => (
            <li key={idx} className="work-cut__item">
              <span className="label accent">
                {String(idx + 1).padStart(2, "0")}
              </span>
              <p className="m-0 text-[var(--paper)]/90">{item}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* Band 4: System Flow Cards with Directional Arrows (on-paper-2) */}
      <section className="chapter on-paper-2">
        <header className="chead">
          <p className="chead__eyebrow label">
            <span>04 // System flow</span>
          </p>
          <h2 data-reveal="lines" className="chead__title display">
            Under the <span className="accent">hood</span>
          </h2>
        </header>

        <ol className="work-flow">
          {project.caseStudy.flowSteps.map((step) => (
            <li key={step.step} className="work-flow__card">
              <div>
                <span className="tag">{step.step}</span>
                <h3 className="display mt-4 text-3xl leading-none">
                  {step.label}
                </h3>
              </div>
              <p className="m-0 text-sm text-[var(--mute)]">{step.detail}</p>
            </li>
          ))}
        </ol>

        <div className="mt-12 flex flex-wrap items-center gap-2.5">
          <span className="tag tag--line mr-2">Full stack</span>
          {project.stack.map((tech) => (
            <span key={tech} className="tag">
              {tech}
            </span>
          ))}
        </div>
      </section>

      {/* Band 5: Shipped Result Banner (on-accent) */}
      <section className="chapter on-accent">
        <p className="label">05 // Shipped outcome</p>
        <p className="serif mt-4 max-w-4xl text-[clamp(2rem,4.6vw,4.5rem)] leading-[1.06]">
          {project.caseStudy.outcome}
        </p>

        <div className="mt-10 flex flex-wrap items-center gap-2">
          <span className="label mr-2 opacity-85">Built with</span>
          {project.stack.map((tech) => (
            <span key={tech} className="tag">
              {tech}
            </span>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-3.5">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-magnetic="true"
              className="btn"
            >
              <span>Visit live site</span>
              <span aria-hidden="true" className="btn__arrow">
                ↗
              </span>
            </a>
          )}
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            data-magnetic="true"
            className="btn--ghost"
          >
            <span>GitHub source</span>
            <span aria-hidden="true">↗</span>
          </a>
        </div>
      </section>

      {/* Band 6: Next Chapter Giant Outline-to-Solid Hover + 3D Volume Book (on-ink) */}
      <section className="chapter on-ink">
        <Link
          href={`/work/${nextProject.slug}`}
          data-cursor="Open"
          className="nextvol"
        >
          <div>
            <p className="label text-[var(--mute)]">
              Next chapter · Volume {nextProject.number}
            </p>
            <h2 className="nextvol__title display outline-text mt-3">
              {nextProject.title}
            </h2>
            <p className="mt-4 font-mono text-xs uppercase tracking-[0.14em] text-[var(--accent-hi)]">
              Read chapter {nextProject.number} →
            </p>
          </div>

          <div className="nextvol__book-stage" aria-hidden="true">
            <div className="nextvol__book">
              <div
                style={{ transform: "translateZ(12px)" }}
                className="absolute inset-0 flex flex-col justify-between border-2 border-[var(--ink)] bg-[var(--paper)] p-3 text-[var(--ink)]"
              >
                <span className="label text-[10px] text-[var(--accent)]">
                  #{nextProject.number}
                </span>
                <span className="display text-2xl leading-[0.94]">
                  {nextProject.title}
                </span>
                <span className="label text-[9px] text-[var(--mute)]">
                  {nextProject.awardBadge}
                </span>
              </div>
              <div
                style={{
                  width: "24px",
                  height: "100%",
                  left: "50%",
                  marginLeft: "-12px",
                  transform: "rotateY(-90deg) translateZ(72px)",
                }}
                className="absolute top-0 border border-[var(--ink)] bg-[var(--accent)]"
              />
              <div
                style={{
                  width: "24px",
                  height: "calc(100% - 4px)",
                  top: "2px",
                  left: "50%",
                  marginLeft: "-12px",
                  transform: "rotateY(90deg) translateZ(71px)",
                  background:
                    "repeating-linear-gradient(to right, #faf5e8 0 2px, #cfc5ae 2px 3px)",
                }}
                className="absolute"
              />
            </div>
          </div>
        </Link>
      </section>

      <FooterColophon />
    </main>
  );
}
