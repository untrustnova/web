"use client";

import Link from "next/link";
import { MailIcon, ArrowRightIcon } from "lucide-react";
import { IconBrandDiscord } from "@tabler/icons-react";
import { useLanguage } from "../../lib/LanguageContext";
import { translations } from "../../lib/translations";

export default function CTASection() {
  const { lang } = useLanguage();
  const t = translations[lang].home;

  return (
    <section className="w-full max-w-5xl mx-auto px-6 sm:px-8 lg:px-12 pb-20 sm:pb-28">
      <div className="relative overflow-hidden rounded-3xl text-white text-center"
        style={{ background: "linear-gradient(135deg, #1a3a5c 0%, #0e2540 40%, #0b1e35 100%)" }}
      >
        {/* Decorative blobs */}
        <div className="absolute top-0 left-1/3 w-64 h-64 bg-primary/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 right-1/4 w-48 h-48 bg-accent/15 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 px-8 py-14 sm:py-16 max-w-2xl mx-auto space-y-6">
          <div className="inline-flex items-center px-3 py-1 rounded-full bg-white/10 border border-white/15 text-xs font-semibold uppercase tracking-wider text-white/70">
            {lang === "id" ? "Hubungi Kami" : "Get in Touch"}
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight leading-tight">
            {t.ctaTitle}
          </h2>
          <p className="text-sm text-white/70 font-sans leading-relaxed">
            {t.ctaDesc}
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
            <Link
              href="/contact"
              className="group px-7 py-3 bg-primary text-white rounded-full font-medium hover:bg-primary-hover transition-all duration-300 flex items-center justify-center space-x-2 shadow-lg shadow-primary/30 text-sm"
            >
              <MailIcon size={14} />
              <span>{t.ctaBtn}</span>
              <ArrowRightIcon
                size={13}
                className="group-hover:translate-x-1 transition-transform"
              />
            </Link>
            <a
              href="https://discord.gg/untrustnova"
              target="_blank"
              rel="noopener noreferrer"
              className="px-7 py-3 border border-white/20 bg-white/8 hover:bg-white/15 rounded-full font-medium transition-colors flex items-center justify-center gap-2 text-sm text-white/90"
            >
              <IconBrandDiscord size={16} />
              <span>{t.ctaDiscord}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
