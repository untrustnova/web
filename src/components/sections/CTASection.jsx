"use client";

import { ArrowRightIcon, MailIcon, MessageSquare } from "lucide-react";
import Link from "next/link";
import { useLanguage } from "../../lib/LanguageContext";
import { translations } from "../../lib/translations";

export default function CTASection() {
  const { lang } = useLanguage();
  const t = translations[lang].home;

  return (
    <section className="w-full max-w-5xl mx-auto px-6 sm:px-8 lg:px-12 pb-20 sm:pb-28">
      <div
        className="overflow-hidden rounded-3xl text-white text-center"
        style={{ background: 'var(--color-surface-dark)' }}
      >
        <div className="px-8 py-14 sm:py-16 max-w-2xl mx-auto space-y-6">
          <h2
            className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight leading-tight"
            style={{ fontFamily: 'var(--font-display)', letterSpacing: '-0.025em' }}
          >
            {t.ctaTitle}
          </h2>
          <p className="text-sm text-white/70 font-sans leading-relaxed">
            {t.ctaDesc}
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
            <Link
              href="/contact"
              className="group px-7 py-3 bg-[var(--color-accent)] text-[var(--color-accent-ink)] rounded-full font-medium hover:bg-[var(--color-accent-hover)] transition-[background-color] duration-[180ms] flex items-center justify-center space-x-2 text-sm"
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
              className="px-7 py-3 border border-white/20 bg-transparent text-white/80 hover:bg-white/10 rounded-full font-medium transition-[background-color] duration-[180ms] flex items-center justify-center gap-2 text-sm"
            >
              <MessageSquare size={16} />
              <span>{t.ctaDiscord}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
