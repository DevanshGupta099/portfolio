import React from "react";
import Image from "next/image";
import { profile } from "@/lib/data/profile";
import { GraduationCap, Layout, Server, Cpu, ArrowUpRight, MapPin } from "lucide-react";

// Server Component: Rendered on server from lib/data/profile.ts
export function AboutSection() {
  return (
    <section id="about" className="relative w-full py-20 px-4 sm:px-8 max-w-7xl mx-auto">
      
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-8 border-b border-white/[0.08]">
        <div>
          <div className="flex items-center gap-2 font-mono text-xs text-[#FF1E44] uppercase tracking-widest mb-3">
            <span className="w-2 h-2 rounded-full bg-[#FF1E44] shadow-[0_0_8px_rgba(255,30,68,0.8)]" />
            <span>01 // ABOUT ME &amp; BACKGROUND</span>
          </div>
          <h2 className="font-syne font-extrabold text-4xl sm:text-5xl md:text-6xl text-[#F8FAFC] tracking-tight max-w-3xl">
            Full-Stack, Architecture &amp; <span className="text-gradient-red">Applied AI.</span>
          </h2>
        </div>
        <p className="font-mono text-xs text-[#A1A1AA] max-w-xs md:text-right">
          ENGINEERING BACKGROUND
        </p>
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 pt-14 items-start">
        
        {/* Left Column: Portrait & Education Stack */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          
          {/* Portrait & Dynamic Video Avatar Container */}
          <div className="relative w-full aspect-[4/5] rounded-3xl overflow-hidden glass-panel border-white/[0.12] group shadow-2xl bg-[#0E0C10]">
            <video
              src="/media/profile-avatar.mp4"
              autoPlay
              loop
              muted
              playsInline
              preload="auto"
              aria-label="Devansh Gupta Profile Video"
              className="w-full h-full object-cover object-center group-hover:scale-105 transition-all duration-700"
            >
              <track kind="captions" srcLang="en" label="No speech" default />
            </video>

            {/* Crimson Ambient Light */}
            <div className="absolute top-0 right-0 w-44 h-44 bg-gradient-to-bl from-[#FF1E44]/25 via-transparent to-transparent z-10 pointer-events-none" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#070709] via-transparent to-transparent opacity-60 z-10 pointer-events-none" />

            {/* Bottom ID Card */}
            <div className="absolute inset-x-4 bottom-4 z-20 p-5 rounded-2xl bg-[#070709]/90 border border-white/[0.12] backdrop-blur-xl flex items-center justify-between shadow-[0_0_25px_rgba(0,0,0,0.8)]">
              <div>
                <p className="font-syne font-bold text-base text-[#F8FAFC]">
                  {profile.name}
                </p>
                <p className="font-mono text-xs text-[#FB7185] font-semibold">
                  {profile.role}
                </p>
              </div>
            </div>
          </div>

          {/* Academic Records Container (MCA + BCA) */}
          <div className="p-7 rounded-3xl glass-panel border-white/[0.08] flex flex-col gap-5 hover:border-[#FF1E44]/40 transition-colors">
            <div className="flex items-center gap-2 font-mono text-xs text-[#FF1E44]">
              <GraduationCap className="w-4 h-4" />
              <span className="uppercase tracking-wider font-bold">Academic Background</span>
            </div>

            <div className="flex flex-col gap-5">
              {profile.education.map((edu, idx) => (
                <div
                  key={edu.degree}
                  className={`flex flex-col gap-1.5 ${
                    idx > 0 ? "pt-4 border-t border-white/[0.08]" : ""
                  }`}
                >
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="font-syne font-bold text-lg text-[#F8FAFC]">
                      {edu.degree}
                    </h3>
                    <span className="font-mono text-[10px] px-2 py-0.5 rounded bg-[#FF1E44]/10 text-[#FF1E44] border border-[#FF1E44]/20 font-bold shrink-0">
                      {edu.status}
                    </span>
                  </div>
                  <p className="font-mono text-xs text-[#FB7185] font-semibold">
                    {edu.institution} · {edu.period}
                  </p>
                  <p className="font-sans text-xs text-[#A1A1AA] leading-relaxed mt-1">
                    {edu.focus}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Bio Narrative & Technical Pillars */}
        <div className="lg:col-span-7 flex flex-col gap-8">
          
          {/* Bio Narrative */}
          <div className="space-y-5 font-sans text-base sm:text-lg text-[#F8FAFC]/90 leading-relaxed">
            <p className="font-space font-medium text-2xl sm:text-3xl text-[#F8FAFC] leading-snug">
              &ldquo;I build production-grade applications end to end — connecting intuitive user experiences with high-throughput backend architecture.&rdquo;
            </p>
            <p className="text-[#A1A1AA] text-base leading-relaxed">
              {profile.bio}
            </p>
          </div>

          {/* Technical Pillars Grid: Full-Stack, Architecture, Applied AI */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-2">
            
            <div className="p-6 rounded-2xl glass-panel border-white/[0.08] flex flex-col gap-3 hover:border-[#FF1E44]/50 transition-colors">
              <div className="w-10 h-10 rounded-xl bg-[#FF1E44]/10 border border-[#FF1E44]/30 flex items-center justify-center text-[#FF1E44] mb-1">
                <Layout className="w-5 h-5" />
              </div>
              <h4 className="font-syne font-bold text-lg text-[#F8FAFC]">
                Full-Stack Web Engineering
              </h4>
              <p className="font-sans text-xs text-[#A1A1AA] leading-relaxed">
                Crafting reactive Next.js and React interfaces with TypeScript, modular component architectures, fluid micro-interactions, and optimized server-side rendering.
              </p>
            </div>

            <div className="p-6 rounded-2xl glass-panel border-white/[0.08] flex flex-col gap-3 hover:border-[#FB7185]/50 transition-colors">
              <div className="w-10 h-10 rounded-xl bg-[#FB7185]/10 border border-[#FB7185]/30 flex items-center justify-center text-[#FB7185] mb-1">
                <Server className="w-5 h-5" />
              </div>
              <h4 className="font-syne font-bold text-lg text-[#F8FAFC]">
                System Architecture &amp; Backend
              </h4>
              <p className="font-sans text-xs text-[#A1A1AA] leading-relaxed">
                Designing distributed backend services with FastAPI and Node.js, utilizing Redis caching, relational/document persistence, and rate-limited API gateways.
              </p>
            </div>

            <div className="p-6 rounded-2xl glass-panel border-white/[0.08] flex flex-col gap-3 sm:col-span-2 hover:border-[#FF1E44]/50 transition-colors">
              <div className="w-10 h-10 rounded-xl bg-[#FF1E44]/10 border border-[#FF1E44]/30 flex items-center justify-center text-[#FF1E44] mb-1">
                <Cpu className="w-5 h-5" />
              </div>
              <h4 className="font-syne font-bold text-lg text-[#F8FAFC]">
                Applied AI &amp; Machine Learning Integration
              </h4>
              <p className="font-sans text-xs text-[#A1A1AA] leading-relaxed">
                Integrating multi-model LLM evaluation pipelines (Gemini + Grok dual arbitration), OCR document extraction, and real-time YOLO11 vision systems into production software.
              </p>
            </div>
          </div>

          {/* Location & Status Dispatch */}
          <div className="p-5 rounded-2xl glass-panel border-white/[0.08] flex flex-wrap items-center justify-between gap-4 font-mono text-xs">
            <div className="flex items-center gap-2.5 text-[#A1A1AA]">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#FF1E44] opacity-70"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#FF1E44]"></span>
              </span>
              <span className="flex items-center gap-1.5 text-[#E2E8F0]">
                <MapPin className="w-3.5 h-3.5 text-[#FF1E44]" />
                <span>{profile.location}</span>
              </span>
            </div>
            <a
              href="#contact"
              className="flex items-center gap-2 text-[#FF1E44] font-bold hover:underline"
            >
              <span>GET IN TOUCH</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>

        </div>
      </div>
    </section>
  );
}
