"use client";

import { FolderGit2, CameraIcon, Link2 } from "lucide-react";
import Link from "next/link";
import { useLanguage } from "../../lib/LanguageContext";
import { translations } from "../../lib/translations";

export default function Footer() {
  const { lang } = useLanguage();
  const t = translations[lang].common;

  return (
    <footer
      className="w-full"
      style={{ background: "var(--color-paper)", borderTop: "1px solid var(--color-rule)" }}
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-16 sm:py-20">
        {/* Statement heading */}
        <p
          className="font-bold leading-[1.1] max-w-2xl mb-14"
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "clamp(1.75rem, 4vw, 3.25rem)",
            letterSpacing: "-0.025em",
            color: "var(--color-ink)",
          }}
        >
          {lang === "id"
            ? "Siap membangun sesuatu yang luar biasa?"
            : "Ready to build something remarkable?"}
        </p>

        {/* Bottom bar */}
        <div
          className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6"
          style={{ borderTop: "1px solid var(--color-rule)" }}
        >
          {/* Wordmark */}
          <div className="flex items-center gap-2.5">
            <div
              className="w-7 h-7 rounded-lg flex items-center justify-center text-sm font-bold"
              style={{
                background: "var(--color-accent)",
                color: "var(--color-accent-ink)",
                fontFamily: "var(--font-display)",
              }}
            >
              N
            </div>
            <span
              className="font-bold text-sm"
              style={{ fontFamily: "var(--font-display)", color: "var(--color-ink)" }}
            >
              Novarsity
            </span>
          </div>

          {/* Nav links */}
          <nav className="flex flex-wrap gap-x-5 gap-y-2" aria-label="Footer navigation">
            {[
              { href: "/services", en: "Services", id: "Layanan" },
              { href: "/projects", en: "Projects", id: "Proyek" },
              { href: "/team", en: "Team", id: "Tim" },
              { href: "/pricing", en: "Pricing", id: "Harga" },
              { href: "/contact", en: "Contact", id: "Kontak" },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-xs transition-[color] duration-[180ms] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-focus)] rounded"
                style={{ color: "var(--color-muted)", fontFamily: "var(--font-body)" }}
              >
                {lang === "id" ? item.id : item.en}
              </Link>
            ))}
          </nav>

          {/* Social icons */}
          <div className="flex items-center gap-3">
            {[
              { href: "https://github.com/untrustnova", label: "GitHub", Icon: FolderGit2 },
              { href: "https://instagram.com/untrustnova", label: "Instagram", Icon: CameraIcon },
              { href: "https://linkedin.com/in/untrustnova", label: "LinkedIn", Icon: Link2 },
            ].map(({ href, label, Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="w-8 h-8 rounded-full flex items-center justify-center transition-[background-color,color] duration-[180ms] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-focus)]"
                style={{ background: "var(--color-paper)", border: "1px solid var(--color-rule)", color: "var(--color-muted)" }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = "var(--color-accent)";
                  e.currentTarget.style.color = "var(--color-accent-ink)";
                  e.currentTarget.style.borderColor = "var(--color-accent)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = "var(--color-paper)";
                  e.currentTarget.style.color = "var(--color-muted)";
                  e.currentTarget.style.borderColor = "var(--color-rule)";
                }}
              >
                <Icon size={14} />
              </a>
            ))}
          </div>

          {/* Copyright */}
          <small
            className="text-[11px] whitespace-nowrap"
            style={{ color: "var(--color-muted)", fontFamily: "var(--font-body)" }}
          >
            &copy; {new Date().getFullYear()} Novarsity
          </small>
        </div>
      </div>
    </footer>
  );
}
