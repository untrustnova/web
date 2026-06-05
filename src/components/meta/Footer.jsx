"use client";

import {
  IconBrandGithub,
  IconBrandInstagram,
  IconBrandJavascript,
  IconBrandLinkedin,
  IconBrandThreads,
  IconExternalLink,
  IconServer,
  IconTerminal2,
} from "@tabler/icons-react";
import {
  AwardIcon,
  BookOpenIcon,
  Coins as CoinsIcon,
  CpuIcon,
  FileTextIcon,
  HomeIcon,
  MailIcon,
  RocketIcon,
  ScaleIcon,
  ShieldCheckIcon,
  UsersIcon,
} from "lucide-react";
import Link from "next/link";
import { useLanguage } from "../../lib/LanguageContext";
import { translations } from "../../lib/translations";

const listSocialMedia = [
  {
    icon: <IconBrandInstagram size={18} />,
    label: "Instagram",
    href: "https://instagram.com",
  },
  {
    icon: <IconBrandThreads size={18} />,
    label: "Threads",
    href: "https://threads.net",
  },
  {
    icon: <IconBrandLinkedin size={18} />,
    label: "LinkedIn",
    href: "https://linkedin.com",
  },
  {
    icon: <IconBrandGithub size={18} />,
    label: "GitHub",
    href: "https://github.com/untrustnova",
  },
];

const companyLists = [
  {
    href: "/",
    label: "Home",
    icon: <HomeIcon size={14} className="text-primary shrink-0" />,
  },
  {
    href: "/services",
    label: "Services",
    icon: <CpuIcon size={14} className="text-primary shrink-0" />,
  },
  {
    href: "/pricing",
    label: "Pricing",
    icon: <CoinsIcon size={14} className="text-primary shrink-0" />,
  },
  {
    href: "/projects",
    label: "Projects",
    icon: <RocketIcon size={14} className="text-primary shrink-0" />,
  },
  {
    href: "/team",
    label: "Team",
    icon: <UsersIcon size={14} className="text-primary shrink-0" />,
  },
  {
    href: "/blog",
    label: "Blog",
    icon: <BookOpenIcon size={14} className="text-primary shrink-0" />,
  },
  {
    href: "/contact",
    label: "Contact",
    icon: <MailIcon size={14} className="text-primary shrink-0" />,
  },
];

const productLinks = [
  {
    label: "Seishiro API",
    href: "https://nakikoneko.gitbook.io/seishiroapi/",
    icon: <IconTerminal2 size={16} className="text-primary" />,
    desc: "API Documentation",
  },
  {
    label: "Nova.js",
    href: "https://github.com/untrustnova/nova/",
    icon: <IconBrandJavascript size={16} className="text-primary" />,
    desc: "Core Framework",
  },
  {
    label: "Universys",
    href: "https://github.com/untrustnova/universys",
    icon: <IconServer size={16} className="text-primary" />,
    desc: "System Engine",
  },
];

export default function Footer() {
  const { lang } = useLanguage();
  const t = translations[lang].common;

  const getSitemapLabel = (href) => {
    if (href === "/") return lang === "id" ? "Beranda" : "Home";
    if (href === "/services") return lang === "id" ? "Layanan" : "Services";
    if (href === "/pricing") return lang === "id" ? "Harga" : "Pricing";
    if (href === "/projects") return lang === "id" ? "Proyek" : "Projects";
    if (href === "/team") return lang === "id" ? "Tim" : "Team";
    if (href === "/blog") return lang === "id" ? "Blog" : "Blog";
    if (href === "/contact") return lang === "id" ? "Kontak" : "Contact";
    return "";
  };

  return (
    <footer className="w-full bg-white dark:bg-[#080b11] text-brand-black dark:text-white border-t border-brand-border dark:border-gray-800/40">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
          {/* Brand Col */}
          <div className="space-y-6">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center font-bold text-white text-base font-heading shadow-md shadow-primary/20">
                N
              </div>
              <span className="text-xl font-bold font-heading text-brand-black tracking-tight">
                Novarsity
              </span>
            </div>
            <p className="text-gray-600 dark:text-gray-400 text-sm max-w-sm leading-relaxed font-sans">
              {t.footerDesc}
            </p>
            <div className="flex items-center space-x-4 pt-2">
              {listSocialMedia.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 rounded-full bg-brand-gray dark:bg-gray-800/60 flex items-center justify-center text-gray-500 dark:text-gray-400 hover:text-white hover:bg-primary transition-all duration-200"
                  aria-label={item.label}
                >
                  {item.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Sitemap Links with Icons */}
          <div className="space-y-4">
            <h4 className="text-sm font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400 font-heading">
              {t.sitemap}
            </h4>
            <ul className="space-y-2.5">
              {companyLists.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="group flex items-center space-x-2 text-sm text-gray-600 dark:text-gray-300 hover:text-primary transition-colors duration-150 font-sans"
                  >
                    {item.icon}
                    <span>{getSitemapLabel(item.href)}</span>
                    <IconExternalLink
                      size={11}
                      className="ml-1 opacity-0 group-hover:opacity-100 transition-opacity text-primary"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources Column (Seishiro, Nova.js, Universys) */}
          <div className="space-y-4">
            <h4 className="text-sm font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400 font-heading">
              {t.resources}
            </h4>
            <ul className="space-y-3.5">
              {productLinks.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-start space-x-3 text-sm text-gray-600 dark:text-gray-300 hover:text-primary transition-colors duration-150 font-sans"
                  >
                    <div className="w-7 h-7 rounded-lg bg-brand-gray dark:bg-gray-800/40 flex items-center justify-center text-gray-500 dark:text-gray-400 group-hover:bg-primary/10 group-hover:text-primary transition-colors mt-0.5 animate-duration-150">
                      {item.icon}
                    </div>
                    <div>
                      <div className="flex items-center font-medium">
                        <span>{item.label}</span>
                        <IconExternalLink
                          size={12}
                          className="ml-1 opacity-0 group-hover:opacity-100 transition-opacity"
                        />
                      </div>
                      <span className="text-[11px] text-gray-500 dark:text-gray-500 font-sans block mt-0.5 leading-none">
                        {lang === "id" ? (item.label === "Seishiro API" ? "Dokumentasi API" : item.label === "Nova.js" ? "Framework Inti" : "Engine Sistem") : item.desc}
                      </span>
                    </div>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal Info Column */}
          <div className="space-y-4">
            <h4 className="text-sm font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400 font-heading">
              {t.legalInfo}
            </h4>
            <ul className="space-y-2.5">
              <li>
                <Link
                  href="/privacy"
                  className="group flex items-center space-x-2 text-sm text-gray-600 dark:text-gray-300 hover:text-primary transition-colors duration-150 font-sans"
                >
                  <ShieldCheckIcon
                    size={14}
                    className="text-primary shrink-0"
                  />
                  <span>{t.privacy}</span>
                  <IconExternalLink
                    size={11}
                    className="ml-1 opacity-0 group-hover:opacity-100 transition-opacity text-primary"
                  />
                </Link>
              </li>
              <li>
                <Link
                  href="/terms"
                  className="group flex items-center space-x-2 text-sm text-gray-600 dark:text-gray-300 hover:text-primary transition-colors duration-150 font-sans"
                >
                  <ScaleIcon size={14} className="text-primary shrink-0" />
                  <span>{t.terms}</span>
                  <IconExternalLink
                    size={11}
                    className="ml-1 opacity-0 group-hover:opacity-100 transition-opacity text-primary"
                  />
                </Link>
              </li>
              <li>
                <Link
                  href="/trademark"
                  className="group flex items-center space-x-2 text-sm text-gray-600 dark:text-gray-300 hover:text-primary transition-colors duration-150 font-sans"
                >
                  <AwardIcon size={14} className="text-primary shrink-0" />
                  <span>{t.trademark}</span>
                  <IconExternalLink
                    size={11}
                    className="ml-1 opacity-0 group-hover:opacity-100 transition-opacity text-primary"
                  />
                </Link>
              </li>
              <li>
                <Link
                  href="/legal"
                  className="group flex items-center space-x-2 text-sm text-gray-600 dark:text-gray-300 hover:text-primary transition-colors duration-150 font-sans"
                >
                  <FileTextIcon size={14} className="text-primary shrink-0" />
                  <span>{t.legal}</span>
                  <IconExternalLink
                    size={11}
                    className="ml-1 opacity-0 group-hover:opacity-100 transition-opacity text-primary"
                  />
                </Link>
              </li>
            </ul>
          </div>

          {/* Subscription Newsletter Column */}
          <div className="space-y-4">
            <h4 className="text-sm font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400 font-heading">
              {t.stayUpdated}
            </h4>
            <p className="text-xs text-gray-600 dark:text-gray-400 font-sans leading-relaxed">
              {t.subscribeDesc}
            </p>
            <form className="space-y-2" onSubmit={(e) => e.preventDefault()}>
              <input
                type="email"
                placeholder={t.subscribePlaceholder}
                className="w-full px-3.5 py-2 bg-brand-gray dark:bg-gray-800/40 border border-brand-border dark:border-gray-700/50 text-xs text-brand-black dark:text-white placeholder-gray-400 dark:placeholder-gray-500 rounded-lg focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary"
                required
              />
              <button
                type="submit"
                className="w-full py-2 bg-primary hover:bg-primary-hover text-white text-xs font-semibold rounded-lg transition-colors font-heading"
              >
                {t.subscribeBtn}
              </button>
            </form>
          </div>
        </div>

        {/* Bottom copyright row */}
        <div className="mt-12 pt-8 border-t border-brand-border dark:border-gray-800/60 flex flex-col md:flex-row justify-between items-center gap-4 text-center md:text-left">
          <small className="text-gray-500 dark:text-gray-500 text-xs font-sans">
            &copy; {new Date().getFullYear()} Novarsity. {t.copyright}
          </small>
          <small className="text-gray-500 dark:text-gray-500 text-xs font-sans">
            {t.passion}
          </small>
        </div>
      </div>
    </footer>
  );
}
