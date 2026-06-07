"use client";

import { motion } from "framer-motion";
import { Check, ChevronRightIcon, MailIcon, UsersIcon, RefreshCwIcon } from "lucide-react";
import Link from "next/link";
import { useState, useEffect } from "react";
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

const pricingPlansByService = {
  web: [
    {
      name: "Biasa",
      usdPrice: 49,
      period: "per landing page",
      desc: "Perfect for single-page portfolios, simple event landing pages, or Wordpress sites.",
      features: [
        "Next.js or Wordpress Setup",
        "Responsive Mobile/Desktop Layout",
        "Tailwind CSS v4 / Custom Styling",
        "Basic SEO Meta Optimization",
        "1 Week Deployment Support",
      ],
      cta: "Order Landing Page",
      popular: false,
    },
    {
      name: "Best Seller",
      usdPrice: 149,
      period: "per website",
      desc: "Ideal for growing businesses, custom CMS, or robust multi-page Laravel/Next.js portals.",
      features: [
        "Multi-page Next.js or Laravel App",
        "Wordpress Custom Theme/Backend Integration",
        "Custom Design System Integration",
        "Advanced SEO & Performance Audit",
        "1 Month Continuous Support",
      ],
      cta: "Build My Business Site",
      popular: true,
    },
    {
      name: "Enterprise",
      usdPrice: null,
      period: "per application",
      desc: "For complex full-stack systems requiring custom dashboards, Golang/Laravel APIs, and databases.",
      features: [
        "Golang / Next.js / Laravel Full-stack App",
        "Secure Database & Admin Dashboard",
        "Custom REST/GraphQL API Integration",
        "Payment Gateway & Auth Configuration",
        "3 Months Maintenance Warranty",
      ],
      cta: "Request Enterprise Quote",
      popular: false,
    },
  ],
  app: [
    {
      name: "Biasa",
      usdPrice: 99,
      period: "per mobile app",
      desc: "Simple mobile app shell utilizing web views or clean template layouts.",
      features: [
        "React Native Basic Framework",
        "Single Platform (Android or iOS)",
        "Static Content & UI Layouts",
        "Simple Native Device Navigation",
        "Play Store or App Store Submission",
      ],
      cta: "Build Mobile Shell",
      popular: false,
    },
    {
      name: "Best Seller",
      usdPrice: 299,
      period: "per mobile app",
      desc: "Highly interactive mobile apps with custom animations, Laravel or Golang API integrations.",
      features: [
        "Cross-platform (Android & iOS)",
        "Dynamic REST API & State Integration",
        "Custom User Profiles & Data Sync",
        "Push Notifications & Offline Support",
        "1 Month Support & App Store Submission",
      ],
      cta: "Launch Mobile App",
      popular: true,
    },
    {
      name: "Enterprise",
      usdPrice: null,
      period: "per system",
      desc: "Enterprise-grade mobile systems with heavy data sync, localized caching, and custom backend servers.",
      features: [
        "Full iOS & Android Custom Builds",
        "Real-time Databases & Synchronization",
        "Biometric Authentication & Security",
        "Custom Native Bridges & Integrations",
        "3 Months SLA Maintenance Warranty",
      ],
      cta: "Request App Architecture",
      popular: false,
    },
  ],
  it: [
    {
      name: "Biasa",
      usdPrice: 39,
      period: "per setup",
      desc: "Basic cloud VPS configuration, domain mapping, and email system hosting.",
      features: [
        "Single VPS Instance Server Setup",
        "Nginx Reverse Proxy & SSL Setup",
        "Domain Routing & MX Email Setup",
        "Basic Firewall & Security Checks",
        "Deploy Documentation Provided",
      ],
      cta: "Configure VPS",
      popular: false,
    },
    {
      name: "Best Seller",
      usdPrice: 99,
      period: "per setup",
      desc: "Complete corporate server architecture with backup systems and VPN integration.",
      features: [
        "Multi-server Nginx/Proxy Balancing",
        "Automated Daily Database Backups",
        "Corporate WireGuard VPN Configuration",
        "Server Health Monitoring & Alerts",
        "1 Month Systems Maintenance",
      ],
      cta: "Deploy Infrastructure",
      popular: true,
    },
    {
      name: "Enterprise",
      usdPrice: null,
      period: "per setup",
      desc: "Automated cloud core infrastructure using Terraform and secure VPC setups on AWS.",
      features: [
        "AWS/GCP Cloud VPC Architectures",
        "Terraform Infrastructure-as-Code Setup",
        "CI/CD Pipeline Docker Deployments",
        "DDoS Shielding & WAF Rules Setup",
        "24/7 Priority Emergency Support",
      ],
      cta: "Request Cloud Architect",
      popular: false,
    },
  ],
  design: [
    {
      name: "Biasa",
      usdPrice: 19,
      period: "per logo/asset",
      desc: "Single professional logo or graphic banner customized in Figma or Photoshop.",
      features: [
        "1 Creative Figma/Photoshop Design Concept",
        "High-Resolution PNG/SVG Formats",
        "Brand Color Palette Specification",
        "Print-ready & Web-optimized Files",
        "1 Round of Design Revisions",
      ],
      cta: "Order Graphic Asset",
      popular: false,
    },
    {
      name: "Best Seller",
      usdPrice: 59,
      period: "per design pack",
      desc: "Complete visual branding package with Figma UI design systems, Photoshop, and Illustrator.",
      features: [
        "3 Unique Figma/Illustrator Design Concepts",
        "Adobe Photoshop Graphic Adjustments",
        "CorelDraw Vector Layouts & Print Assets",
        "Social Media Branding Templates",
        "3 Rounds of Design Revisions",
      ],
      cta: "Start Branding Pack",
      popular: true,
    },
    {
      name: "Enterprise",
      usdPrice: null,
      period: "per project",
      desc: "High-fidelity enterprise UI/UX prototypes and complete product styling guides in Figma and Adobe Suite.",
      features: [
        "Full Figma UI/UX App Prototypes",
        "Interactive Component Design Tokens",
        "UX Persona Research & User Audits",
        "Unlimited Concepts & Assets Provided",
        "Dedicated Graphic Design Consulting",
      ],
      cta: "Request Pro Design System",
      popular: false,
    },
  ],
  content: [
    {
      name: "Biasa",
      usdPrice: 15,
      period: "per post",
      desc: "Single copywriting post for social media or simple promotional notices.",
      features: [
        "1 Copywriting Social Media Post",
        "Engaging & SEO-optimized Text",
        "1 Creative Banner Graphic",
        "Hashtag & Audience Research",
        "1 Content Revision Round",
      ],
      cta: "Order Copywriting",
      popular: false,
    },
    {
      name: "Best Seller",
      usdPrice: 49,
      period: "per content pack",
      desc: "Technical engineering blog post combined with an edited video using Adobe Premiere.",
      features: [
        "1 Long-form Technical Blog Article",
        "SEO Meta Tags & Schema Optimization",
        "1 Premiere Short Video Edit (9:16)",
        "Captions, Transitions & Royalty Music",
        "2 Content Revision Rounds",
      ],
      cta: "Order Content Pack",
      popular: true,
    },
    {
      name: "Enterprise",
      usdPrice: null,
      period: "per campaign",
      desc: "Full monthly copywriting and content suite, with multiple Premiere-edited campaigns.",
      features: [
        "4 Long-form Technical Blog Articles",
        "4 Premiere Short Video Edits",
        "Full Content Strategy Planning Layout",
        "SEO Competitive Content Analysis",
        "Weekly Dedicated Consultation Sessions",
      ],
      cta: "Request Content Campaign",
      popular: false,
    },
  ],
  animation: [
    {
      name: "Biasa",
      usdPrice: 29,
      period: "per asset",
      desc: "Single low-poly 3D object model designed in Blender for games or web backgrounds.",
      features: [
        "1 Blender Low-Poly 3D Asset Model",
        "Optimized GLTF/OBJ Export Formats",
        "Basic PBR Shading & Material Textures",
        "Optimized Polycount for Web Rendering",
        "1 Asset Revision Round",
      ],
      cta: "Order 3D Model",
      popular: false,
    },
    {
      name: "Best Seller",
      usdPrice: 89,
      period: "per animation",
      desc: "High-fidelity product rendering and promotional 3D animation loop designed in Blender.",
      features: [
        "1 Blender High-Poly Product 3D Render",
        "Studio Environment Lighting Setup",
        "10-Second Blender Animation Loop Render",
        "Full HD 1080p MP4 Video Export",
        "2 Animation Revision Rounds",
      ],
      cta: "Order Product Render",
      popular: true,
    },
    {
      name: "Enterprise",
      usdPrice: null,
      period: "per setup",
      desc: "Interactive WebGL 3D asset scene using Blender assets and Three.js tailored directly for web apps.",
      features: [
        "Full Three.js WebGL Interactive Scene",
        "Optimized Blender GLTF Assets Integration",
        "Web Page Event Triggers & Scroll Sync",
        "Optimized Render Loop & Fast Loadings",
        "3 Months WebGL Script Maintenance",
      ],
      cta: "Request Three.js Setup",
      popular: false,
    },
  ],
};

export default function PricingPage() {
  const { lang } = useLanguage();
  const t = translations[lang].pricing;

  const [activeCategory, setActiveCategory] = useState("web");
  const [currency, setCurrency] = useState("USD");
  const [usdToIdr, setUsdToIdr] = useState(FALLBACK_RATE);
  const [rateLoading, setRateLoading] = useState(false);
  const [rateLastUpdated, setRateLastUpdated] = useState(null);

  // Fetch real-time exchange rate
  const fetchRate = async () => {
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
  };

  // Fetch rate when IDR is selected
  useEffect(() => {
    if (currency === "IDR" && !rateLastUpdated) {
      fetchRate();
    }
  }, [currency, rateLastUpdated]);

  const formatPrice = (usdPrice) => {
    if (!usdPrice) return t.enterpriseCustom;
    if (currency === "USD") return `$${usdPrice}`;
    return `Rp ${(usdPrice * usdToIdr).toLocaleString("id-ID")}`;
  };

  const activePlans = pricingPlansByService[activeCategory] || [];
  const selectedCategoryObj = serviceCategories.find(
    (c) => c.id === activeCategory
  );
  const isSelectedActive = selectedCategoryObj?.active ?? true;
  const categoryTranslation = t.categories.find((c) => c.id === activeCategory);

  return (
    <div className="py-14 bg-white dark:bg-[#080b11] relative min-h-screen">
      <div className="absolute inset-0 image-dot opacity-[0.15] -z-10" />

      <div className="max-w-7xl mx-auto px-6">
        {/* Hero Section */}
        <div className="text-center max-w-3xl mx-auto mb-10 space-y-4">
          <div className="inline-flex items-center px-3 py-1 rounded-full bg-primary-light dark:bg-primary/20 text-primary text-xs font-semibold uppercase tracking-wider">
            {t.subtitle}
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-brand-black">
            {lang === "id" ? (
              <>Paket <span className="text-primary">Layanan Kami</span></>
            ) : (
              <>Our Service <span className="text-primary">Packages</span></>
            )}
          </h1>
          <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300 font-sans leading-relaxed">
            {t.desc}
          </p>

          {/* Interactive Currency Toggle */}
          <div className="flex justify-center items-center space-x-3 pt-4">
            <span
              className={`text-xs font-semibold transition-colors duration-200 ${currency === "USD" ? "text-primary" : "text-gray-400 dark:text-gray-500"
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
                className={`w-5 h-5 rounded-full bg-primary shadow-sm transform transition-transform duration-200 ${currency === "IDR" ? "translate-x-5.5" : "translate-x-0"
                  }`}
              />
            </button>
            <span
              className={`text-xs font-semibold transition-colors duration-200 ${currency === "IDR" ? "text-primary" : "text-gray-400 dark:text-gray-500"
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
                  ? (lang === "id" ? "Mengambil kurs..." : "Fetching rate...")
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
              const catConfig = serviceCategories.find(c => c.id === category.id);
              return (
                <button
                  key={category.id}
                  type="button"
                  onClick={() => setActiveCategory(category.id)}
                  className={`px-4.5 py-2 rounded-full text-xs font-semibold font-heading transition-all duration-200 border flex items-center space-x-1.5 ${activeCategory === category.id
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
                className={`group relative p-6 sm:p-8 bg-white dark:bg-brand-gray/40 rounded-2xl border flex flex-col justify-between transition-all duration-300 hover:shadow-xl ${plan.popular
                    ? "border-primary shadow-lg shadow-primary/5 scale-105 z-10"
                    : "border-brand-border hover:border-primary/50"
                  }`}
              >
                {plan.popular && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-primary text-white text-[10px] font-bold tracking-wider uppercase px-3.5 py-1 rounded-full shadow-md">
                    {t.ctaNormal === "Select Package" ? "Best Seller" : "Terlaris"}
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
                      <span className="text-3xl sm:text-4xl font-extrabold text-brand-black transition-all duration-300">
                        {t.enterpriseCustom}
                      </span>
                    ) : (
                      <>
                        <span className="text-3xl sm:text-4xl font-extrabold text-brand-black transition-all duration-300">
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
                    className={`w-full py-3 rounded-xl text-center text-xs font-semibold font-heading block transition-all duration-200 ${plan.popular
                        ? "bg-primary hover:bg-primary-hover text-white shadow-md shadow-primary/20"
                        : "bg-brand-gray dark:bg-brand-gray/60 hover:bg-primary hover:text-white text-brand-black dark:text-white border border-brand-border/60 hover:border-primary"
                      }`}
                  >
                    {!plan.usdPrice ? t.ctaEnterprise : t.ctaNormal}
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="max-w-2xl mx-auto text-center py-16 px-6 bg-white/50 dark:bg-brand-gray/20 backdrop-blur-md rounded-2xl border border-brand-border/60 mb-16 space-y-6">
            <div className="inline-flex p-3 rounded-xl bg-primary/5 text-primary">
              <UsersIcon size={32} className="stroke-[1.5]" />
            </div>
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
                className="inline-flex items-center px-6 py-3 bg-primary text-white hover:bg-primary-hover rounded-full text-xs font-semibold shadow-md shadow-primary/20 transition-all duration-200"
              >
                <span>{t.roadmapBtn}</span>
                <ChevronRightIcon size={12} className="ml-1.5" />
              </Link>
            </div>
          </div>
        )}

        {/* Custom Pricing CTA Section */}
        <div className="mt-16 bg-[#0b0f19] dark:bg-[#111622] text-white rounded-2xl p-10 text-center relative overflow-hidden border border-gray-800/40 dark:border-brand-border/40">
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl pointer-events-none" />
          <div className="relative z-10 space-y-5 max-w-2xl mx-auto">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
              {lang === "id" ? "Butuh Paket yang Dikustomisasi?" : "Need a Customized Package?"}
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
                <span>{lang === "id" ? "Diskusikan Kebutuhan Kustom" : "Discuss Custom Requirements"}</span>
              </Link>
              <Link
                href="/team"
                className="px-7 py-3 border border-gray-800 bg-white/5 hover:border-gray-700 text-white rounded-full font-medium transition-colors text-sm flex items-center justify-center gap-2"
              >
                <UsersIcon size={14} />
                <span>{lang === "id" ? "Temui Tim Kami" : "Meet Our Team"}</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
