import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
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
  const prevProject =
    flagshipProjects[
      (currentIdx - 1 + flagshipProjects.length) % flagshipProjects.length
    ];
  const nextProject =
    flagshipProjects[(currentIdx + 1) % flagshipProjects.length];

  return (
    <main
      id="main"
      className="relative min-h-screen overflow-x-clip text-[var(--ink-primary)]"
    >
      <article className="mx-auto max-w-6xl px-5 pt-10 pb-20 sm:px-8 sm:pt-14 sm:pb-24 lg:px-12">
        {/* Top Breadcrumb Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--ink-primary)] pb-4">
          <Link
            href="/#work"
            data-cursor="LINK"
            className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[var(--ink-primary)] underline decoration-[var(--border-ink)] underline-offset-4 transition-colors hover:text-[var(--accent-vermilion)] hover:decoration-[var(--accent-vermilion)]"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to Volume 01</span>
          </Link>

          <div className="flex items-center gap-3">
            <span
              lang="ja"
              aria-hidden="true"
              className="font-kanji-stamp text-base text-[var(--accent-vermilion)]"
            >
              第二章
            </span>
            <span className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[var(--ink-secondary)]">
              Chapter 02.{project.number} · {project.role}
            </span>
          </div>
        </div>

        {/* Hero Title & Action Bar */}
        <header className="mt-10 border-b border-[var(--border-ink)] pb-10">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="border border-[var(--ink-primary)] bg-[var(--bg-panel)] px-2.5 py-0.5 font-mono text-[11px] font-semibold uppercase tracking-[0.12em]">
              Project {project.number}
            </span>
            <span className="bg-[var(--accent-vermilion)] px-2.5 py-0.5 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--ink-on-accent)]">
              {project.awardBadge}
            </span>
          </div>

          <h1 className="font-display-manga mt-4 text-5xl leading-[0.9] break-words sm:text-7xl lg:text-8xl">
            {project.title}
          </h1>

          <p className="font-serif-quote mt-4 max-w-3xl text-2xl leading-snug text-[var(--ink-primary)] sm:text-3xl">
            {project.hook}
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3.5">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="VISIT"
                style={{
                  clipPath:
                    "polygon(0 0, 100% 0, calc(100% - 12px) 100%, 0 100%)",
                }}
                className="inline-flex items-center gap-2 bg-[var(--ink-primary)] px-6 py-3 pr-8 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[var(--bg-paper)] transition-colors hover:bg-[var(--accent-vermilion)] hover:text-[var(--ink-on-accent)]"
              >
                <span>Live Demo</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            )}
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="VISIT"
              className="inline-flex items-center gap-2 border border-[var(--ink-primary)] bg-[var(--bg-panel)] px-6 py-3 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[var(--ink-primary)] transition-colors hover:bg-[var(--ink-primary)] hover:text-[var(--bg-paper)]"
            >
              <span>GitHub Source</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </header>

        {/* Full-Width Visual Plate */}
        <figure className="relative mt-10 aspect-[16/9] w-full overflow-hidden border border-[var(--ink-primary)] bg-[var(--ink-primary)]">
          <img
            src={project.coverImage}
            alt={`${project.title} architecture and UI preview`}
            className="h-full w-full object-cover"
          />
          <figcaption className="absolute bottom-0 left-0 max-w-full truncate bg-[var(--ink-primary)] px-3.5 py-1.5 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[var(--bg-paper)]">
            Plate 02.{project.number} · {project.title}
          </figcaption>
        </figure>

        {/* 01 Problem / 02 Answer Manga Panels */}
        <section
          aria-label="Problem and architecture answer"
          className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2"
        >
          <div className="border border-[var(--ink-primary)] bg-[var(--bg-panel)] p-6 sm:p-8">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[var(--accent-vermilion)]">
              01 // The Problem
            </p>
            <p className="mt-3 font-sans text-base leading-relaxed text-[var(--ink-primary)]">
              {project.caseStudy.problem}
            </p>
          </div>

          <div className="border border-[var(--ink-primary)] bg-[var(--ink-primary)] p-6 text-[var(--bg-paper)] sm:p-8">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[var(--accent-vermilion)]">
              02 // The Architecture Answer
            </p>
            <p className="mt-3 font-sans text-base leading-relaxed text-[var(--bg-paper)]/90">
              {project.caseStudy.answer}
            </p>
          </div>
        </section>

        {/* 03 System Architecture Flow Diagram */}
        <section className="mt-14">
          <h2 className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[var(--ink-secondary)]">
            03 // System Architecture Flow
          </h2>
          <ol className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {project.caseStudy.flowSteps.map((step, idx) => (
              <li
                key={step.step}
                className="relative flex flex-col justify-between border border-[var(--ink-primary)] bg-[var(--bg-panel)] p-5"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="bg-[var(--ink-primary)] px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-[var(--bg-paper)]">
                      {step.step}
                    </span>
                    {idx < project.caseStudy.flowSteps.length - 1 && (
                      <ArrowRight
                        className="hidden h-4 w-4 text-[var(--accent-vermilion)] lg:block"
                        aria-hidden="true"
                      />
                    )}
                  </div>
                  <h3 className="font-display-manga mt-4 text-3xl leading-none">
                    {step.label}
                  </h3>
                </div>
                <p className="mt-2.5 font-sans text-xs leading-relaxed text-[var(--ink-secondary)] sm:text-sm">
                  {step.detail}
                </p>
              </li>
            ))}
          </ol>
        </section>

        {/* 04 Full Tech Breakdown & Shipped Highlights */}
        <section className="mt-14 grid grid-cols-1 gap-8 border-t border-[var(--border-ink)] pt-10 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-8">
            <div>
              <h2 className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[var(--ink-secondary)]">
                04 // Implementation &amp; Key Highlights
              </h2>
              <ul className="mt-4 space-y-3">
                {[
                  ...project.caseStudy.architecture,
                  ...project.caseStudy.highlights,
                ].map((point, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-3 font-sans text-sm leading-relaxed text-[var(--ink-primary)] sm:text-base"
                  >
                    <span className="mt-2.5 h-[2px] w-3.5 shrink-0 bg-[var(--accent-vermilion)]" />
                    <span className="min-w-0 break-words">{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="border border-[var(--ink-primary)] bg-[var(--bg-panel)] p-5 sm:p-6">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--accent-vermilion)]">
                Shipped Outcome
              </p>
              <p className="font-serif-quote mt-1.5 text-2xl text-[var(--ink-primary)]">
                {project.caseStudy.outcome}
              </p>
            </div>
          </div>

          <aside className="lg:col-span-4">
            <div className="border border-[var(--ink-primary)] bg-[var(--bg-panel)] p-5 sm:p-6">
              <h2 className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[var(--ink-secondary)]">
                Tech Stack
              </h2>
              <ul className="mt-4 flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <li
                    key={tech}
                    className="border border-[var(--ink-primary)] bg-[var(--bg-paper)] px-3 py-1 font-mono text-xs font-semibold text-[var(--ink-primary)]"
                  >
                    {tech}
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </section>

        {/* Bottom Volume Switcher with 3D "Next Volume" Preview */}
        <nav
          aria-label="Adjacent project chapters"
          className="mt-16 flex flex-col justify-between gap-8 border-t border-[var(--ink-primary)] pt-10 sm:flex-row sm:items-center"
        >
          <Link
            href={`/work/${prevProject.slug}`}
            data-cursor="OPEN"
            className="group inline-flex items-center gap-3 self-start font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[var(--ink-secondary)] transition-colors hover:text-[var(--ink-primary)]"
          >
            <ArrowLeft
              className="h-4 w-4 transition-transform group-hover:-translate-x-1"
              aria-hidden="true"
            />
            <span>
              Prev · {prevProject.number} {prevProject.title}
            </span>
          </Link>

          <Link
            href={`/work/${nextProject.slug}`}
            data-cursor="OPEN"
            className="group/next flex w-full max-w-full items-center justify-between gap-4 self-end border border-[var(--ink-primary)] bg-[var(--bg-panel)] p-4 transition-colors hover:bg-[var(--ink-primary)] hover:text-[var(--bg-paper)] sm:w-auto sm:justify-start sm:gap-5"
          >
            {/* Mini 3D Next Volume Book Preview */}
            <span
              aria-hidden="true"
              style={{ perspective: "700px" }}
              className="relative grid h-20 w-16 shrink-0 place-items-center"
            >
              <span
                style={{
                  width: "48px",
                  height: "68px",
                  transformStyle: "preserve-3d",
                  transform: "rotateX(-8deg) rotateY(22deg)",
                  transition: "transform 280ms var(--ease-slam)",
                }}
                className="relative block group-hover/next:[transform:translateZ(8px)_rotateX(-10deg)_rotateY(30deg)]"
              >
                <span
                  style={{ transform: "translateZ(6px)" }}
                  className="absolute inset-0 flex flex-col justify-between border border-[#111111] bg-[var(--bg-paper)] p-1.5 text-[var(--ink-primary)]"
                >
                  <span className="font-mono text-[7px] font-bold">
                    {nextProject.number}
                  </span>
                  <span className="font-display-manga truncate text-[10px] leading-none">
                    {nextProject.title}
                  </span>
                </span>
                <span
                  style={{
                    width: "12px",
                    height: "68px",
                    left: "50%",
                    marginLeft: "-6px",
                    transform: "rotateY(-90deg) translateZ(24px)",
                  }}
                  className="absolute top-0 border border-[#111111] bg-[var(--accent-vermilion)]"
                />
                <span
                  style={{
                    width: "46px",
                    height: "12px",
                    left: "1px",
                    top: "50%",
                    marginTop: "-6px",
                    transform: "rotateX(90deg) translateZ(33px)",
                    backgroundImage:
                      "repeating-linear-gradient(to bottom, #FAF5E8 0px, #FAF5E8 2px, #D7CEB8 2px, #D7CEB8 3px)",
                  }}
                  className="absolute"
                />
              </span>
            </span>

            <span className="min-w-0 flex-1 text-right sm:flex-initial">
              <span className="block font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--accent-vermilion)]">
                Next Volume
              </span>
              <span className="font-display-manga mt-1 block text-2xl leading-[0.95] break-words sm:text-3xl">
                {nextProject.number} · {nextProject.title}
              </span>
            </span>
            <ArrowRight
              className="h-4 w-4 shrink-0 transition-transform group-hover/next:translate-x-1"
              aria-hidden="true"
            />
          </Link>
        </nav>
      </article>

      <FooterColophon />
    </main>
  );
}
