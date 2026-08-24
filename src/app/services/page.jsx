"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { services } from "../../data/homepage";
import { useLanguage } from "../../lib/LanguageContext";
import { translations } from "../../lib/translations";

export default function ServicesPage() {
  const { lang } = useLanguage();
  const t = translations[lang].services;

  // Get localized service list from translations, merge icon from homepage data
  const localizedServices = t.list.map((localService, idx) => ({
    ...localService,
    icon: services[idx]?.icon,
    cli: services[idx]?.cli,
  }));

  return (
    <div className="py-14 bg-background relative">
      <div className="absolute inset-0 image-dot opacity-[0.15] -z-10" />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        {/* Hero Section */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-4">
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-brand-black" style={{ fontFamily: 'var(--font-display)', letterSpacing: '-0.025em' }}>
            {lang === "id" ? (
              <>
                Layanan <span style={{ color: 'var(--color-accent)' }}>Kami</span>
              </>
            ) : (
              <>
                Our <span style={{ color: 'var(--color-accent)' }}>Services</span>
              </>
            )}
          </h1>
          <p className="text-sm sm:text-base text-foreground/70 font-sans leading-relaxed">
            {t.desc}
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {localizedServices.map((service) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                delay: localizedServices.indexOf(service) * 0.07,
                duration: 0.4,
              }}
              className="group relative bg-white dark:bg-brand-gray/40 rounded-xl border border-brand-border p-6 hover:border-primary/50 hover:shadow-lg hover:shadow-primary/5 transition-[border-color,box-shadow] duration-[180ms] flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="inline-flex p-3 rounded-lg bg-primary/5 text-primary transition-[background-color,color] duration-[180ms] group-hover:bg-primary group-hover:text-white">
                    {service.icon}
                  </div>
                  {service.active ? (
                    <span className="px-2.5 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-wider bg-emerald-500/10 text-emerald-500 border border-emerald-500/20">
                      {t.activeFocus}
                    </span>
                  ) : (
                    <span className="px-2.5 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-wider bg-gray-500/10 text-gray-400 border border-gray-500/20">
                      {t.futureExpansion}
                    </span>
                  )}
                </div>
                <h3 className="text-lg font-bold text-brand-black mb-2.5">
                  {service.title}
                </h3>
                <p className="text-xs text-foreground/60 font-sans leading-relaxed mb-4">
                  {service.desc}
                </p>
                <div className="space-y-2.5 mb-6">
                  {service.features.map((feature) => (
                    <div
                      key={feature}
                      className="flex items-center text-[11px] text-foreground/70 font-sans"
                    >
                      <div className="w-1.5 h-1.5 rounded-full mr-3 shrink-0" style={{ background: 'var(--color-accent)' }} />
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
              <Link
                href="/contact"
                className="inline-flex items-center text-xs font-semibold text-primary hover:text-primary-hover group/link"
              >
                <span>
                  {service.active
                    ? lang === "id"
                      ? `Mulai ${service.title}`
                      : `Get started with ${service.title}`
                    : lang === "id"
                      ? `Diskusikan ${service.title}`
                      : `Discuss Future ${service.title}`}
                </span>
                <svg
                  aria-hidden="true"
                  className="w-3.5 h-3.5 ml-1.5 group-hover/link:translate-x-1 transition-transform"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M14 5l7 7m0 0l-7 7m7-7H3"
                  />
                </svg>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* CTA Section */}
        <div
          className="mt-16 text-white rounded-2xl p-10 text-center overflow-hidden"
          style={{ background: 'var(--color-surface-dark)' }}
        >
          <div className="space-y-5 max-w-2xl mx-auto">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight" style={{ fontFamily: 'var(--font-display)', letterSpacing: '-0.025em' }}>
              {t.ctaTitle}
            </h2>
            <p className="text-xs sm:text-sm text-white/60 font-sans leading-relaxed">
              {t.ctaDesc}
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center pt-1">
              <Link
                href="/contact"
                className="px-7 py-3 bg-primary text-white rounded-full font-medium hover:bg-primary-hover transition-colors shadow-lg shadow-primary/20 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                {t.ctaBtn}
              </Link>
              <Link
                href="/team"
                className="px-7 py-3 border border-white/20 bg-white/8 hover:bg-white/15 text-white rounded-full font-medium transition-colors text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                {lang === "id" ? "Temui Tim Kami" : "Meet Our Team"}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
