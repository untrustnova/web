"use client";

import { partners } from "../../data/homepage";

export default function PartnersSection() {
  return (
    <section className="w-full max-w-7xl mx-auto px-8 lg:px-12 py-24 sm:py-32 border-y border-brand-border/40">
      <div className="flex flex-col lg:flex-row items-center justify-between gap-10 w-full">
        <div className="w-full lg:w-[35%] shrink-0 text-center lg:text-left space-y-1.5">
          <p className="text-sm" style={{ color: 'var(--color-muted)', fontFamily: 'var(--font-body)' }}>
            Trusted tools &amp; platforms we build with
          </p>
          <p className="text-xs text-foreground/60 font-sans max-w-sm leading-relaxed">
            We work alongside modern tech platforms, design systems, and
            academic sponsors to deliver quality digital solutions.
          </p>
        </div>

        <div className="w-full lg:w-[65%]">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {partners.map((partner) => (
              <div
                key={partner.name}
                className="flex flex-col items-center justify-center p-4 rounded-xl border bg-white dark:bg-brand-gray/40 hover:border-[var(--color-accent)] transition-[border-color] duration-[180ms]"
                style={{ borderColor: 'var(--color-rule)' }}
              >
                <div className="mb-2">{partner.logo}</div>
                <span
                  className="text-[10px] font-medium text-center font-sans"
                  style={{ color: 'var(--color-muted)' }}
                >
                  {partner.description}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
