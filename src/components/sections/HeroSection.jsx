"use client";

import { motion } from "framer-motion";
import { ArrowRightIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useInView } from "react-intersection-observer";
import { useLanguage } from "../../lib/LanguageContext";
import { translations } from "../../lib/translations";

export default function HeroSection() {
  const { ref, inView } = useInView({
    threshold: 0.1,
    triggerOnce: true,
  });
  const { lang } = useLanguage();
  const t = translations[lang].home;
  const tc = translations[lang].common;

  return (
    <section
      ref={ref}
      data-hero-section
      className="relative w-full max-w-7xl mx-auto min-h-[60vh] lg:min-h-[60vh] flex items-center px-8 lg:px-12 py-10 sm:py-10"
    >
      <div className="flex flex-col lg:flex-row items-center justify-between gap-10 lg:gap-14 w-full">
        {/* Left Column — Copy */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
          className="lg:w-[61.8%] space-y-5 text-left"
        >
          <h1
            className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-[1.1]"
            style={{ fontFamily: 'var(--font-display)', letterSpacing: '-0.025em', overflowWrap: 'anywhere', color: 'var(--color-ink)' }}
          >
            {t.heroTitle.split("\n").map((line, i, arr) => (
              <span key={line}>
                {i === arr.length - 1 ? (
                  <span style={{ color: 'var(--color-accent)' }}>{line}</span>
                ) : (
                  line
                )}
                {i < arr.length - 1 && <br />}
              </span>
            ))}
          </h1>

          <div className="space-y-4 max-w-xl">
            <p className="text-sm leading-relaxed font-sans" style={{ color: 'var(--color-ink-2)' }}>
              <span className="font-semibold" style={{ color: 'var(--color-ink)' }}>Novarsity</span>{" "}
              {t.heroDesc}
            </p>

            <p
              className="text-xs font-sans border-l-2 pl-3 italic"
              style={{ color: 'var(--color-muted)', borderColor: 'var(--color-accent)' }}
            >
              {t.heroPhilosophy}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <Link
              href="/contact"
              className="group px-7 py-3 rounded-full font-medium flex items-center justify-center space-x-2 text-sm transition-[background-color,color] duration-[180ms]"
              style={{ background: 'var(--color-ink)', color: 'var(--color-paper)' }}
              onMouseEnter={e => {
                e.currentTarget.style.background = 'var(--color-accent)';
                e.currentTarget.style.color = 'var(--color-accent-ink, var(--color-paper))';
              }}
              onMouseLeave={e => {
                e.currentTarget.style.background = 'var(--color-ink)';
                e.currentTarget.style.color = 'var(--color-paper)';
              }}
            >
              <span>{tc.discussProject}</span>
              <ArrowRightIcon
                size={14}
                className="group-hover:translate-x-1 transition-transform"
              />
            </Link>
            <Link
              href="/projects"
              className="px-7 py-3 rounded-full font-medium flex items-center justify-center text-sm transition-[border-color,color] duration-[180ms]"
              style={{ border: '1px solid var(--color-rule)', background: 'transparent', color: 'var(--color-ink-2)' }}
              onMouseEnter={e => {
                e.currentTarget.style.borderColor = 'var(--color-accent)';
                e.currentTarget.style.color = 'var(--color-accent)';
              }}
              onMouseLeave={e => {
                e.currentTarget.style.borderColor = 'var(--color-rule)';
                e.currentTarget.style.color = 'var(--color-ink-2)';
              }}
            >
              <span>{tc.viewPortfolio}</span>
            </Link>
          </div>
        </motion.div>

        {/* Right Column — Framed Anime Hero Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={
            inView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.95 }
          }
          transition={{ delay: 0.15, duration: 0.6 }}
          className="lg:w-[38.2%] w-full flex items-center justify-center"
        >
          <div className="relative w-full max-w-sm aspect-square">
            {/* Rounded card frame */}
            <div
              className="relative h-full w-full overflow-hidden rounded-2xl"
              style={{ border: '1px solid var(--color-rule)', background: 'var(--color-paper)' }}
            >
              {/* Subtle dot texture */}
              <div className="absolute inset-0 image-dot opacity-[0.12]" />

              <Image
                src="/shiroko-up-lift.png"
                alt="Novarsity mascot"
                width={656}
                height={652}
                priority
                sizes="(max-width: 1024px) 90vw, 32rem"
                className="absolute inset-0 h-full w-full object-contain object-bottom drop-shadow-2xl"
              />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
