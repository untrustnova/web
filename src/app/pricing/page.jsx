"use client";

import { motion } from "framer-motion";
import {
  Check,
  ChevronRightIcon,
  MailIcon,
  RefreshCwIcon,
  UsersIcon,
} from "lucide-react";
import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { useLanguage } from "../../lib/LanguageContext";
import { translations } from "../../lib/translations";

const FALLBACK_RATE = 99999; // Reasonable fallback IDR/USD

const serviceCategories = [
  { id: "web", active: true },
  { id: "app", active: false },
  { id: "it", active: false },
  { id: "design", active: false },
  { id: "content", active: false },
  { id: "animation", active: false },
];

export default function PricingPage() {
  const { lang } = useLanguage();
  const t = translations[lang].pricing;

  const [activeCategory, setActiveCategory] = useState("web");
  const [currency, setCurrency] = useState("USD");
  const [usdToIdr, setUsdToIdr] = useState(FALLBACK_RATE);
  const [rateLoading, setRateLoading] = useState(false);
  const [rateLastUpdated, setRateLastUpdated] = useState(null);

  // Fetch real-time exchange rate
  const fetchRate = useCallback(async () => {
    setRateLoading(true);
    try {
      const res = await fetch("https://open.er-api.com/v6/latest/USD", {
        next: { revalidate: 3600 }, // cache 1 hour if available
      });
      if (!res.ok) throw new Error("Rate fetch failed");
      const data = await res.json();
      if (data?.rates?.IDR) {
        setUsdToIdr(Math.round(data.rates.IDR));
        setRateLastUpdated(new Date());
      }
    } catch {
      // Silently use fallback
      setUsdToIdr(FALLBACK_RATE);
    } finally {
      setRateLoading(false);
    }
  }, []);

  // Fetch rate when IDR is selected
  useEffect(() => {
    if (currency === "IDR" && !rateLastUpdated) {
      fetchRate();
    }
  }, [currency, rateLastUpdated, fetchRate]);

  const formatPrice = (usdPrice) => {
    if (!usdPrice) return t.enterpriseCustom;
    if (currency === "USD") return `$${usdPrice}`;
    return `Rp ${(usdPrice * usdToIdr).toLocaleString("id-ID")}`;
  };

  const activePlans = t.plans[activeCategory] || [];
  const selectedCategoryObj = serviceCategories.find(
    (c) => c.id === activeCategory,
  );
  const isSelectedActive = selectedCategoryObj?.active ?? true;
  const categoryTranslation = t.categories.find((c) => c.id === activeCategory);

  return (
    <div className="py-14 bg-white dark:bg-[#080b11] relative min-h-screen">
      <div className="absolute inset-0 image-dot opacity-[0.15] -z-10" />

      <div className="max-w-7xl mx-auto px-6">
        {/* Hero Section */}
        <div className="text-center max-w-3xl mx-auto mb-10 space-y-4">
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-brand-black" style={{ fontFamily: 'var(--font-display)', letterSpacing: '-0.025em' }}>
            {lang === "id" ? (
              <>
                Paket <span className="text-primary">Layanan Kami</span>
              </>
            ) : (
              <>
                Our Service <span className="text-primary">Packages</span>
              </>
            )}
          </h1>
          <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300 font-sans leading-relaxed">
            {t.desc}
          </p>

          {/* Interactive Currency Toggle */}
          <div className="flex justify-center items-center space-x-3 pt-4">
            <span
              className={`text-xs font-semibold transition-colors duration-200 ${
                currency === "USD"
                  ? "text-primary"
                  : "text-gray-400 dark:text-gray-500"
              }`}
            >
              USD ($)
            </span>
            <button
              type="button"
              onClick={() => setCurrency(currency === "USD" ? "IDR" : "USD")}
              className="w-12 h-6.5 rounded-full bg-brand-gray dark:bg-brand-gray/80 border border-brand-border/60 relative p-0.5 transition-colors duration-200 focus:outline-none"
              aria-label="Toggle currency"
            >
              <div
                className={`w-5 h-5 rounded-full bg-primary shadow-sm transform transition-transform duration-200 ${
                  currency === "IDR" ? "translate-x-5.5" : "translate-x-0"
                }`}
              />
            </button>
            <span
              className={`text-xs font-semibold transition-colors duration-200 ${
                currency === "IDR"
                  ? "text-primary"
                  : "text-gray-400 dark:text-gray-500"
              }`}
            >
              IDR (Rp)
            </span>
          </div>

          {/* Real-time rate info */}
          {currency === "IDR" && (
            <div className="flex justify-center items-center gap-2 pt-1">
              <span className="text-[10px] text-foreground/50 font-mono">
                {rateLoading
                  ? lang === "id"
                    ? "Mengambil kurs..."
                    : "Fetching rate..."
                  : `1 USD ≈ Rp ${usdToIdr.toLocaleString("id-ID")}`}
              </span>
              <button
                type="button"
                onClick={fetchRate}
                disabled={rateLoading}
                className="text-primary hover:text-primary-hover transition-colors disabled:opacity-40"
                title={lang === "id" ? "Perbarui kurs" : "Refresh rate"}
              >
                <RefreshCwIcon
                  size={11}
                  className={rateLoading ? "animate-spin" : ""}
                />
              </button>
              {rateLastUpdated && (
                <span className="text-[9px] text-foreground/30 font-sans">
                  {lang === "id" ? "· kurs real-time" : "· live rate"}
                </span>
              )}
            </div>
          )}

          {/* Service Selector Tabs */}
          <div className="flex flex-wrap justify-center gap-2 max-w-4xl mx-auto pt-8">
            {t.categories.map((category) => {
              const catConfig = serviceCategories.find(
                (c) => c.id === category.id,
              );
              return (
                <button
                  key={category.id}
                  type="button"
                  onClick={() => setActiveCategory(category.id)}
                  className={`px-4.5 py-2 rounded-full text-xs font-semibold font-heading transition-[background-color,border-color,color] duration-[180ms] border flex items-center space-x-1.5 ${
                    activeCategory === category.id
                      ? "bg-primary border-primary text-white shadow-md shadow-primary/20"
                      : "bg-brand-gray dark:bg-brand-gray/40 border-brand-border/60 text-gray-600 dark:text-gray-300 hover:border-primary/50"
                  }`}
                >
                  <span>{category.label}</span>
                  {!catConfig?.active && (
                    <span className="text-[8px] font-bold uppercase bg-gray-500/20 text-gray-400 dark:text-gray-500 px-1 py-0.2 rounded border border-gray-500/25">
                      {t.roadmapTag}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Pricing Cards Grid */}
        {isSelectedActive ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch mb-16 pt-6">
            {activePlans.map((plan, index) => (
              <motion.div
                key={`${activeCategory}-${plan.name}`}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05, duration: 0.4 }}
                className={`group relative p-6 sm:p-8 bg-white dark:bg-brand-gray/40 rounded-2xl border flex flex-col justify-between transition-[border-color] duration-[180ms] ${
                  plan.popular
                    ? "border-[var(--color-accent)] shadow-lg shadow-[var(--color-accent)]/5"
                    : "border-brand-border hover:border-[var(--color-accent)]"
                }`}
              >
                {plan.popular && (
                  <div
                    className="absolute -top-3.5 left-1/2 -translate-x-1/2 text-[10px] font-bold tracking-wider uppercase px-3.5 py-1 rounded-full shadow-md"
                    style={{ background: 'var(--color-accent)', color: 'var(--color-accent-ink)' }}
                  >
                    {lang === "id" ? "Terlaris" : "Best Seller"}
                  </div>
                )}

                <div className="space-y-6">
                  <div className="space-y-2">
                    <h3 className="text-lg font-bold text-brand-black">
                      {plan.name}
                    </h3>
                    <p className="text-xs text-gray-500 dark:text-gray-400 font-sans leading-relaxed">
                      {plan.desc}
                    </p>
                  </div>

                  <div className="flex items-baseline space-x-1">
                    {!plan.usdPrice ? (
                      <span className="text-3xl sm:text-4xl font-extrabold text-brand-black" style={{ fontFamily: 'var(--font-display)', fontVariantNumeric: 'tabular-nums' }}>
                        {t.enterpriseCustom}
                      </span>
                    ) : (
                      <>
                        <span className="text-3xl sm:text-4xl font-extrabold text-brand-black" style={{ fontFamily: 'var(--font-display)', fontVariantNumeric: 'tabular-nums' }}>
                          {formatPrice(plan.usdPrice)}
                        </span>
                        <span className="text-xs text-gray-400 dark:text-gray-500 font-sans">
                          / {plan.period}
                        </span>
                      </>
                    )}
                  </div>

                  <ul className="space-y-3 pt-2">
                    {plan.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start space-x-2.5 text-xs text-gray-600 dark:text-gray-300 font-sans"
                      >
                        <div className="w-4 h-4 rounded-full bg-primary/10 text-primary flex items-center justify-center shrink-0 mt-0.5">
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
                    className={`w-full py-3 rounded-full text-center text-xs font-semibold block transition-[background-color,border-color,color] duration-[180ms] ${
                      plan.popular
                        ? "bg-[var(--color-accent)] hover:bg-[var(--color-accent-hover)] text-[var(--color-accent-ink)]"
                        : "bg-transparent border border-[var(--color-rule)] text-[var(--color-ink-2)] hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]"
                    }`}
                  >
                    {plan.cta}
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="max-w-2xl mx-auto text-center py-16 px-6 bg-white/50 dark:bg-brand-gray/20 backdrop-blur-md rounded-2xl border border-brand-border/60 mb-16 space-y-6">
            <UsersIcon size={32} className="stroke-[1.5] text-primary" />
            <div className="space-y-2">
              <h2 className="text-xl sm:text-2xl font-bold text-brand-black">
                {categoryTranslation?.label} — {t.roadmapTitle}
              </h2>
              <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 font-sans leading-relaxed">
                {t.roadmapDesc}
              </p>
              <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 font-sans leading-relaxed">
                {t.roadmapContact}
              </p>
            </div>
            <div className="pt-2">
              <Link
                href="/contact"
                className="inline-flex items-center px-6 py-3 bg-[var(--color-accent)] text-[var(--color-accent-ink)] hover:bg-[var(--color-accent-hover)] rounded-full text-xs font-semibold transition-[background-color] duration-[180ms]"
              >
                <span>{t.roadmapBtn}</span>
                <ChevronRightIcon size={12} className="ml-1.5" />
              </Link>
            </div>
          </div>
        )}

        {/* Custom Pricing CTA Section */}
        <div className="mt-16 text-white rounded-2xl p-10 text-center overflow-hidden border border-gray-800/40 dark:border-brand-border/40" style={{ background: 'var(--color-surface-dark)' }}>
          <div className="space-y-5 max-w-2xl mx-auto">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
              {lang === "id"
                ? "Butuh Paket yang Dikustomisasi?"
                : "Need a Customized Package?"}
            </h2>
            <p className="text-xs sm:text-sm text-gray-400 font-sans leading-relaxed">
              {lang === "id"
                ? "Kami memahami bahwa aplikasi enterprise, konfigurasi keamanan jaringan, dan animasi kustom memerlukan parameter proyek yang berbeda. Hubungi kami untuk penawaran yang disesuaikan."
                : "We understand that enterprise applications, specialized network security configurations, and custom animations require distinct project parameters. Contact us for a tailormade quote."}
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center pt-1">
              <Link
                href="/contact"
                className="px-7 py-3 bg-primary text-white rounded-full font-medium hover:bg-primary-hover transition-colors shadow-lg shadow-primary/20 text-sm flex items-center justify-center gap-2"
              >
                <MailIcon size={14} />
                <span>
                  {lang === "id"
                    ? "Diskusikan Kebutuhan Kustom"
                    : "Discuss Custom Requirements"}
                </span>
              </Link>
              <Link
                href="/team"
                className="px-7 py-3 border border-gray-800 bg-white/5 hover:border-gray-700 text-white rounded-full font-medium transition-colors text-sm flex items-center justify-center gap-2"
              >
                <UsersIcon size={14} />
                <span>
                  {lang === "id" ? "Temui Tim Kami" : "Meet Our Team"}
                </span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
