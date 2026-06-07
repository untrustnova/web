"use client";

import { IconBrandGithub } from "@tabler/icons-react";
import { motion } from "framer-motion";
import { CalendarIcon, StarIcon, UsersIcon } from "lucide-react";
import { useState } from "react";

export default function ProjectsPage() {
  const [filter, setFilter] = useState("all");

  const projects = [
    {
      id: 1,
      title: "Novarsity Web Framework",
      description:
        "A high-performance boilerplate and component setup optimized for React, Next.js, and Tailwind CSS v4 deployments.",
      category: "web",
      tags: ["Next.js", "React 19", "Tailwind CSS v4"],
      stars: 148,
      contributors: 3,
      status: "active",
      github: "https://github.com/untrustnova",
      live: "https://github.com/untrustnova",
      image:
        "https://images.unsplash.com/photo-1551650975-87deedd944c3?w=800&h=400&fit=crop",
    },
    {
      id: 2,
      title: "Enterprise Core Network Architectures",
      description:
        "Automated network setups using Terraform and Cloud Core networks designed for high availability and failover.",
      category: "networking",
      tags: ["Terraform", "AWS", "Nginx", "IT Security"],
      stars: 34,
      contributors: 2,
      status: "active",
      github: "https://github.com/untrustnova",
      live: "",
      image:
        "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&h=400&fit=crop",
    },
    {
      id: 3,
      title: "Sleek UI Design Token System",
      description:
        "A design system built to bridge the gap between creative Figma drafts and codebases via structured design tokens.",
      category: "design",
      tags: ["Figma", "UI/UX", "Design Tokens"],
      stars: 87,
      contributors: 2,
      status: "completed",
      github: "https://github.com/untrustnova",
      live: "",
      image:
        "https://images.unsplash.com/photo-1561070791-26c113006238?w=800&h=400&fit=crop",
    },
    {
      id: 4,
      title: "3D Assets Explorer",
      description:
        "A web-based 3D renderer allowing real-time previews of custom low-poly models built for web and mobile game engines.",
      category: "3d",
      tags: ["Three.js", "WebGl", "Blender", "Assets"],
      stars: 56,
      contributors: 3,
      status: "active",
      github: "https://github.com/untrustnova",
      live: "https://github.com/untrustnova",
      image:
        "https://images.unsplash.com/photo-1627398242454-45a1465c2479?w=800&h=400&fit=crop",
    },
    {
      id: 5,
      title: "Novarsity Mobile Shell",
      description:
        "A highly modular React Native application shell featuring clean state management and offline-first database synchronizations.",
      category: "apps",
      tags: ["React Native", "SQLite", "Zustand"],
      stars: 112,
      contributors: 3,
      status: "completed",
      github: "https://github.com/untrustnova",
      live: "",
      image:
        "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=400&fit=crop",
    },
  ];

  const categories = [
    { id: "all", label: "All Projects" },
    { id: "web", label: "Web Apps" },
    { id: "apps", label: "Mobile Apps" },
    { id: "networking", label: "Networking & IT" },
    { id: "design", label: "UI/UX Design" },
    { id: "3d", label: "3D Animations" },
  ];

  const filteredProjects =
    filter === "all"
      ? projects
      : projects.filter((project) => project.category === filter);

  return (
    <div className="py-14 bg-background relative">
      <div className="absolute inset-0 image-dot opacity-[0.15] -z-10">
      </div>

      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        {/* Hero Section */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-4">
          <div className="inline-flex items-center px-3 py-1 rounded-full bg-primary-light dark:bg-primary/20 text-primary text-xs font-semibold uppercase tracking-wider">
            Case Studies
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-brand-black">
            Our <span className="text-primary">Projects</span>
          </h1>
          <p className="text-sm sm:text-base text-foreground/70 font-sans leading-relaxed">
            Explore our curated selection of digital projects, open-source
            libraries, and client setups.
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap gap-2 justify-center mb-10">
          {categories.map((category) => (
            <button
              type="button"
              key={category.id}
              onClick={() => setFilter(category.id)}
              className={`px-4.5 py-1.5 rounded-full text-xs font-semibold transition-all duration-200 border ${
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
              className="group bg-white dark:bg-brand-gray/40 rounded-xl border border-brand-border overflow-hidden flex flex-col justify-between hover:border-primary/50 hover:shadow-xl transition-all duration-300"
            >
              <div>
                {/* Project Image */}
                <div className="relative h-44 overflow-hidden bg-brand-gray">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={project.image}
                    alt={`Screenshot of ${project.title} project`}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  <div className="absolute top-3 right-3">
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-wider border ${
                        project.status === "active"
                          ? "bg-emerald-50 dark:bg-emerald-950/30 text-emerald-700 dark:text-emerald-400 border-emerald-200 dark:border-emerald-900/50"
                          : "bg-gray-50 dark:bg-gray-800/30 text-gray-600 dark:text-gray-400 border-gray-200 dark:border-gray-700/50"
                      }`}
                    >
                      {project.status}
                    </span>
                  </div>
                  {!project.live && (
                    <div className="absolute bottom-3 left-3">
                      <span className="flex items-center gap-1 px-2 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-wider bg-amber-50 dark:bg-amber-950/40 text-amber-600 dark:text-amber-400 border border-amber-200 dark:border-amber-800/50">
                        Demo Soon
                      </span>
                    </div>
                  )}
                </div>

                {/* Project Content */}
                <div className="p-5">
                  <div className="flex items-start justify-between mb-3">
                    <h3 className="text-base font-bold text-brand-black group-hover:text-primary transition-colors">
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
                        <IconBrandGithub className="w-4 h-4" />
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
          className="mt-16 text-white rounded-2xl p-10 text-center relative overflow-hidden"
          style={{ background: "linear-gradient(135deg, #1a3a5c 0%, #0e2540 40%, #0b1e35 100%)" }}
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary/15 rounded-full blur-3xl pointer-events-none"></div>
          <div className="relative z-10 max-w-2xl mx-auto space-y-5">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
              Open Source Contributions
            </h2>
            <p className="text-xs sm:text-sm text-gray-400 font-sans leading-relaxed">
              We strongly support open collaboration. Most of our custom
              scripts, component boilerplate setups, and CLI packages are open
              source on GitHub.
            </p>
            <div className="pt-1">
              <a
                href="https://github.com/untrustnova"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center px-7 py-3 bg-primary text-white rounded-full font-medium hover:bg-primary-hover transition-colors shadow-lg shadow-primary/20 text-sm"
              >
                <IconBrandGithub className="w-4 h-4 mr-2" />
                <span>Visit Novarsity on GitHub</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
