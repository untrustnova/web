"use client";

import {
  IconBrandGithub,
  IconBrandInstagram,
  IconBrandJavascript,
  IconBrandLinkedin,
  IconBrandThreads,
  IconServer,
  IconTerminal2,
} from "@tabler/icons-react";
import {
  BookOpenIcon,
  Coins as CoinsIcon,
  CpuIcon,
  HomeIcon,
  MailIcon,
  RocketIcon,
  UsersIcon,
} from "lucide-react";
import Link from "next/link";
import { useLanguage } from "../../lib/LanguageContext";
import { translations } from "../../lib/translations";

const listSocialMedia = [
  {
    icon: <IconBrandInstagram size={18} />,
    label: "Instagram",
    href: "https://instagram.com/untrustnova",
  },
  {
    icon: <IconBrandThreads size={18} />,
    label: "Threads",
    href: "https://threads.net",
  },
  {
    icon: <IconBrandLinkedin size={18} />,
    label: "LinkedIn",
    href: "https://linkedin.com/in/untrustnova",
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
    <footer className="w-full bg-white dark:bg-brand-gray text-brand-black dark:text-white border-t border-brand-border dark:border-brand-border/40">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-20">
        {/* 3-column grid (newsletter hidden) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Brand Col */}
          <div className="space-y-6">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center font-bold text-white text-base font-heading shadow-md shadow-primary/25">
                N
              </div>
              <span className="text-xl font-bold font-heading text-brand-black dark:text-white tracking-tight">
                Novarsity
              </span>
            </div>
            <p className="text-foreground/60 text-sm max-w-sm leading-relaxed font-sans">
              {t.footerDesc}
            </p>
            <div className="flex items-center space-x-3 pt-2">
              {listSocialMedia.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 rounded-full bg-brand-gray dark:bg-brand-gray/60 flex items-center justify-center text-foreground/60 hover:text-white hover:bg-primary transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                  aria-label={item.label}
                >
                  {item.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Sitemap Links */}
          <div className="space-y-4">
            <h4 className="text-sm font-semibold uppercase tracking-wider text-foreground/60 font-heading">
              {t.sitemap}
            </h4>
            <ul className="space-y-2.5">
              {companyLists.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="flex items-center space-x-2 text-sm text-foreground/70 hover:text-primary transition-colors duration-150 font-sans focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded"
                  >
                    {item.icon}
                    <span>{getSitemapLabel(item.href)}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources Column */}
          <div className="space-y-4">
            <h4 className="text-sm font-semibold uppercase tracking-wider text-foreground/60 font-heading">
              {t.resources}
            </h4>
            <ul className="space-y-3.5">
              {productLinks.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-start space-x-3 text-sm text-foreground/70 hover:text-primary transition-colors duration-150 font-sans focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded"
                  >
                    <div className="w-7 h-7 rounded-lg bg-brand-gray dark:bg-brand-gray/60 flex items-center justify-center text-foreground/60 group-hover:bg-primary/10 group-hover:text-primary transition-colors mt-0.5">
                      {item.icon}
                    </div>
                    <div>
                      <div className="flex items-center font-medium">
                        <span>{item.label}</span>
                      </div>
                      <span className="text-[11px] text-foreground/50 font-sans block mt-0.5 leading-none">
                        {lang === "id"
                          ? item.label === "Seishiro API"
                            ? "Dokumentasi API"
                            : item.label === "Nova.js"
                              ? "Framework Inti"
                              : "Engine Sistem"
                          : item.desc}
                      </span>
                    </div>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom copyright row */}
        <div className="mt-12 pt-8 border-t border-brand-border/60 flex flex-col md:flex-row justify-between items-center gap-4 text-center md:text-left">
          <small className="text-foreground/50 text-xs font-sans">
            &copy; {new Date().getFullYear()} Novarsity. {t.copyright}
          </small>
          <small className="text-foreground/50 text-xs font-sans">
            {t.passion}
          </small>
        </div>
      </div>
    </footer>
  );
}
