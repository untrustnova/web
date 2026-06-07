"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ChevronRightIcon } from "lucide-react";
import { useLanguage } from "../../lib/LanguageContext";
import { translations } from "../../lib/translations";
import { services } from "../../data/homepage";

export default function ServicesSection() {
  const { lang } = useLanguage();
  const t = translations[lang].home;
  const ts = translations[lang].services;

  // Get localized service data from translations, merge icon/cli from homepage.js
  const localizedServices = ts.list.map((localService, idx) => ({
    ...localService,
    icon: services[idx]?.icon,
    cli: services[idx]?.cli,
  }));

  return (
    <section
      id="services"
      className="w-full max-w-7xl mx-auto px-8 lg:px-12 py-24 sm:py-32"
    >
      <div className="flex flex-col lg:flex-row gap-12 lg:gap-16 items-start w-full">
        {/* Left Column (Sticky Sidebar) */}
        <div className="lg:w-[38.2%] space-y-4 lg:sticky lg:top-24">
          <div className="text-primary text-xs font-semibold tracking-wider font-sans uppercase">
            {t.servicesSubtitle}
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-brand-black tracking-tight leading-[1.2]">
            {t.servicesTitle.split("\n").map((line, i, arr) => (
              <span key={line}>
                {line}
                {i < arr.length - 1 && <br className="hidden sm:inline" />}
              </span>
            ))}
          </h2>
          <p className="text-foreground/80 font-sans text-sm leading-relaxed">
            {t.servicesDesc}
          </p>
          <div className="pt-1">
            <Link
              href="/services"
              className="inline-flex items-center px-4.5 py-2 bg-primary-light dark:bg-primary/20 text-primary hover:bg-primary hover:text-white rounded-full text-xs font-semibold transition-all duration-200"
            >
              <span>{t.servicesBtn}</span>
              <ChevronRightIcon size={12} className="ml-1" />
            </Link>
          </div>
        </div>

        {/* Right Column (Service Cards) */}
        <div className="lg:w-[61.8%] grid grid-cols-1 sm:grid-cols-2 gap-5 w-full">
          {localizedServices.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05, duration: 0.4 }}
              className="group relative p-5 bg-white dark:bg-brand-gray/40 rounded-xl border border-brand-border hover:-translate-y-0.5 hover:shadow-md transition-all duration-300 flex flex-col justify-between"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="w-10 h-10 rounded-lg bg-primary/5 text-primary flex items-center justify-center transition-all duration-300 group-hover:bg-primary group-hover:text-white group-hover:scale-105">
                    {service.icon}
                  </div>
                  {service.active ? (
                    <span className="px-2 py-0.5 rounded-full text-[8px] font-bold uppercase tracking-wider bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
                      {ts.activeFocus}
                    </span>
                  ) : (
                    <span className="px-2 py-0.5 rounded-full text-[8px] font-bold uppercase tracking-wider bg-gray-500/10 text-gray-400 border border-gray-500/20">
                      {ts.futureExpansion}
                    </span>
                  )}
                </div>
                <h3 className="text-base font-bold text-brand-black">
                  {service.title}
                </h3>
                <p className="text-[10px] font-mono text-brand-border/80 leading-relaxed">
                  {service.cli}
                </p>
                <p className="text-xs text-foreground/60 font-sans leading-relaxed">
                  {service.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
