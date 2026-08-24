"use client";

import {
  BookOpenIcon,
  Coins,
  CpuIcon,
  FolderGit2,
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
import { useIntro } from "../../lib/IntroContext";
import { useLanguage } from "../../lib/LanguageContext";

export default function Header() {
  const { isIntroActive } = useIntro();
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
    let _lastScrollY = window.scrollY;
    const handleScroll = () => {
      const currentY = window.scrollY;
      if (currentY > 70) {
        setIsScrolled(true);
      } else if (currentY < 40) {
        setIsScrolled(false);
      }
      _lastScrollY = currentY;
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsOpen(false);
  }, []);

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
      if (
        langDropdownRef.current &&
        !langDropdownRef.current.contains(e.target)
      ) {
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
    `px-4 py-1.5 rounded-full text-sm font-medium transition-[background-color,color] duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-focus)] focus-visible:ring-offset-2 ${
      active
        ? "bg-[var(--color-accent)] text-[var(--color-accent-ink)]"
        : "text-[var(--color-muted)] hover:text-[var(--color-accent)]"
    }`;

  return (
    <header
      className={`sticky top-0 w-full transition-[padding] duration-300 ${
        isIntroActive ? "opacity-0 pointer-events-none" : ""
      } ${isScrolled ? "pt-3 px-4" : "p-0"}`}
      style={{ zIndex: "var(--z-sticky-nav)" }}
    >
      <div
        className={`mx-auto transition-[max-width,background-color,border-radius,box-shadow,padding] duration-300 backdrop-blur-md ${
          isScrolled
            ? "max-w-[44rem] w-[calc(100%-2rem)] rounded-full border shadow-lg px-5"
            : "max-w-full w-full rounded-none border-b px-8 lg:px-12"
        }`}
        style={{
          background: isScrolled
            ? "color-mix(in srgb, var(--color-paper) 90%, transparent)"
            : "color-mix(in srgb, var(--color-paper) 95%, transparent)",
          borderColor: "var(--color-rule)",
        }}
      >
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center">
            <Link
              href="/"
              className="flex items-center space-x-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-focus)] focus-visible:ring-offset-2 rounded-lg"
            >
              <div
                className="w-8 h-8 rounded-lg flex items-center justify-center font-bold text-base"
                style={{
                  background: "var(--color-accent)",
                  color: "var(--color-accent-ink)",
                  fontFamily: "var(--font-display)",
                }}
              >
                N
              </div>
              <span
                className="text-xl font-bold tracking-tight"
                style={{
                  fontFamily: "var(--font-display)",
                  color: "var(--color-ink)",
                }}
              >
                Novarsity
              </span>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <nav
            className="hidden md:flex items-center space-x-1"
            aria-label="Main navigation"
          >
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
              className="p-2 rounded-full transition-[background-color,color] duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-focus)] focus-visible:ring-offset-2"
              style={{ color: "var(--color-muted)" }}
              aria-label={
                theme === "light"
                  ? "Switch to dark mode"
                  : "Switch to light mode"
              }
            >
              {theme === "light" ? (
                <MoonIcon className="w-4.5 h-4.5" />
              ) : (
                <SunIcon
                  className="w-4.5 h-4.5"
                  style={{ color: "var(--color-accent)" }}
                />
              )}
            </button>

            {/* Language Switcher */}
            <div className="relative" ref={langDropdownRef}>
              <button
                type="button"
                onClick={() =>
                  setActiveDropdown(activeDropdown === "lang" ? null : "lang")
                }
                className="flex items-center space-x-1.5 px-2.5 py-1.5 rounded-full transition-[background-color,color] text-xs font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-focus)] focus-visible:ring-offset-2"
                style={{ color: "var(--color-muted)", fontFamily: "var(--font-body)" }}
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
                  <div
                    className="rounded-xl shadow-xl py-1.5 w-28 text-left"
                    style={{
                      background: "var(--color-paper)",
                      border: "1px solid var(--color-rule)",
                    }}
                  >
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
                        className="w-full px-4 py-2 text-xs font-semibold text-left transition-[background-color,color] flex items-center justify-between"
                        style={{
                          color:
                            lang === code
                              ? "var(--color-accent)"
                              : "var(--color-muted)",
                          fontFamily: "var(--font-body)",
                        }}
                      >
                        <span>{label}</span>
                        {lang === code && (
                          <span
                            className="w-1.5 h-1.5 rounded-full"
                            style={{ background: "var(--color-accent)" }}
                          />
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
              className="hidden md:flex items-center px-4 py-2 rounded-full transition-[background-color,color] text-sm font-medium duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-focus)] focus-visible:ring-offset-2"
              style={{
                background: "var(--color-ink)",
                color: "var(--color-paper)",
                fontFamily: "var(--font-body)",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = "var(--color-accent)";
                e.currentTarget.style.color = "var(--color-accent-ink)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "var(--color-ink)";
                e.currentTarget.style.color = "var(--color-paper)";
              }}
              aria-label="Visit Novarsity on GitHub"
            >
              <FolderGit2 className="w-4 h-4 mr-1.5" />
              <span>GitHub</span>
            </a>

            {/* Mobile menu button */}
            <button
              type="button"
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden p-2 rounded-lg transition-[background-color,color] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-focus)] focus-visible:ring-offset-2"
              style={{ color: "var(--color-muted)" }}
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
        className={`fixed top-0 right-0 bottom-0 z-50 w-[290px] max-w-[82vw] border-l shadow-2xl p-6 flex flex-col justify-between transform transition-transform duration-300 ease-in-out md:hidden ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
        style={{
          background: "var(--color-paper)",
          borderColor: "var(--color-rule)",
        }}
        role="dialog"
        aria-modal="true"
        aria-label="Navigation menu"
      >
        <div className="space-y-6">
          {/* Drawer Header */}
          <div
            className="flex items-center justify-between pb-4 border-b"
            style={{ borderColor: "var(--color-rule)" }}
          >
            <Link
              href="/"
              className="flex items-center space-x-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-focus)] rounded-lg"
              onClick={() => setIsOpen(false)}
            >
              <div
                className="w-8 h-8 rounded-lg flex items-center justify-center font-bold text-base"
                style={{
                  background: "var(--color-accent)",
                  color: "var(--color-accent-ink)",
                  fontFamily: "var(--font-display)",
                }}
              >
                N
              </div>
              <span
                className="text-lg font-bold tracking-tight"
                style={{
                  fontFamily: "var(--font-display)",
                  color: "var(--color-ink)",
                }}
              >
                Novarsity
              </span>
            </Link>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="p-1.5 rounded-lg transition-[background-color,color] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-focus)]"
              style={{ color: "var(--color-muted)" }}
              aria-label="Close menu"
            >
              <XIcon className="w-5 h-5" />
            </button>
          </div>

          {/* Navigation Links */}
          <nav
            className="flex flex-col space-y-1"
            aria-label="Mobile navigation"
          >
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
                  className="flex items-center space-x-3 px-4 py-2.5 rounded-xl text-sm font-medium transition-[background-color,color] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-focus)]"
                  style={
                    isActive
                      ? {
                          background: "var(--color-accent)",
                          color: "var(--color-accent-ink)",
                          fontFamily: "var(--font-body)",
                        }
                      : {
                          color: "var(--color-muted)",
                          fontFamily: "var(--font-body)",
                        }
                  }
                >
                  <span className="shrink-0">{icons[link.href]}</span>
                  <span>{link.label}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Drawer Footer */}
        <div
          className="space-y-4 pt-6 border-t"
          style={{ borderColor: "var(--color-rule)" }}
        >
          {/* Language Switcher Mobile */}
          <div className="flex items-center justify-between px-2">
            <span
              className="text-xs font-medium"
              style={{ color: "var(--color-muted)", fontFamily: "var(--font-body)" }}
            >
              {lang === "id" ? "Bahasa" : "Language"}
            </span>
            <div
              className="flex rounded-lg p-0.5 border"
              style={{
                background: "var(--color-paper)",
                borderColor: "var(--color-rule)",
              }}
            >
              {["en", "id"].map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => setLang(code)}
                  className="px-3 py-1 rounded-md text-xs font-bold transition-[background-color,color] uppercase focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-focus)]"
                  style={
                    lang === code
                      ? {
                          background: "var(--color-ink)",
                          color: "var(--color-paper)",
                          fontFamily: "var(--font-body)",
                        }
                      : {
                          color: "var(--color-muted)",
                          fontFamily: "var(--font-body)",
                        }
                  }
                >
                  {code}
                </button>
              ))}
            </div>
          </div>

          {/* Dark Mode Toggle Mobile */}
          <div className="flex items-center justify-between px-2">
            <span
              className="text-xs font-medium"
              style={{ color: "var(--color-muted)", fontFamily: "var(--font-body)" }}
            >
              {lang === "id" ? "Mode Gelap" : "Dark Mode"}
            </span>
            <button
              type="button"
              onClick={toggleTheme}
              className="p-2 rounded-full transition-[background-color,color] duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-focus)]"
              style={{ color: "var(--color-muted)" }}
              aria-label="Toggle Theme"
            >
              {theme === "light" ? (
                <MoonIcon className="w-4 h-4" />
              ) : (
                <SunIcon
                  className="w-4 h-4"
                  style={{ color: "var(--color-accent)" }}
                />
              )}
            </button>
          </div>

          {/* GitHub */}
          <a
            href="https://github.com/untrustnova"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center w-full px-4 py-2.5 rounded-xl transition-[background-color,color] text-sm font-medium duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-focus)]"
            style={{
              background: "var(--color-ink)",
              color: "var(--color-paper)",
              fontFamily: "var(--font-body)",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = "var(--color-accent)";
              e.currentTarget.style.color = "var(--color-accent-ink)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "var(--color-ink)";
              e.currentTarget.style.color = "var(--color-paper)";
            }}
          >
            <FolderGit2 className="w-4 h-4 mr-2" />
            <span>GitHub</span>
          </a>
        </div>
      </div>
    </header>
  );
}
