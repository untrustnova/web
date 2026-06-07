"use client";

import HeroSection from "../components/sections/HeroSection";
import TimelineSection from "../components/sections/TimelineSection";
import ServicesSection from "../components/sections/ServicesSection";
import ProjectsSection from "../components/sections/ProjectsSection";
import TeamSection from "../components/sections/TeamSection";
import CTASection from "../components/sections/CTASection";

export default function Homepage() {
  return (
    <div className="w-full relative">
      {/* Background dot pattern */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute inset-0 bg-background" />
        <div className="absolute inset-0 image-dot opacity-[0.25]" />
      </div>

      <HeroSection />
      <TimelineSection />
      <ServicesSection />
      <TeamSection />
      <ProjectsSection />
      <CTASection />
    </div>
  );
}
