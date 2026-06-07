"use client";

import { motion } from "framer-motion";
import { ArrowRightIcon, CodeIcon, UsersIcon, ZapIcon } from "lucide-react";
import Link from "next/link";
import { useLanguage } from "../../lib/LanguageContext";
import { translations } from "../../lib/translations";

const miniStats = [
  {
    icon: <ZapIcon size={14} className="text-primary" />,
    label: "Projects Delivered",
    value: "20+",
  },
  {
    icon: <UsersIcon size={14} className="text-primary" />,
    label: "Team Members",
    value: "3",
  },
  {
    icon: <CodeIcon size={14} className="text-primary" />,
    label: "Response Time",
    value: "< 24h",
  },
];

const techStack = ["Next.js", "Laravel", "Go", "React Native"];

export default function HeroSection() {
  const { lang } = useLanguage();
  const t = translations[lang].home;
  const tc = translations[lang].common;

  return (
    <section className="relative w-full max-w-7xl mx-auto min-h-[60vh] lg:min-h-[60vh] flex items-center px-8 lg:px-12 py-10 sm:py-10">
      <div className="flex flex-col lg:flex-row items-center justify-between gap-10 w-full">
        {/* Left Column */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="lg:w-[61.8%] space-y-5 text-left"
        >
          <div className="inline-flex flex-wrap items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary-light dark:bg-primary/20 text-primary text-[10px] sm:text-[11px] font-semibold tracking-wide font-sans">
            <span className="uppercase tracking-wider font-bold">
              The Vibe:
            </span>
            <span className="text-foreground/70 normal-case italic font-normal">
              "{t.vibe}"
            </span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-brand-black leading-[1.12]">
            {t.heroTitle.split("\n").map((line, i, arr) => (
              <span key={line}>
                {i === arr.length - 1 ? (
                  <span className="text-primary">{line}</span>
                ) : (
                  line
                )}
                {i < arr.length - 1 && <br />}
              </span>
            ))}
          </h1>

          <div className="space-y-4 max-w-xl">
            <p className="text-sm text-foreground/80 leading-relaxed font-sans">
              <span className="font-semibold text-brand-black">Novarsity</span>{" "}
              {t.heroDesc}
            </p>

            <p className="text-xs text-foreground/60 font-sans border-l-2 border-primary/40 pl-3 italic">
              {t.heroPhilosophy}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <Link
              href="/contact"
              className="group px-7 py-3 bg-brand-black text-white dark:bg-white dark:text-black rounded-full font-medium hover:bg-primary hover:text-white dark:hover:bg-primary dark:hover:text-white transition-all duration-300 flex items-center justify-center space-x-2 shadow-lg hover:shadow-primary/10 text-sm"
            >
              <span>{tc.discussProject}</span>
              <ArrowRightIcon
                size={14}
                className="group-hover:translate-x-1 transition-transform"
              />
            </Link>
            <Link
              href="/projects"
              className="px-7 py-3 border border-brand-border bg-white dark:bg-brand-gray text-foreground/70 rounded-full font-medium hover:border-primary hover:text-primary transition-all duration-300 flex items-center justify-center text-sm"
            >
              <span>{tc.viewPortfolio}</span>
            </Link>
          </div>

          {/* <div className="pt-4 font-mono text-[10px] text-foreground/50">
            ❯ all systems nominal — novarsity v0.1.0
          </div> */}
        </motion.div>

        {/* Right Column — Mini Dashboard */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="lg:w-[38.2%] w-full flex items-center justify-center"
        >
          <div className="w-full max-w-xs space-y-3">
            {/* Status Indicator */}
            <div className="flex items-center gap-2.5 px-4 py-2.5 bg-white dark:bg-brand-gray/40 border border-brand-border rounded-xl text-xs font-mono">
              <span className="relative flex h-2 w-2">
                <span className="animate-pulse absolute inline-flex h-full w-full rounded-full bg-primary opacity-60" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary" />
              </span>
              <span className="text-foreground/60">status:</span>
              <span className="text-primary font-bold">ready to collaborate</span>
            </div>

            {/* Mini Stats */}
            <div className="grid grid-cols-3 gap-2">
              {miniStats.map((stat) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4, duration: 0.4 }}
                  className="flex flex-col items-center justify-center gap-1 p-3 bg-white dark:bg-brand-gray/40 border border-brand-border rounded-xl text-center"
                >
                  {stat.icon}
                  <span className="text-base font-bold text-brand-black leading-none">
                    {stat.value}
                  </span>
                  <span className="text-[9px] text-foreground/50 font-sans leading-tight">
                    {stat.label}
                  </span>
                </motion.div>
              ))}
            </div>

            {/* Tech Stack Chips */}
            <div className="p-3.5 bg-white dark:bg-brand-gray/40 border border-brand-border rounded-xl space-y-2">
              <span className="text-[9px] font-bold uppercase tracking-wider text-foreground/40 font-sans">
                Core Stack
              </span>
              <div className="flex flex-wrap gap-1.5">
                {techStack.map((tech) => (
                  <span
                    key={tech}
                    className="px-2 py-0.5 rounded-md bg-primary/8 dark:bg-primary/15 text-primary text-[10px] font-semibold font-mono border border-primary/20"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
