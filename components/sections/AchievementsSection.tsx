import React from "react";
import Image from "next/image";
import { certifications } from "@/lib/data/achievements";
import { CheckCircle2, ExternalLink } from "lucide-react";

// Server Component: Rendered on server from lib/data/achievements.ts
export function AchievementsSection() {
  return (
    <section id="achievements" className="relative w-full py-20 px-4 sm:px-8 max-w-7xl mx-auto">
      
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-8 border-b border-white/[0.08]">
        <div>
          <div className="flex items-center gap-2 font-mono text-xs text-[#FF1E44] uppercase tracking-widest mb-3">
            <span className="w-2 h-2 rounded-full bg-[#FF1E44] shadow-[0_0_8px_rgba(255,30,68,0.8)]" />
            <span>04 // CERTIFICATIONS &amp; CREDENTIALS</span>
          </div>
          <h2 className="font-syne font-extrabold text-4xl sm:text-5xl md:text-6xl text-[#F8FAFC] tracking-tight">
            Verified Professional <span className="text-gradient-red">Certifications.</span>
          </h2>
        </div>
        <p className="font-mono text-xs text-[#A1A1AA] max-w-xs md:text-right">
          INDUSTRY-RECOGNIZED CREDENTIALS
        </p>
      </div>

      {/* Certifications Grid (Google Cybersecurity + IBM Full Stack) */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 pt-14">
        {certifications.map((cert, idx) => (
          <div
            key={cert.title}
            className={`p-8 sm:p-10 rounded-3xl glass-panel flex flex-col justify-between gap-8 relative overflow-hidden group transition-all duration-300 shadow-2xl ${
              idx === 0
                ? "hover:border-[#FF1E44]/60 hover:shadow-[0_0_40px_rgba(255,30,68,0.25)]"
                : "hover:border-[#FB7185]/60 hover:shadow-[0_0_40px_rgba(251,113,133,0.25)]"
            }`}
          >
            {/* Top Badge & Issuer */}
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="relative w-12 h-12 shrink-0 flex items-center justify-center">
                  <Image
                    src={cert.logo}
                    alt={`${cert.issuer} Logo`}
                    fill
                    unoptimized
                    className="object-contain"
                  />
                </div>
                <div>
                  <span
                    className={`font-mono text-xs font-bold ${
                      idx === 0 ? "text-[#FF1E44]" : "text-[#FB7185]"
                    }`}
                  >
                    {cert.issuer}
                  </span>
                  <p className="font-mono text-xs text-[#A1A1AA] mt-0.5">
                    {cert.issuedDate}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <span className="font-mono text-[10px] px-3 py-1 rounded-full bg-[#070709] border border-white/[0.1] text-[#A1A1AA] font-bold">
                  {cert.badgeCode}
                </span>
                {cert.credentialUrl && (
                  <a
                    href={cert.credentialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1 font-mono text-xs text-[#A1A1AA] hover:text-[#FF1E44] transition-colors font-bold px-2 py-1"
                  >
                    <span>VERIFY</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                )}
              </div>
            </div>

            {/* Title & Description */}
            <div className="space-y-3">
              <h3 className="font-syne font-bold text-2xl text-[#F8FAFC] group-hover:text-white transition-colors leading-snug">
                {cert.title}
              </h3>
              <p className="font-sans text-xs sm:text-sm text-[#A1A1AA] leading-relaxed">
                {cert.description}
              </p>
            </div>

            {/* Validated Skills Acquired Grid */}
            <div className="pt-6 border-t border-white/[0.08] space-y-3.5">
              <span className="font-mono text-[11px] text-[#71717A] uppercase tracking-wider font-bold block">
                Validated Skills:
              </span>
              <div className="grid grid-cols-2 gap-2.5">
                {cert.skillsAcquired.map((skill) => (
                  <div
                    key={skill}
                    className="flex items-center gap-2 font-mono text-[11px] text-[#E2E8F0]"
                  >
                    <CheckCircle2
                      className={`w-3.5 h-3.5 shrink-0 ${
                        idx === 0 ? "text-[#FF1E44]" : "text-[#FB7185]"
                      }`}
                    />
                    <span className="truncate">{skill}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
