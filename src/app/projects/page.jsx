"use client";

import { motion } from "framer-motion";
import { CalendarIcon, Github, StarIcon, UsersIcon } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import { getAllProjects } from "../../data/projects";
import { useLanguage } from "../../lib/LanguageContext";
import { translations } from "../../lib/translations";

export default function ProjectsPage() {
  const { lang } = useLanguage();
  const t = translations[lang].projects;
  const [filter, setFilter] = useState("all");

  const projects = getAllProjects(lang);

  const filteredProjects =
    filter === "all"
      ? projects
      : projects.filter((project) => project.category === filter);

  return (
    <div className="py-14 bg-background relative">
      <div className="absolute inset-0 image-dot opacity-[0.15] -z-10"></div>

      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        {/* Hero Section */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-4">
          <div className="inline-flex items-center px-3 py-1 rounded-full bg-primary-light dark:bg-primary/20 text-primary text-xs font-semibold uppercase tracking-wider">
            {t.subtitle}
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-brand-black">
            {t.title}
          </h1>
          <p className="text-sm sm:text-base text-foreground/70 font-sans leading-relaxed">
            {t.desc}
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap gap-2 justify-center mb-10">
          {t.categories.map((category) => (
            <button
              type="button"
              key={category.id}
              onClick={() => setFilter(category.id)}
              className={`px-4.5 py-1.5 rounded-full text-xs font-semibold transition-[background-color,border-color,color] duration-[180ms] border ${
                filter === category.id
                  ? "bg-primary text-white border-primary shadow-sm shadow-primary/25"
                  : "bg-brand-gray dark:bg-brand-gray/40 text-gray-600 dark:text-gray-300 border-brand-border/40 hover:bg-gray-200 dark:hover:bg-brand-border hover:text-brand-black dark:hover:text-white"
              }`}
            >
              {category.label}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project) => (
            <motion.div
              key={project.id}
              layout
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3 }}
              className="group bg-white dark:bg-brand-gray/40 rounded-xl border border-brand-border overflow-hidden flex flex-col justify-between hover:border-primary/50 hover:shadow-xl transition-[border-color,color] duration-[180ms]"
            >
              <div>
                {/* Project Image */}
                <div className="relative h-44 overflow-hidden bg-brand-gray">
                  <Image
                    src={project.image}
                    alt={`Screenshot of ${project.title} project`}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                  <div className="absolute top-3 right-3">
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-wider border ${
                        project.status === "active"
                          ? "bg-emerald-50 dark:bg-emerald-950/30 text-emerald-700 dark:text-emerald-400 border-emerald-200 dark:border-emerald-900/50"
                          : "bg-gray-50 dark:bg-gray-800/30 text-gray-600 dark:text-gray-400 border-gray-200 dark:border-gray-700/50"
                      }`}
                    >
                      {project.status === "active"
                        ? t.statusActive
                        : t.statusCompleted}
                    </span>
                  </div>
                  {!project.live && (
                    <div className="absolute bottom-3 left-3">
                      <span className="flex items-center gap-1 px-2 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-wider bg-amber-50 dark:bg-amber-950/40 text-amber-600 dark:text-amber-400 border border-amber-200 dark:border-amber-800/50">
                        {lang === "id" ? "Demo Segera" : "Demo Soon"}
                      </span>
                    </div>
                  )}
                </div>

                {/* Project Content */}
                <div className="p-5">
                  <div className="flex items-start justify-between mb-3">
                    <h3 className="text-base font-bold text-brand-black dark:text-white group-hover:text-primary transition-colors">
                      {project.title}
                    </h3>
                    <div className="flex items-center space-x-1 shrink-0">
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-1.5 text-gray-500 hover:text-brand-black dark:hover:text-white hover:bg-brand-gray dark:hover:bg-brand-border rounded-lg transition-colors"
                        aria-label="GitHub Repository"
                      >
                        <Github className="w-4 h-4" />
                      </a>
                    </div>
                  </div>

                  <p className="text-xs text-foreground/60 leading-relaxed font-sans mb-4">
                    {project.description}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-0.5 bg-brand-gray dark:bg-brand-gray/60 border border-brand-border/40 text-gray-600 dark:text-gray-300 rounded-md text-[9px] font-semibold font-sans"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Stats & Actions */}
              <div className="px-5 pb-5 pt-3 border-t border-brand-border/60 flex items-center justify-between">
                <div className="flex items-center space-x-3.5">
                  <div className="flex items-center text-[10px] text-gray-500 dark:text-gray-400 font-sans">
                    <StarIcon className="w-3 h-3 mr-1 text-gray-400" />
                    <span>{project.stars}</span>
                  </div>
                  <div className="flex items-center text-[10px] text-gray-500 dark:text-gray-400 font-sans">
                    <UsersIcon className="w-3 h-3 mr-1 text-gray-400" />
                    <span>{project.contributors}</span>
                  </div>
                </div>
                <div className="flex items-center text-[10px] text-gray-400 font-sans">
                  <CalendarIcon className="w-3 h-3 mr-1" />
                  <span>2026</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Open Source Banner */}
        <div
          className="mt-16 text-white rounded-2xl p-10 text-center overflow-hidden"
          style={{ background: 'var(--color-surface-dark)' }}
        >
          <div className="max-w-2xl mx-auto space-y-5">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
              {t.bannerTitle}
            </h2>
            <p className="text-xs sm:text-sm text-gray-400 font-sans leading-relaxed">
              {t.bannerDesc}
            </p>
            <div className="pt-1">
              <a
                href="https://github.com/untrustnova"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center px-7 py-3 bg-primary text-white rounded-full font-medium hover:bg-primary-hover transition-colors shadow-lg shadow-primary/20 text-sm"
              >
                <Github className="w-4 h-4 mr-2" />
                <span>{t.bannerBtn}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
