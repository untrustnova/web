"use client";

import { IconBrandGithub } from "@tabler/icons-react";
import {
  BookOpenIcon,
  ChevronDownIcon,
  Coins,
  CpuIcon,
  Globe2Icon,
  HomeIcon,
  MailIcon,
  MenuIcon,
  MoonIcon,
  RocketIcon,
  SunIcon,
  UsersIcon,
  XIcon,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { useLanguage } from "../../lib/LanguageContext";

export default function Header() {
  const { lang, setLang } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const [theme, setTheme] = useState("light");

  const pathname = usePathname();
  const timeoutRef = useRef(null);

  const exploreItems = [
    {
      href: "/projects",
      label: lang === "id" ? "Proyek & Portofolio" : "Projects & Portfolio",
      desc:
        lang === "id"
          ? "Studi kasus, pustaka & sumber terbuka."
          : "Case studies, libraries & open source.",
      icon: <RocketIcon className="w-5 h-5" />,
    },
    {
      href: "/team",
      label: lang === "id" ? "Tim Kami" : "Meet Our Team",
      desc:
        lang === "id"
          ? "Developer inti dan administrator sistem."
          : "Our core developers and system admins.",
      icon: <UsersIcon className="w-5 h-5" />,
    },
    {
      href: "/blog",
      label: lang === "id" ? "Blog Teknis" : "Technical Blog",
      desc:
        lang === "id"
          ? "Wawasan rekayasa, panduan & pembaruan."
          : "Engineering insights, guides & updates.",
      icon: <BookOpenIcon className="w-5 h-5" />,
    },
    {
      href: "/contact",
      label: lang === "id" ? "Hubungi Kami" : "Contact Us",
      desc:
        lang === "id"
          ? "Diskusikan proyek Anda & audit sistem."
          : "Discuss your projects & system audits.",
      icon: <MailIcon className="w-5 h-5" />,
    },
  ];

  const mobileLinks = [
    { href: "/", label: lang === "id" ? "Beranda" : "Home" },
    { href: "/services", label: lang === "id" ? "Layanan" : "Services" },
    { href: "/pricing", label: lang === "id" ? "Harga" : "Pricing" },
    { href: "/projects", label: lang === "id" ? "Proyek" : "Projects" },
    { href: "/team", label: lang === "id" ? "Tim" : "Team" },
    { href: "/blog", label: lang === "id" ? "Blog" : "Blog" },
    { href: "/contact", label: lang === "id" ? "Kontak" : "Contact" },
  ];

  const isExploreActive = ["/projects", "/team", "/blog", "/contact"].some(
    (path) => pathname.startsWith(path),
  );

  // Monitor scroll height
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Initialize and track theme
  useEffect(() => {
    if (typeof window !== "undefined") {
      const savedTheme = localStorage.getItem("theme") || "light";
      setTheme(savedTheme);
      const root = window.document.documentElement;
      if (savedTheme === "dark") {
        root.classList.add("dark");
      } else {
        root.classList.remove("dark");
      }
    }
  }, []);

  const toggleTheme = () => {
    const root = window.document.documentElement;
    const newTheme = theme === "light" ? "dark" : "light";
    setTheme(newTheme);
    localStorage.setItem("theme", newTheme);
    if (newTheme === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
  };

  const handleMouseEnter = (dropdown) => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setActiveDropdown(dropdown);
  };

  const handleMouseLeave = () => {
    timeoutRef.current = setTimeout(() => {
      setActiveDropdown(null);
    }, 150);
  };

  useEffect(() => {
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  return (
    <header
      className={`sticky top-0 w-full z-50 transition-all duration-300 ${
        isScrolled ? "pt-3 px-4" : "p-0"
      }`}
    >
      <div
        className={`mx-auto transition-all duration-300 ${
          isScrolled
            ? "max-w-6xl w-full rounded-xl border border-brand-border/60 shadow-lg bg-white/80 dark:bg-brand-gray/85 backdrop-blur-md px-6"
            : "max-w-full w-full rounded-none border-b border-brand-border/60 bg-white/90 dark:bg-brand-gray/90 backdrop-blur-md px-6 lg:px-8"
        }`}
      >
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <Link href="/" className="flex items-center space-x-3">
              <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center font-bold text-white text-base font-heading shadow-md shadow-primary/20">
                N
              </div>
              <span className="text-xl font-bold font-heading text-brand-black dark:text-white tracking-tight">
                Novarsity
              </span>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-2">
            <Link
              href="/"
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                pathname === "/"
                  ? "bg-primary text-white shadow-sm shadow-primary/10"
                  : "text-gray-600 hover:text-primary hover:bg-primary/5 dark:text-gray-300 dark:hover:text-primary dark:hover:bg-primary/5"
              }`}
            >
              {lang === "id" ? "Beranda" : "Home"}
            </Link>

            <Link
              href="/services"
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                pathname === "/services"
                  ? "bg-primary text-white shadow-sm shadow-primary/10"
                  : "text-gray-600 hover:text-primary hover:bg-primary/5 dark:text-gray-300 dark:hover:text-primary dark:hover:bg-primary/5"
              }`}
            >
              {lang === "id" ? "Layanan" : "Services"}
            </Link>

            <Link
              href="/pricing"
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                pathname === "/pricing"
                  ? "bg-primary text-white shadow-sm shadow-primary/10"
                  : "text-gray-600 hover:text-primary hover:bg-primary/5 dark:text-gray-300 dark:hover:text-primary dark:hover:bg-primary/5"
              }`}
            >
              {lang === "id" ? "Harga" : "Pricing"}
            </Link>

            {/* Explore Dropdown */}
            {/* biome-ignore lint/a11y/noStaticElementInteractions: Hover trigger */}
            <div
              className="relative"
              onMouseEnter={() => handleMouseEnter("explore")}
              onMouseLeave={handleMouseLeave}
            >
              <button
                type="button"
                className={`flex items-center space-x-1.5 px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                  isExploreActive
                    ? "bg-primary text-white shadow-sm shadow-primary/10"
                    : "text-gray-600 hover:text-primary hover:bg-primary/5 dark:text-gray-300 dark:hover:text-primary dark:hover:bg-primary/5"
                }`}
              >
                <span>{lang === "id" ? "Jelajahi" : "Explore"}</span>
                <ChevronDownIcon
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    activeDropdown === "explore" ? "rotate-180" : ""
                  }`}
                />
              </button>

              {activeDropdown === "explore" && (
                <div className="absolute left-1/2 -translate-x-1/2 top-full pt-2 w-[480px] z-50 animate-in fade-in slide-in-from-top-2 duration-150">
                  <div className="bg-white dark:bg-[#111622] border border-brand-border/60 rounded-xl shadow-xl p-4 grid grid-cols-2 gap-2">
                    {exploreItems.map((item) => (
                      <Link
                        key={item.label}
                        href={item.href}
                        onClick={() => setActiveDropdown(null)}
                        className="flex items-start space-x-3 p-2.5 rounded-lg hover:bg-primary/5 transition-all duration-200 group/item"
                      >
                        <div className="w-9 h-9 shrink-0 rounded-lg bg-primary/5 text-primary flex items-center justify-center group-hover/item:bg-primary group-hover/item:text-white transition-colors">
                          {item.icon}
                        </div>
                        <div>
                          <div className="text-sm font-semibold text-brand-black dark:text-white group-hover/item:text-primary transition-colors">
                            {item.label}
                          </div>
                          <p className="text-xs text-gray-500 font-sans mt-0.5 leading-snug">
                            {item.desc}
                          </p>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </nav>

          <div className="flex items-center space-x-3">
            {/* Theme Toggle Button */}
            <button
              type="button"
              onClick={toggleTheme}
              className="p-2 rounded-full hover:bg-primary/5 text-gray-600 hover:text-primary dark:text-gray-300 dark:hover:text-primary transition-colors duration-150"
              aria-label="Toggle Theme"
            >
              {theme === "light" ? (
                <MoonIcon className="w-5 h-5" />
              ) : (
                <SunIcon className="w-5 h-5 text-amber-400" />
              )}
            </button>

            {/* Language Switcher Dropdown */}
            <div className="relative">
              <button
                type="button"
                onClick={() =>
                  setActiveDropdown(activeDropdown === "lang" ? null : "lang")
                }
                className="flex items-center space-x-1 px-2.5 py-1.5 rounded-full hover:bg-primary/5 text-gray-600 hover:text-primary dark:text-gray-300 dark:hover:text-primary transition-colors text-xs font-semibold"
                aria-label="Change Language"
              >
                <Globe2Icon className="w-4 h-4" />
                <span className="uppercase">{lang}</span>
                <ChevronDownIcon className="w-3 h-3 opacity-60" />
              </button>

              {activeDropdown === "lang" && (
                <div className="absolute right-0 top-full pt-1.5 z-50 animate-in fade-in slide-in-from-top-1 duration-150">
                  <div className="bg-white dark:bg-[#111622] border border-brand-border/60 rounded-xl shadow-xl py-1.5 w-28 text-left">
                    <button
                      type="button"
                      onClick={() => {
                        setLang("en");
                        setActiveDropdown(null);
                      }}
                      className={`w-full px-4 py-2 text-xs font-semibold text-left transition-colors flex items-center justify-between ${
                        lang === "en"
                          ? "text-primary bg-primary/5"
                          : "text-gray-600 dark:text-gray-300 hover:bg-primary/5 hover:text-primary"
                      }`}
                    >
                      <span>English</span>
                      {lang === "en" && (
                        <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setLang("id");
                        setActiveDropdown(null);
                      }}
                      className={`w-full px-4 py-2 text-xs font-semibold text-left transition-colors flex items-center justify-between ${
                        lang === "id"
                          ? "text-primary bg-primary/5"
                          : "text-gray-600 dark:text-gray-300 hover:bg-primary/5 hover:text-primary"
                      }`}
                    >
                      <span>Indonesia</span>
                      {lang === "id" && (
                        <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                      )}
                    </button>
                  </div>
                </div>
              )}
            </div>

            <a
              href="https://github.com/untrustnova"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden md:flex items-center px-4 py-2 bg-brand-black text-white dark:bg-white dark:text-black rounded-full hover:bg-primary hover:text-white dark:hover:bg-primary dark:hover:text-white transition-colors text-sm font-medium duration-200"
            >
              <IconBrandGithub className="w-4 h-4 mr-2" />
              <span>GitHub</span>
            </a>

            {/* Mobile menu button */}
            <button
              type="button"
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden p-2 rounded-lg hover:bg-primary/5 text-gray-600 hover:text-primary dark:text-gray-300 dark:hover:text-primary transition-colors"
              aria-label="Toggle menu"
            >
              <MenuIcon className="w-6 h-6" />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Sidebar Backdrop Overlay */}
      {/* biome-ignore lint/a11y/useKeyWithClickEvents: Backdrop click-handler */}
      {/* biome-ignore lint/a11y/noStaticElementInteractions: Backdrop click-handler */}
      <div
        className={`fixed inset-0 z-40 bg-black/45 backdrop-blur-xs md:hidden transition-opacity duration-300 ${
          isOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
        onClick={() => setIsOpen(false)}
      />

      {/* Mobile Sidebar Drawer Panel */}
      <div
        className={`fixed top-0 right-0 bottom-0 z-50 w-[290px] max-w-[80vw] bg-white dark:bg-[#080b11] border-l border-brand-border/60 shadow-2xl p-6 flex flex-col justify-between transform transition-transform duration-300 ease-in-out md:hidden ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="space-y-6">
          {/* Top Header inside Sidebar */}
          <div className="flex items-center justify-between pb-4 border-b border-brand-border/60">
            <Link
              href="/"
              className="flex items-center space-x-2"
              onClick={() => setIsOpen(false)}
            >
              <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center font-bold text-white text-base font-heading shadow-md shadow-primary/20">
                N
              </div>
              <span className="text-lg font-bold font-heading text-brand-black dark:text-white tracking-tight">
                Novarsity
              </span>
            </Link>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="p-1.5 rounded-lg hover:bg-primary/5 text-gray-600 hover:text-primary dark:text-gray-300 dark:hover:text-primary transition-colors"
              aria-label="Close menu"
            >
              <XIcon className="w-5 h-5" />
            </button>
          </div>

          {/* Navigation Links with Icons */}
          <nav className="flex flex-col space-y-1">
            {mobileLinks.map((link) => {
              const isActive =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);

              let icon = <Globe2Icon className="w-4 h-4" />;
              if (link.href === "/") {
                icon = <HomeIcon className="w-4 h-4" />;
              } else if (link.href === "/services") {
                icon = <CpuIcon className="w-4 h-4" />;
              } else if (link.href === "/pricing") {
                icon = <Coins className="w-4 h-4" />;
              } else if (link.href === "/projects") {
                icon = <RocketIcon className="w-4 h-4" />;
              } else if (link.href === "/team") {
                icon = <UsersIcon className="w-4 h-4" />;
              } else if (link.href === "/blog") {
                icon = <BookOpenIcon className="w-4 h-4" />;
              } else if (link.href === "/contact") {
                icon = <MailIcon className="w-4 h-4" />;
              }

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className={`flex items-center space-x-3 px-4 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                    isActive
                      ? "bg-primary text-white"
                      : "text-gray-700 hover:bg-primary/5 hover:text-primary dark:text-gray-300 dark:hover:text-primary"
                  }`}
                >
                  <span className="shrink-0">{icon}</span>
                  <span>{link.label}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Bottom Actions inside Sidebar */}
        <div className="space-y-4 pt-6 border-t border-brand-border/60">
          {/* Mobile Language Switcher */}
          <div className="flex items-center justify-between px-2">
            <span className="text-xs text-gray-500 font-medium">
              {lang === "id" ? "Bahasa" : "Language"}
            </span>
            <div className="flex bg-brand-gray dark:bg-white/5 rounded-lg p-0.5 border border-brand-border/40">
              <button
                type="button"
                onClick={() => setLang("en")}
                className={`px-3 py-1 rounded-md text-xs font-bold transition-all ${
                  lang === "en"
                    ? "bg-white dark:bg-[#111622] text-primary shadow-sm"
                    : "text-gray-500 hover:text-brand-black dark:text-gray-400 dark:hover:text-white"
                }`}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => setLang("id")}
                className={`px-3 py-1 rounded-md text-xs font-bold transition-all ${
                  lang === "id"
                    ? "bg-white dark:bg-[#111622] text-primary shadow-sm"
                    : "text-gray-500 hover:text-brand-black dark:text-gray-400 dark:hover:text-white"
                }`}
              >
                ID
              </button>
            </div>
          </div>

          <div className="flex items-center justify-between px-2">
            <span className="text-xs text-gray-500 font-medium">Dark Mode</span>
            <button
              type="button"
              onClick={toggleTheme}
              className="p-2 rounded-full bg-brand-gray dark:bg-brand-gray/60 hover:bg-primary/5 text-gray-600 hover:text-primary dark:text-gray-300 dark:hover:text-primary transition-colors duration-150"
              aria-label="Toggle Theme"
            >
              {theme === "light" ? (
                <MoonIcon className="w-4 h-4" />
              ) : (
                <SunIcon className="w-4 h-4 text-amber-400" />
              )}
            </button>
          </div>

          <a
            href="https://github.com/untrustnova"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center w-full px-4 py-2.5 bg-brand-black text-white dark:bg-white dark:text-black rounded-lg hover:bg-primary hover:text-white dark:hover:bg-primary dark:hover:text-white transition-colors text-sm font-medium duration-200"
          >
            <IconBrandGithub className="w-4 h-4 mr-2" />
            <span>GitHub</span>
          </a>
        </div>
      </div>
    </header>
  );
}
