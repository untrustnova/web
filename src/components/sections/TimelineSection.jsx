"use client";

import { motion } from "framer-motion";
import { useLanguage } from "../../lib/LanguageContext";
import { translations } from "../../lib/translations";

export default function TimelineSection() {
  const { lang } = useLanguage();
  const t = translations[lang].home;

  // All timeline items except the last one (which is the "Present Day" entry)
  const pastItems = t.timeline.slice(0, -1);
  const currentItem = t.timeline[t.timeline.length - 1];

  return (
    <section className="w-full max-w-7xl mx-auto px-8 lg:px-12 py-24 sm:py-32 border-b border-brand-border/40">
      <div className="flex flex-col lg:flex-row gap-12 lg:gap-16 items-start w-full">
        {/* Left Column */}
        <div className="lg:w-[38.2%] space-y-4">
          <div className="text-primary text-xs font-semibold tracking-wider font-sans uppercase">
            {translations[lang].common.aboutUs}
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-brand-black tracking-tight leading-[1.2]">
            {t.aboutTitle.split("\n").map((line, i, arr) => (
              <span key={line}>
                {i === arr.length - 1 ? (
                  <span className="text-primary">{line}</span>
                ) : (
                  line
                )}
                {i < arr.length - 1 && <br />}
              </span>
            ))}
          </h2>
          <p className="text-sm text-foreground/80 font-sans leading-relaxed">
            {t.aboutDesc1}
          </p>
          <p className="text-xs text-foreground/60 font-sans leading-relaxed">
            {t.aboutDesc2}
          </p>
        </div>

        {/* Right Column (Timeline) */}
        <div className="lg:w-[61.8%] w-full relative pl-6 sm:pl-8 border-l border-brand-border/60 ml-2 sm:ml-4 py-2 space-y-12">
          {pastItems.map((item, idx) => (
            <motion.div
              key={item.title}
              className="relative group"
              initial={{ opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.4 }}
            >
              <div className="absolute -left-[31px] sm:-left-[39px] top-1.5 w-4.5 h-4.5 rounded-full border-4 border-white dark:border-[#0d0e12] bg-primary group-hover:scale-110 transition-transform duration-200 shadow-sm" />

              <div className="space-y-1.5">
                <span className="inline-block px-2.5 py-0.5 rounded bg-primary-light dark:bg-primary/20 text-primary text-[10px] font-bold font-sans">
                  {item.date}
                </span>
                <h3 className="text-base font-bold text-brand-black">
                  {item.title}
                </h3>
                <p className="text-xs text-foreground/60 font-sans max-w-xl leading-relaxed">
                  {item.desc}
                </p>
              </div>
            </motion.div>
          ))}

          {/* Current Status (Present Day) */}
          <motion.div
            className="relative group"
            initial={{ opacity: 0, x: -10 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: pastItems.length * 0.1, duration: 0.4 }}
          >
            <div className="absolute -left-[31px] sm:-left-[39px] top-1.5 w-4.5 h-4.5 rounded-full border-4 border-white dark:border-[#0d0e12] bg-emerald-500 group-hover:scale-110 transition-transform duration-200 shadow-sm">
              <div className="absolute inset-0 animate-ping rounded-full bg-emerald-400 opacity-75" />
            </div>

            <div className="space-y-1.5">
              <span className="inline-block px-2.5 py-0.5 rounded bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-[10px] font-bold font-sans">
                {currentItem.date}
              </span>
              <h3 className="text-base font-bold text-brand-black flex items-center gap-1.5">
                {currentItem.title}
              </h3>
              <p className="text-xs text-foreground/60 font-sans max-w-xl leading-relaxed">
                {currentItem.desc}
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
