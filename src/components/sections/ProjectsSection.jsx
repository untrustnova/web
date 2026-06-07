"use client";

import Link from "next/link";
import { ChevronRightIcon, ClockIcon, StarIcon, UsersIcon } from "lucide-react";
import { IconBrandGithub } from "@tabler/icons-react";
import { latestProjects } from "../../data/homepage";
import { useLanguage } from "../../lib/LanguageContext";
import { translations } from "../../lib/translations";

export default function ProjectsSection() {
  const { lang } = useLanguage();

  return (
    <section className="w-full bg-brand-gray/30 border-y border-brand-border/40 py-24 sm:py-32">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-10 gap-4">
          <div className="space-y-2">
            <div className="text-primary text-xs font-semibold tracking-wider font-sans uppercase">
              {lang === "id" ? "Sorotan Portofolio" : "Portfolio Highlights"}
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-brand-black">
              {lang === "id" ? "Proyek Terbaru" : "Latest Projects"}
            </h2>
            <p className="text-foreground/70 font-sans max-w-xl text-xs sm:text-sm leading-relaxed">
              {lang === "id"
                ? "Jelajahi proyek digital terbaru, platform kustom, dan kontribusi open-source kami."
                : "Explore our latest digital builds, custom platforms, and open-source contributions."}
            </p>
          </div>
          <Link
            href="/projects"
            className="inline-flex items-center px-4.5 py-2 bg-white dark:bg-brand-gray border border-brand-border hover:border-primary hover:text-primary rounded-full text-xs font-semibold transition-all duration-200 shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <span>{lang === "id" ? "Lihat semua proyek" : "View all projects"}</span>
            <ChevronRightIcon size={12} className="ml-1" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {latestProjects.map((project) => {
            const hasLive = Boolean(project.live);
            return (
              <div
                key={project.id}
                className="group bg-white dark:bg-brand-gray/40 rounded-xl border border-brand-border overflow-hidden flex flex-col justify-between hover:-translate-y-1 hover:shadow-lg hover:shadow-primary/5 hover:border-primary/40 transition-all duration-300"
              >
                <div>
                  <div className="relative h-40 overflow-hidden bg-brand-gray">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={project.image}
                      alt={`Screenshot of ${project.title} project`}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      loading="lazy"
                    />
                    <div className="absolute top-3 right-3">
                      <span className="px-2 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-wider bg-white dark:bg-brand-gray border border-brand-border text-primary shadow-sm">
                        {project.category}
                      </span>
                    </div>
                    {/* Coming Soon overlay for projects without live demo */}
                    {!hasLive && (
                      <div className="absolute bottom-3 left-3">
                        <span className="flex items-center gap-1 px-2 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-wider bg-amber-50 dark:bg-amber-950/40 text-amber-600 dark:text-amber-400 border border-amber-200 dark:border-amber-800/50">
                          <ClockIcon size={8} />
                          {lang === "id" ? "Demo Segera" : "Demo Soon"}
                        </span>
                      </div>
                    )}
                  </div>
                  <div className="p-5">
                    <h3 className="text-sm font-bold text-brand-black group-hover:text-primary transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-[11px] text-foreground/60 font-sans mt-2 leading-relaxed">
                      {project.desc}
                    </p>
                  </div>
                </div>
                <div className="px-5 pb-5 pt-3 border-t border-brand-border/60 flex items-center justify-between">
                  <div className="flex items-center space-x-2.5">
                    <span className="flex items-center text-[10px] text-foreground/60 font-sans">
                      <StarIcon className="w-2.5 h-2.5 mr-1 text-primary/60 fill-primary/60" />
                      {project.stars}
                    </span>
                    <span className="flex items-center text-[10px] text-foreground/60 font-sans">
                      <UsersIcon className="w-2.5 h-2.5 mr-1 text-foreground/40" />
                      {project.contributors}
                    </span>
                  </div>
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-1.5 text-foreground/40 hover:text-primary hover:bg-primary/8 rounded-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                    aria-label={`${project.title} on GitHub`}
                  >
                    <IconBrandGithub size={14} />
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
