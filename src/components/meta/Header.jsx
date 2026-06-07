"use client";

import {
  BookOpenIcon,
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
import { IconBrandGithub } from "@tabler/icons-react";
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
  const langDropdownRef = useRef(null);

  const mobileLinks = [
    { href: "/", label: lang === "id" ? "Beranda" : "Home" },
    { href: "/services", label: lang === "id" ? "Layanan" : "Services" },
    { href: "/projects", label: lang === "id" ? "Proyek" : "Projects" },
    { href: "/team", label: lang === "id" ? "Tim" : "Team" },
    { href: "/contact", label: lang === "id" ? "Kontak" : "Contact" },
  ];

  // Monitor scroll height — 70px threshold with hysteresis
  useEffect(() => {
    let lastScrollY = window.scrollY;
    const handleScroll = () => {
      const currentY = window.scrollY;
      if (currentY > 70) {
        setIsScrolled(true);
      } else if (currentY < 40) {
        setIsScrolled(false);
      }
      lastScrollY = currentY;
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  // Get theme from DOM
  useEffect(() => {
    if (typeof window !== "undefined") {
      const savedTheme = localStorage.getItem("theme") || "light";
      setTheme(savedTheme);
    }
  }, []);

  // Close language dropdown on outside click
  useEffect(() => {
    if (activeDropdown !== "lang") return;
    const handleClickOutside = (e) => {
      if (langDropdownRef.current && !langDropdownRef.current.contains(e.target)) {
        setActiveDropdown(null);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [activeDropdown]);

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

  useEffect(() => {
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  const navLinkClass = (active) =>
    `px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 ${
      active
        ? "bg-primary text-white shadow-sm shadow-primary/20"
        : "text-foreground/70 hover:text-primary hover:bg-primary/8 dark:text-foreground/70 dark:hover:text-primary dark:hover:bg-primary/8"
    }`;

  return (
    <header
      className={`sticky top-0 w-full z-50 transition-all duration-300 ${
        isScrolled ? "pt-3 px-4" : "p-0"
      }`}
    >
      <div
        className={`mx-auto transition-all duration-300 ${
          isScrolled
            ? "max-w-6xl w-full rounded-xl border border-brand-border/60 shadow-lg bg-white/85 dark:bg-brand-gray/90 backdrop-blur-md px-6"
            : "max-w-full w-full rounded-none border-b border-brand-border/60 bg-white/95 dark:bg-brand-gray/95 backdrop-blur-md px-8 lg:px-12"
        }`}
      >
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center">
            <Link
              href="/"
              className="flex items-center space-x-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 rounded-lg"
            >
              <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center font-bold text-white text-base font-heading shadow-md shadow-primary/25">
                N
              </div>
              <span className="text-xl font-bold font-heading text-brand-black dark:text-white tracking-tight">
                Novarsity
              </span>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-1" aria-label="Main navigation">
            <Link href="/" className={navLinkClass(pathname === "/")}>
              {lang === "id" ? "Beranda" : "Home"}
            </Link>
            <Link
              href="/services"
              className={navLinkClass(pathname === "/services")}
            >
              {lang === "id" ? "Layanan" : "Services"}
            </Link>
            <Link
              href="/projects"
              className={navLinkClass(pathname.startsWith("/projects"))}
            >
              {lang === "id" ? "Proyek" : "Projects"}
            </Link>
            <Link
              href="/team"
              className={navLinkClass(pathname.startsWith("/team"))}
            >
              {lang === "id" ? "Tim" : "Team"}
            </Link>
            <Link
              href="/contact"
              className={navLinkClass(pathname.startsWith("/contact"))}
            >
              {lang === "id" ? "Kontak" : "Contact"}
            </Link>
          </nav>

          <div className="flex items-center space-x-2">
            {/* Theme Toggle */}
            <button
              type="button"
              onClick={toggleTheme}
              className="p-2 rounded-full hover:bg-primary/8 text-foreground/60 hover:text-primary dark:text-foreground/70 dark:hover:text-primary transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
              aria-label={theme === "light" ? "Switch to dark mode" : "Switch to light mode"}
            >
              {theme === "light" ? (
                <MoonIcon className="w-4.5 h-4.5" />
              ) : (
                <SunIcon className="w-4.5 h-4.5 text-primary" />
              )}
            </button>

            {/* Language Switcher */}
            <div className="relative" ref={langDropdownRef}>
              <button
                type="button"
                onClick={() =>
                  setActiveDropdown(activeDropdown === "lang" ? null : "lang")
                }
                className="flex items-center space-x-1.5 px-2.5 py-1.5 rounded-full hover:bg-primary/8 text-foreground/60 hover:text-primary transition-colors text-xs font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
                aria-label="Change language"
                aria-expanded={activeDropdown === "lang"}
                aria-haspopup="listbox"
              >
                <Globe2Icon className="w-3.5 h-3.5" />
                <span className="uppercase">{lang}</span>
              </button>

              {activeDropdown === "lang" && (
                <div
                  className="absolute right-0 top-full pt-1.5 z-50 animate-in fade-in slide-in-from-top-1 duration-150"
                  role="listbox"
                  aria-label="Select language"
                >
                  <div className="bg-white dark:bg-brand-gray border border-brand-border/60 rounded-xl shadow-xl py-1.5 w-28 text-left">
                    {[
                      { code: "en", label: "English" },
                      { code: "id", label: "Indonesia" },
                    ].map(({ code, label }) => (
                      <button
                        key={code}
                        type="button"
                        role="option"
                        aria-selected={lang === code}
                        onClick={() => {
                          setLang(code);
                          setActiveDropdown(null);
                        }}
                        className={`w-full px-4 py-2 text-xs font-semibold text-left transition-colors flex items-center justify-between ${
                          lang === code
                            ? "text-primary bg-primary/8"
                            : "text-foreground/70 hover:bg-primary/5 hover:text-primary"
                        }`}
                      >
                        <span>{label}</span>
                        {lang === code && (
                          <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                        )}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* GitHub Button — desktop only */}
            <a
              href="https://github.com/untrustnova"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden md:flex items-center px-4 py-2 bg-brand-black text-white dark:bg-white dark:text-black rounded-full hover:bg-primary hover:text-white dark:hover:bg-primary dark:hover:text-white transition-colors text-sm font-medium duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
              aria-label="Visit Novarsity on GitHub"
            >
              <IconBrandGithub className="w-4 h-4 mr-1.5" />
              <span>GitHub</span>
            </a>

            {/* Mobile menu button */}
            <button
              type="button"
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden p-2 rounded-lg hover:bg-primary/8 text-foreground/70 hover:text-primary dark:text-foreground/70 dark:hover:text-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
              aria-label={isOpen ? "Close menu" : "Open menu"}
              aria-expanded={isOpen}
              aria-controls="mobile-drawer"
            >
              <MenuIcon className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Backdrop */}
      <div
        className={`fixed inset-0 z-40 bg-black/40 backdrop-blur-xs md:hidden transition-opacity duration-300 ${
          isOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
        onClick={() => setIsOpen(false)}
        aria-hidden="true"
      />

      {/* Mobile Drawer */}
      <div
        id="mobile-drawer"
        className={`fixed top-0 right-0 bottom-0 z-50 w-[290px] max-w-[82vw] bg-white dark:bg-[#080e18] border-l border-brand-border/60 shadow-2xl p-6 flex flex-col justify-between transform transition-transform duration-300 ease-in-out md:hidden ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
        role="dialog"
        aria-modal="true"
        aria-label="Navigation menu"
      >
        <div className="space-y-6">
          {/* Drawer Header */}
          <div className="flex items-center justify-between pb-4 border-b border-brand-border/60">
            <Link
              href="/"
              className="flex items-center space-x-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-lg"
              onClick={() => setIsOpen(false)}
            >
              <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center font-bold text-white text-base font-heading shadow-md shadow-primary/25">
                N
              </div>
              <span className="text-lg font-bold font-heading text-brand-black dark:text-white tracking-tight">
                Novarsity
              </span>
            </Link>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="p-1.5 rounded-lg hover:bg-primary/8 text-foreground/70 hover:text-primary dark:text-foreground/70 dark:hover:text-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              aria-label="Close menu"
            >
              <XIcon className="w-5 h-5" />
            </button>
          </div>

          {/* Navigation Links */}
          <nav className="flex flex-col space-y-1" aria-label="Mobile navigation">
            {mobileLinks.map((link) => {
              const isActive =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);

              const icons = {
                "/": <HomeIcon className="w-4 h-4" />,
                "/services": <CpuIcon className="w-4 h-4" />,
                "/pricing": <Coins className="w-4 h-4" />,
                "/projects": <RocketIcon className="w-4 h-4" />,
                "/team": <UsersIcon className="w-4 h-4" />,
                "/blog": <BookOpenIcon className="w-4 h-4" />,
                "/contact": <MailIcon className="w-4 h-4" />,
              };

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className={`flex items-center space-x-3 px-4 py-2.5 rounded-xl text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                    isActive
                      ? "bg-primary text-white"
                      : "text-foreground/70 hover:bg-primary/8 hover:text-primary dark:text-foreground/70 dark:hover:text-primary"
                  }`}
                >
                  <span className="shrink-0">{icons[link.href]}</span>
                  <span>{link.label}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Drawer Footer */}
        <div className="space-y-4 pt-6 border-t border-brand-border/60">
          {/* Language Switcher Mobile */}
          <div className="flex items-center justify-between px-2">
            <span className="text-xs text-foreground/60 font-medium">
              {lang === "id" ? "Bahasa" : "Language"}
            </span>
            <div className="flex bg-brand-gray dark:bg-white/5 rounded-lg p-0.5 border border-brand-border/40">
              {["en", "id"].map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => setLang(code)}
                  className={`px-3 py-1 rounded-md text-xs font-bold transition-all uppercase focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                    lang === code
                      ? "bg-white dark:bg-brand-gray text-primary shadow-sm"
                      : "text-foreground/60 hover:text-brand-black dark:hover:text-white"
                  }`}
                >
                  {code}
                </button>
              ))}
            </div>
          </div>

          {/* Dark Mode Toggle Mobile */}
          <div className="flex items-center justify-between px-2">
            <span className="text-xs text-foreground/60 font-medium">
              {lang === "id" ? "Mode Gelap" : "Dark Mode"}
            </span>
            <button
              type="button"
              onClick={toggleTheme}
              className="p-2 rounded-full bg-brand-gray dark:bg-brand-gray/60 hover:bg-primary/8 text-foreground/70 hover:text-primary dark:text-foreground/70 dark:hover:text-primary transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              aria-label="Toggle Theme"
            >
              {theme === "light" ? (
                <MoonIcon className="w-4 h-4" />
              ) : (
                <SunIcon className="w-4 h-4 text-primary" />
              )}
            </button>
          </div>

          {/* GitHub */}
          <a
            href="https://github.com/untrustnova"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center w-full px-4 py-2.5 bg-brand-black text-white dark:bg-white dark:text-black rounded-xl hover:bg-primary hover:text-white dark:hover:bg-primary dark:hover:text-white transition-colors text-sm font-medium duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <IconBrandGithub className="w-4 h-4 mr-2" />
            <span>GitHub</span>
          </a>
        </div>
      </div>
    </header>
  );
}
