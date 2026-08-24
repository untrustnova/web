"use client";

import { ChevronRightIcon, ClockIcon, FolderGit2, StarIcon, UsersIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { getLatestProjects } from "../../data/projects";
import { useLanguage } from "../../lib/LanguageContext";

export default function ProjectsSection() {
  const { lang } = useLanguage();
  const projects = getLatestProjects(lang);

  return (
    <section
      className="w-full py-24 sm:py-32"
      style={{
        background: 'var(--color-paper-2)',
        borderTop: '1px solid var(--color-rule)',
        borderBottom: '1px solid var(--color-rule)',
      }}
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-10 gap-4">
          <div className="space-y-2">
            <h2
              className="text-3xl sm:text-4xl font-bold"
              style={{ fontFamily: 'var(--font-display)', letterSpacing: '-0.025em', color: 'var(--color-ink)' }}
            >
              {lang === "id" ? "Proyek Terbaru" : "Latest Projects"}
            </h2>
            <p className="font-sans max-w-xl text-xs sm:text-sm leading-relaxed" style={{ color: 'var(--color-ink-2)' }}>
              {lang === "id"
                ? "Jelajahi proyek digital terbaru, platform kustom, dan kontribusi open-source kami."
                : "Explore our latest digital builds, custom platforms, and open-source contributions."}
            </p>
          </div>
          <Link
            href="/projects"
            className="inline-flex items-center rounded-full px-4 py-2 text-xs font-semibold shrink-0 transition-[border-color,color] duration-[180ms] focus-visible:outline-none focus-visible:ring-2 hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]"
            style={{
              border: '1px solid var(--color-rule)',
              color: 'var(--color-ink-2)',
              background: 'transparent',
            }}
          >
            <span>
              {lang === "id" ? "Lihat semua proyek" : "View all projects"}
            </span>
            <ChevronRightIcon size={12} className="ml-1" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {projects.map((project, index) => {
            const hasLive = Boolean(project.live);
            return (
              <div
                key={project.id}
                className={`group rounded-xl border overflow-hidden flex flex-col justify-between transition-[border-color] duration-[180ms] hover:border-[var(--color-accent)] ${index === 0 ? 'md:col-span-2' : ''}`}
                style={{ background: 'var(--color-paper)', borderColor: 'var(--color-rule)' }}
              >
                <div>
                  <div className="relative h-40 overflow-hidden" style={{ background: 'var(--color-paper-2)' }}>
                    <Image
                      src={project.image}
                      alt={`Screenshot of ${project.title} project`}
                      fill
                      className="object-cover transition-transform duration-500"
                      sizes="(max-width: 768px) 100vw, 33vw"
                    />
                    <div className="absolute top-3 right-3">
                      <span
                        className="px-2 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-wider shadow-sm"
                        style={{ background: 'var(--color-paper)', border: '1px solid var(--color-rule)', color: 'var(--color-accent)' }}
                      >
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
                    <h3 className="text-sm font-bold transition-colors" style={{ color: 'var(--color-ink)' }}>
                      {project.title}
                    </h3>
                    <p className="text-[11px] font-sans mt-2 leading-relaxed" style={{ color: 'var(--color-ink-2)' }}>
                      {project.desc}
                    </p>
                  </div>
                </div>
                <div
                  className="px-5 pb-5 pt-3 flex items-center justify-between"
                  style={{ borderTop: '1px solid var(--color-rule)' }}
                >
                  <div className="flex items-center space-x-2.5">
                    <span className="flex items-center text-[10px] font-sans" style={{ color: 'var(--color-muted)' }}>
                      <StarIcon className="w-2.5 h-2.5 mr-1" style={{ color: 'var(--color-accent)', fill: 'var(--color-accent)', opacity: 0.6 }} />
                      {project.stars}
                    </span>
                    <span className="flex items-center text-[10px] font-sans" style={{ color: 'var(--color-muted)' }}>
                      <UsersIcon className="w-2.5 h-2.5 mr-1" style={{ color: 'var(--color-muted)' }} />
                      {project.contributors}
                    </span>
                  </div>
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-1.5 rounded-lg transition-colors focus-visible:outline-none focus-visible:ring-2"
                    style={{ color: 'var(--color-muted)' }}
                    onMouseEnter={e => { e.currentTarget.style.color = 'var(--color-accent)'; }}
                    onMouseLeave={e => { e.currentTarget.style.color = 'var(--color-muted)'; }}
                    aria-label={`${project.title} on GitHub`}
                  >
                    <FolderGit2 className="w-3.5 h-3.5" />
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
