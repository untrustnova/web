"use client";

import { Check, ChevronRightIcon } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { homepageSamplePlans } from "../../data/homepage";
import { useLanguage } from "../../lib/LanguageContext";
import { translations } from "../../lib/translations";

export default function PricingSection() {
  const { lang } = useLanguage();
  const t = translations[lang].home;
  const tp = translations[lang].pricing;
  const [currency, setCurrency] = useState("USD");

  const formatPrice = (usdPrice) => {
    if (!usdPrice) return tp.enterpriseCustom;
    if (currency === "USD") return `$${usdPrice}`;
    // Use a realistic approximate rate; real-time handled by /pricing page
    return `Rp ${(usdPrice * 15500).toLocaleString("id-ID")}`;
  };

  return (
    <section
      id="pricing"
      className="w-full max-w-7xl mx-auto px-8 lg:px-12 py-24 sm:py-32 border-t border-brand-border/40"
    >
      <div className="max-w-3xl mx-auto text-center mb-10 space-y-2">
        <h2
          className="text-3xl sm:text-4xl font-bold text-brand-black"
          style={{ fontFamily: 'var(--font-display)', letterSpacing: '-0.025em' }}
        >
          {t.pricingTitle}
        </h2>
        <p className="text-foreground/80 font-sans text-sm">{t.pricingDesc}</p>

        {/* Currency Toggle */}
        <div className="flex justify-center items-center gap-3 pt-3">
          <span
            className={`text-xs font-semibold transition-colors duration-200 ${
              currency === "USD" ? "text-primary" : "text-foreground/40"
            }`}
          >
            USD ($)
          </span>
          <button
            type="button"
            onClick={() => setCurrency(currency === "USD" ? "IDR" : "USD")}
            className="w-11 h-6 rounded-full bg-brand-gray dark:bg-brand-gray/80 border border-brand-border/60 relative p-0.5 transition-colors duration-200 focus:outline-none"
            aria-label="Toggle currency"
          >
            <div
              className={`w-4.5 h-4.5 rounded-full bg-primary shadow-sm transform transition-transform duration-200 ${
                currency === "IDR" ? "translate-x-5" : "translate-x-0"
              }`}
            />
          </button>
          <span
            className={`text-xs font-semibold transition-colors duration-200 ${
              currency === "IDR" ? "text-primary" : "text-foreground/40"
            }`}
          >
            IDR (Rp)
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch pt-6">
        {homepageSamplePlans.map((plan) => (
          <div
            key={`${plan.serviceName}-${plan.name}`}
            className={`group relative p-6 sm:p-8 bg-white dark:bg-brand-gray/40 rounded-2xl border flex flex-col justify-between transition-[border-color] duration-[180ms] ${
              plan.popular
                ? "shadow-md shadow-primary/5"
                : "border-brand-border hover:border-[var(--color-accent)]"
            }`}
            style={plan.popular ? { borderColor: 'var(--color-accent)' } : undefined}
          >
            {plan.popular && (
              <div
                className="absolute -top-3.5 left-1/2 -translate-x-1/2 text-[10px] font-bold tracking-wider uppercase px-3.5 py-1 rounded-full shadow-md"
                style={{ background: 'var(--color-accent)', color: 'var(--color-accent-ink)' }}
              >
                Best Seller
              </div>
            )}

            <div className="space-y-6">
              <div className="space-y-2">
                {plan.serviceName && (
                  <div className="text-[10px] font-bold text-primary uppercase tracking-wider">
                    {plan.serviceName}
                  </div>
                )}
                <h3 className="text-lg font-bold text-brand-black">
                  {plan.name}
                </h3>
                <p className="text-xs text-foreground/60 font-sans leading-relaxed">
                  {plan.desc}
                </p>
              </div>

              <div className="flex items-baseline space-x-1">
                {plan.isCustom || plan.name === "Enterprise" ? (
                  <span
                    className="text-3xl sm:text-4xl font-extrabold text-brand-black"
                    style={{ fontVariantNumeric: 'tabular-nums', fontFamily: 'var(--font-display)' }}
                  >
                    {tp.enterpriseCustom}
                  </span>
                ) : (
                  <>
                    <span
                      className="text-3xl sm:text-4xl font-extrabold text-brand-black"
                      style={{ fontVariantNumeric: 'tabular-nums', fontFamily: 'var(--font-display)' }}
                    >
                      {formatPrice(plan.usdPrice)}
                    </span>
                    <span className="text-xs text-foreground/50 font-sans">
                      / {plan.period}
                    </span>
                  </>
                )}
              </div>

              <ul className="space-y-3 pt-2">
                {plan.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start space-x-2.5 text-xs text-foreground/80 font-sans"
                  >
                    <div
                      className="w-4 h-4 rounded-full flex items-center justify-center shrink-0 mt-0.5"
                      style={{ background: 'var(--color-accent-light)', color: 'var(--color-accent)' }}
                    >
                      <Check size={10} className="stroke-[3]" />
                    </div>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-8">
              <Link
                href="/contact"
                className={`w-full py-3 rounded-full text-center text-xs font-semibold font-heading block transition-[background-color,border-color,color] duration-[180ms] ${
                  plan.popular
                    ? "bg-[var(--color-accent)] text-[var(--color-accent-ink)] hover:bg-[var(--color-accent-hover)]"
                    : "bg-transparent border border-[var(--color-rule)] text-[var(--color-ink-2)] hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]"
                }`}
              >
                {plan.cta}
              </Link>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-12 text-center">
        <Link
          href="/pricing"
          className="inline-flex items-center px-6 py-3 bg-[var(--color-ink)] text-[var(--color-paper)] hover:bg-[var(--color-accent)] hover:text-[var(--color-accent-ink)] rounded-full text-xs font-semibold transition-[background-color,color] duration-[180ms]"
        >
          <span>{t.pricingBtn}</span>
          <ChevronRightIcon size={12} className="ml-1.5" />
        </Link>
      </div>
    </section>
  );
}
