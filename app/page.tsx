import React from "react";
import { HeroSection } from "@/components/sections/HeroSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { SkillsSection } from "@/components/sections/SkillsSection";
import { ProjectsRail } from "@/components/sections/ProjectsRail";
import { AchievementsSection } from "@/components/sections/AchievementsSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { SectionDivider } from "@/components/ui/SectionDivider";

export default function HomePage() {
  return (
    <>
      {/* 00 // HERO & 3D INTERACTIVE CANVAS */}
      <HeroSection />

      {/* SIGNATURE PULSE DIVIDER */}
      <SectionDivider index="01" label="ABOUT ME" />

      {/* 01 // ABOUT (SSR SERVER COMPONENT) */}
      <AboutSection />

      {/* SIGNATURE PULSE DIVIDER */}
      <SectionDivider index="02" label="SKILLS & STACK" />

      {/* 02 // SKILLS & DOMAINS (SSR SERVER COMPONENT) */}
      <SkillsSection />

      {/* SIGNATURE PULSE DIVIDER */}
      <SectionDivider index="03" label="FEATURED PROJECTS" />

      {/* 03 // PROJECTS HORIZONTAL RAIL (CLIENT COMPONENT) */}
      <ProjectsRail />

      {/* SIGNATURE PULSE DIVIDER */}
      <SectionDivider index="04" label="CERTIFICATIONS" />

      {/* 04 // ACHIEVEMENTS & CERTIFICATIONS (SSR SERVER COMPONENT) */}
      <AchievementsSection />

      {/* SIGNATURE PULSE DIVIDER */}
      <SectionDivider index="05" label="CONTACT" />

      {/* 05 // CONTACT (CLIENT COMPONENT) */}
      <ContactSection />
    </>
  );
}
