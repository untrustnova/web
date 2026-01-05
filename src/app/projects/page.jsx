"use client";

import { ExternalLinkIcon, GithubIcon, StarIcon, UsersIcon, CalendarIcon } from "lucide-react";
import Image from "next/image";
import { useState } from "react";

export default function ProjectsPage() {
  const [filter, setFilter] = useState("all");
  
  const projects = [
    {
      id: 1,
      title: "Open Source Toolkit",
      description: "A comprehensive collection of developer tools and utilities for modern web development.",
      category: "tools",
      tags: ["Open Source", "TypeScript", "Developer Tools"],
      stars: 1243,
      contributors: 42,
      status: "active",
      github: "https://github.com/untrustnova/toolkit",
      live: "https://demo.untrustnova.com",
      image: "https://images.unsplash.com/photo-1551650975-87deedd944c3?w=800&h=400&fit=crop"
    },
    {
      id: 2,
      title: "Community Platform",
      description: "A platform for communities to connect, share knowledge, and collaborate on projects.",
      category: "platform",
      tags: ["React", "Next.js", "Real-time"],
      stars: 567,
      contributors: 18,
      status: "active",
      github: "https://github.com/untrustnova/community",
      live: "https://community.untrustnova.com",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h-400&fit=crop"
    },
    // Add more projects...
  ];

  const categories = [
    { id: "all", label: "All Projects" },
    { id: "tools", label: "Developer Tools" },
    { id: "platform", label: "Platforms" },
    { id: "web", label: "Web Applications" },
    { id: "api", label: "APIs" },
    { id: "mobile", label: "Mobile Apps" }
  ];

  const filteredProjects = filter === "all" 
    ? projects 
    : projects.filter(project => project.category === filter);

  return (
    <div className="py-20">
      <div className="max-w-7xl mx-auto px-6">
        {/* Hero Section */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
            Our <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Projects</span>
          </h1>
          <p className="text-xl text-gray-600">
            Explore our portfolio of innovative projects, from open-source tools to custom solutions.
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap gap-2 justify-center mb-12">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setFilter(category.id)}
              className={`px-6 py-2.5 rounded-full font-medium transition-all duration-300 ${
                filter === category.id
                  ? "bg-gradient-to-r from-blue-600 to-purple-600 text-white"
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              }`}
            >
              {category.label}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project) => (
            <div key={project.id} className="group bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300">
              {/* Project Image */}
              <div className="relative h-48 overflow-hidden">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-4 right-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                    project.status === "active" 
                      ? "bg-green-100 text-green-800" 
                      : "bg-yellow-100 text-yellow-800"
                  }`}>
                    {project.status}
                  </span>
                </div>
              </div>

              {/* Project Content */}
              <div className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <h3 className="text-xl font-bold text-gray-900">{project.title}</h3>
                  <div className="flex items-center space-x-2">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                    >
                      <GithubIcon className="w-5 h-5" />
                    </a>
                    {project.live && (
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                      >
                        <ExternalLinkIcon className="w-5 h-5" />
                      </a>
                    )}
                  </div>
                </div>

                <p className="text-gray-600 mb-4">{project.description}</p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tags.map((tag, index) => (
                    <span
                      key={index}
                      className="px-3 py-1 bg-gray-100 text-gray-600 rounded-full text-sm"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Stats */}
                <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                  <div className="flex items-center space-x-4">
                    <div className="flex items-center text-gray-600">
                      <StarIcon className="w-4 h-4 mr-1" />
                      <span className="text-sm">{project.stars.toLocaleString()}</span>
                    </div>
                    <div className="flex items-center text-gray-600">
                      <UsersIcon className="w-4 h-4 mr-1" />
                      <span className="text-sm">{project.contributors}</span>
                    </div>
                  </div>
                  <div className="flex items-center text-gray-500 text-sm">
                    <CalendarIcon className="w-4 h-4 mr-1" />
                    <span>2024</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Open Source Section */}
        <div className="mt-20 bg-gradient-to-r from-blue-50 to-purple-50 rounded-3xl p-12">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">
              Open Source & Community
            </h2>
            <p className="text-xl text-gray-600 mb-10">
              We believe in the power of open source. Most of our projects are available for everyone to use, modify, and contribute to.
            </p>
            <a
              href="https://github.com/untrustnova"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center px-8 py-3.5 bg-gray-900 text-white rounded-full font-semibold hover:bg-black transition-all duration-300"
            >
              <GithubIcon className="w-5 h-5 mr-2" />
              Explore Our GitHub
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}