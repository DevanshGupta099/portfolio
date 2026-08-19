"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import { Project } from "@/lib/data/projects";
import { formatDate } from "@/lib/utils";
import { ExternalLink, Star, GitFork, Sparkles } from "lucide-react";
import { GithubIcon } from "@/components/ui/Icons";
import useSWR from "swr";

interface ProjectCardProps {
  project: Project;
  index: number;
}

const fetcher = (url: string) => fetch(url).then((res) => res.json());

export function ProjectCard({ project, index }: ProjectCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  // Client-Side Live GitHub Stats Fetching
  const { data: statsResponse } = useSWR(
    `/api/github-stats?repo=${encodeURIComponent(project.repoName)}`,
    fetcher,
    { revalidateOnFocus: false, dedupingInterval: 60000 }
  );

  const stats = statsResponse?.data;

  // 3D Perspective Tilt
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rX = ((y - centerY) / centerY) * -7;
    const rY = ((x - centerX) / centerX) * 7;

    setRotateX(rX);
    setRotateY(rY);
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setRotateX(0);
    setRotateY(0);
  };

  const isFlagship = project.featured;

  return (
    <div
      style={{ perspective: 1200 }}
      className={`h-full ${
        isFlagship
          ? "w-[88vw] sm:w-[580px] md:w-[680px] lg:w-[740px]"
          : "w-[85vw] sm:w-[480px] md:w-[520px] lg:w-[560px]"
      } shrink-0`}
    >
      <div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        data-cursor-text="View"
        style={{
          transform: `rotateX(${rotateX}deg) rotateY(${rotateY}deg) ${
            isHovered ? "scale3d(1.02, 1.02, 1.02)" : "scale3d(1, 1, 1)"
          }`,
          transition: isHovered
            ? "transform 0.1s ease-out, border-color 0.3s ease, box-shadow 0.3s ease"
            : "transform 0.5s ease-out, border-color 0.3s ease, box-shadow 0.3s ease",
          transformStyle: "preserve-3d",
        }}
        className={`h-full flex flex-col justify-between rounded-3xl glass-panel p-7 sm:p-9 relative overflow-hidden transition-all duration-300 shadow-2xl ${
          isHovered
            ? isFlagship
              ? "border-[#FF1E44] shadow-[0_25px_60px_rgba(0,0,0,0.85),0_0_40px_rgba(255,30,68,0.35)]"
              : "border-[#FB7185] shadow-[0_25px_60px_rgba(0,0,0,0.85),0_0_40px_rgba(251,113,133,0.25)]"
            : "border-white/[0.08]"
        }`}
      >
        {/* Top Header */}
        <div className="flex items-center justify-between pb-4 border-b border-white/[0.08]">
          <div className="flex items-center gap-2">
            <span className="font-mono text-xs text-[#FF1E44] font-bold">
              {`0${index + 1} //`}
            </span>
            <span className="font-mono text-[11px] text-[#A1A1AA] uppercase tracking-wider font-semibold">
              {project.category}
            </span>
          </div>

          {isFlagship && (
            <span className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-gradient-to-r from-[#FF1E44]/20 to-[#E11D48]/20 text-[#FF1E44] border border-[#FF1E44]/40 font-mono text-[10px] font-extrabold shadow-[0_0_15px_rgba(255,30,68,0.2)]">
              <Sparkles className="w-3 h-3" />
              <span>FLAGSHIP PROJECT</span>
            </span>
          )}
        </div>

        {/* Media Preview Container */}
        <div className="relative w-full aspect-[16/10] my-6 rounded-2xl overflow-hidden bg-[#070709] border border-white/[0.08]">
          <Image
            src={project.coverImage}
            alt={`${project.title} Cover`}
            fill
            unoptimized
            sizes="(max-width: 768px) 100vw, 600px"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            priority={index === 0}
          />

          {/* Vignette overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#0E0C10] via-transparent to-transparent opacity-70" />

          {/* Live GitHub Stats Badge */}
          {stats && (
            <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between px-3.5 py-2 rounded-xl bg-[#070709]/90 border border-white/[0.12] backdrop-blur-xl font-mono text-[10px] text-[#F8FAFC] shadow-lg">
              <div className="flex items-center gap-3">
                <span className="flex items-center gap-1 text-[#FF1E44] font-bold">
                  <Star className="w-3 h-3 fill-[#FF1E44]" />
                  <span>{stats.stars}</span>
                </span>
                <span className="flex items-center gap-1 text-[#A1A1AA]">
                  <GitFork className="w-3 h-3" />
                  <span>{stats.forks}</span>
                </span>
                <span className="text-[#FB7185] font-semibold hidden sm:inline-block">
                  {stats.language}
                </span>
              </div>
              <span className="text-[#71717A]">
                Updated {formatDate(stats.updatedAt)}
              </span>
            </div>
          )}
        </div>

        {/* Project Content Body */}
        <div className="flex flex-col gap-3">
          <h3 className="font-syne font-bold text-2xl sm:text-3xl text-[#F8FAFC] leading-snug">
            {project.title}
          </h3>

          <p className="font-sans text-xs sm:text-sm text-[#A1A1AA] leading-relaxed">
            {project.description}
          </p>

          {/* Highlights Checklist */}
          {project.highlights && project.highlights.length > 0 && (
            <div className="flex flex-col gap-1.5 mt-3 pt-3 border-t border-white/[0.06]">
              {project.highlights.slice(0, 3).map((highlight) => (
                <div
                  key={highlight}
                  className="flex items-start gap-2 font-mono text-[11px] text-[#E2E8F0]"
                >
                  <span className="text-[#FF1E44] font-bold mt-0.5">›</span>
                  <span className="leading-snug">{highlight}</span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer: Tech Tags & Links */}
        <div className="mt-6 pt-5 border-t border-white/[0.08] flex flex-col gap-4">
          {/* Tech Stack Tags */}
          <div className="flex flex-wrap gap-1.5">
            {project.tech.map((t) => (
              <span
                key={t}
                className="font-mono text-[10px] sm:text-[11px] px-2.5 py-1 rounded-full bg-[#FF1E44]/10 text-[#FDA4AF] border border-[#FF1E44]/25 font-semibold"
              >
                {t}
              </span>
            ))}
          </div>

          {/* External Links */}
          <div className="flex items-center justify-between gap-3 pt-2">
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor-text="Code"
              className="flex items-center gap-2 font-mono text-xs text-[#F8FAFC] hover:text-[#FF1E44] transition-colors py-1 font-bold"
            >
              <GithubIcon className="w-4 h-4" />
              <span>SOURCE CODE</span>
            </a>

            {project.demoUrl ? (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor-text="Live"
                className="flex items-center gap-1.5 font-mono text-xs font-bold text-[#FF1E44] hover:underline"
              >
                <span>LIVE DEMO</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            ) : (
              <span className="font-mono text-[10px] text-[#71717A]">
                CASE STUDY
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
