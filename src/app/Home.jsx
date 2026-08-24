"use client";

import { useCallback, useEffect, useRef } from "react";
import { useInView } from "react-intersection-observer";
import CTASection from "../components/sections/CTASection";
import HeroSection from "../components/sections/HeroSection";
import IntroShowcase from "../components/sections/IntroShowcase";
import ProjectsSection from "../components/sections/ProjectsSection";
import ServicesSection from "../components/sections/ServicesSection";
import TeamSection from "../components/sections/TeamSection";
import TimelineSection from "../components/sections/TimelineSection";
import { useIntro } from "../lib/IntroContext";

export default function Homepage() {
  const { setIsIntroActive } = useIntro();
  const { ref, inView } = useInView({
    threshold: 0.1,
    triggerOnce: true,
  });

  const interactedRef = useRef(false);
  const autoScrollActiveRef = useRef(false);
  const timersRef = useRef([]);

  useEffect(() => {
    if (inView) {
      setIsIntroActive(false);
    }
  }, [inView, setIsIntroActive]);

  const clearTimers = useCallback(() => {
    timersRef.current.forEach(clearTimeout);
    timersRef.current = [];
  }, []);

  const runAutoScroll = useCallback(async () => {
    if (autoScrollActiveRef.current) return;
    autoScrollActiveRef.current = true;
    clearTimers();

    const introRoot = document.querySelector("[data-intro-showcase]");
    const heroSection = document.querySelector("[data-hero-section]");

    if (!introRoot || !heroSection) {
      autoScrollActiveRef.current = false;
      return;
    }

    const sections = introRoot.querySelectorAll("section");

    for (const section of sections) {
      if (interactedRef.current) break;
      section.scrollIntoView({ behavior: "smooth", block: "start" });
      await new Promise((resolve) => {
        const id = setTimeout(resolve, 2400);
        timersRef.current.push(id);
      });
    }

    if (!interactedRef.current && heroSection) {
      heroSection.scrollIntoView({ behavior: "smooth", block: "start" });
      await new Promise((resolve) => {
        const id = setTimeout(resolve, 1200);
        timersRef.current.push(id);
      });
      setIsIntroActive(false);
    }

    autoScrollActiveRef.current = false;
  }, [clearTimers, setIsIntroActive]);

  useEffect(() => {
    const markInteracted = () => {
      interactedRef.current = true;
      clearTimers();
    };

    const events = ["wheel", "touchmove", "touchstart", "keydown"];
    events.forEach((event) => {
      window.addEventListener(event, markInteracted, {
        passive: true,
        once: true,
      });
    });

    const idleTimer = setTimeout(() => {
      if (!interactedRef.current) {
        runAutoScroll();
      }
    }, 10000);

    timersRef.current.push(idleTimer);

    return () => {
      clearTimers();
      events.forEach((event) => {
        window.removeEventListener(event, markInteracted);
      });
    };
  }, [clearTimers, runAutoScroll]);

  return (
    <div className="w-full relative">
      {/* Background dot pattern */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute inset-0 bg-background" />
        <div className="absolute inset-0 image-dot opacity-[0.25]" />
      </div>

      <IntroShowcase />
      <div ref={ref}>
        <HeroSection />
      </div>
      <TimelineSection />
      <ServicesSection />
      <TeamSection />
      <ProjectsSection />
      <CTASection />
    </div>
  );
}
