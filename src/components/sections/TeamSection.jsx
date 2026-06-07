"use client";

import { IconBrandGithub, IconBrandLinkedin } from "@tabler/icons-react";
import { useLanguage } from "../../lib/LanguageContext";
import { team } from "../../data/homepage";

export default function TeamSection() {
  const { lang } = useLanguage();

  return (
    <section
      id="team"
      className="w-full max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-24 sm:py-32"
    >
      <div className="max-w-3xl mx-auto text-center mb-12 space-y-3">
        <div className="text-primary text-xs font-semibold tracking-wider font-sans uppercase">
          {lang === "id" ? "Insinyur & Desainer Kami" : "Our Engineers & Designers"}
        </div>
        <h2 className="text-3xl sm:text-4xl font-bold text-brand-black">
          {lang === "id" ? "Temui Tim Kami" : "Meet Our Team"}
        </h2>
        <p className="text-foreground/70 font-sans text-sm leading-relaxed">
          {lang === "id"
            ? "Para pengembang, desainer, dan administrator sistem yang mewujudkan proyek digital berkinerja tinggi."
            : "The developers, designers, and system administrators bringing high-performance digital projects to life."}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {team.map((member) => (
          <div
            key={member.name}
            className="group relative p-5 bg-white dark:bg-brand-gray/40 rounded-xl border border-brand-border hover:-translate-y-1 hover:shadow-lg hover:shadow-primary/5 transition-all duration-300 flex flex-col justify-between"
          >
            <div className="space-y-4">
              <div className="w-14 h-14 rounded-full overflow-hidden border-2 border-brand-border shadow-sm">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={member.image}
                  alt={`Portrait of ${member.name}, ${member.role}`}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  loading="lazy"
                />
              </div>
              <div className="space-y-1">
                <h3 className="text-base font-bold text-brand-black group-hover:text-primary transition-colors">
                  {member.name}
                </h3>
                <div className="text-[10px] font-bold text-primary uppercase font-sans tracking-wide">
                  {member.role}
                </div>
                <p className="text-xs text-foreground/60 font-sans leading-relaxed pt-1.5">
                  {member.bio}
                </p>
              </div>
            </div>

            <div className="pt-4 flex items-center space-x-2.5">
              <a
                href={member.github}
                target="_blank"
                rel="noopener noreferrer"
                className="w-7 h-7 rounded-full bg-brand-gray dark:bg-brand-gray/60 border border-brand-border/60 flex items-center justify-center text-foreground/60 hover:text-white hover:bg-brand-black transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                aria-label={`${member.name} on GitHub`}
              >
                <IconBrandGithub size={13} />
              </a>
              {/* LinkedIn hidden until URLs are available */}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
