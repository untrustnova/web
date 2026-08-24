"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";

const INTRO_ITEMS = [
  {
    label: "Where",
    bg: "from-surface-dark via-surface-cta to-background",
  },
  {
    label: "Design & Engineering",
    bg: "from-surface-cta via-surface-dark to-surface-cta",
  },
  {
    label: "Curiosity Meet",
    bg: "from-surface-dark via-background to-background",
  },
];

export default function IntroShowcase() {
  return (
    <div data-intro-showcase className="w-full">
      {INTRO_ITEMS.map((item, index) => (
        <IntroBlock key={item.label} {...item} index={index} />
      ))}
    </div>
  );
}

function IntroBlock({ label, bg, index }) {
  const { ref, inView } = useInView({
    threshold: 0.45,
    triggerOnce: true,
  });

  return (
    <section
      ref={ref}
      className={`relative min-h-screen w-full flex items-center justify-center bg-gradient-to-b ${bg}`}
    >
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-accent/10 rounded-full blur-[100px]" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 60, scale: 0.92 }}
        animate={
          inView
            ? { opacity: 1, y: 0, scale: 1 }
            : { opacity: 0, y: 60, scale: 0.92 }
        }
        transition={{
          duration: 1,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="relative z-10 text-center px-6"
      >
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="text-5xl sm:text-7xl lg:text-[7rem] font-extrabold tracking-tighter text-white drop-shadow-[0_4px_20px_rgba(0,0,0,0.35)]"
        >
          {label}
        </motion.h1>
        <motion.div
          initial={{ scaleX: 0 }}
          animate={inView ? { scaleX: 1 } : { scaleX: 0 }}
          transition={{ delay: 0.35, duration: 0.7, ease: "easeOut" }}
          className="mt-6 h-1 w-16 mx-auto rounded-full bg-primary origin-center"
        />

        {index === 0 && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={
              inView ? { opacity: 1, y: [0, 12, 0] } : { opacity: 0, y: 10 }
            }
            transition={
              inView
                ? {
                    delay: 0.9,
                    duration: 1.8,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }
                : {}
            }
            className="mt-16 text-white/70"
          >
            <svg
              role="img"
              aria-label="Scroll"
              xmlns="http://www.w3.org/2000/svg"
              className="w-6 h-6 mx-auto"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M19 14l-7 7m0 0l-7-7m7 7V3"
              />
            </svg>
          </motion.div>
        )}
      </motion.div>
    </section>
  );
}
