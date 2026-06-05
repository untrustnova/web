"use client";

import { motion } from "framer-motion";
import {
  BoxIcon,
  CpuIcon,
  Globe2Icon,
  PaletteIcon,
  SmartphoneIcon,
  VideoIcon,
} from "lucide-react";
import Link from "next/link";

const services = [
  {
    icon: <Globe2Icon className="w-6 h-6" />,
    title: "Website Development",
    description:
      "Premium websites and full-stack web applications tailored to deliver optimal performance, modern layouts, and strong SEO metrics. We build using Laravel, Next.js, Golang, Wordpress, and other modern frameworks.",
    features: [
      "Next.js & React Frameworks",
      "Laravel & Golang Backend Integration",
      "Wordpress Custom CMS Setup",
      "Performance & SEO Optimization",
    ],
    color: "from-blue-600 to-blue-800",
    active: true,
  },
  {
    icon: <SmartphoneIcon className="w-6 h-6" />,
    title: "App Development",
    description:
      "Functional and native mobile apps designed to offer users responsive interfaces, native capabilities, and clean user experience.",
    features: [
      "Cross-platform React Native",
      "Android & iOS Deployments",
      "Interactive UI Mockups",
      "Offline-first Sync & Database Support",
    ],
    color: "from-blue-600 to-blue-800",
    active: false,
  },
  {
    icon: <CpuIcon className="w-6 h-6" />,
    title: "Networking & Infrastructure",
    description:
      "Comprehensive network design and cloud architecture setup. We ensure server reliability, server security, and data recovery systems.",
    features: [
      "Secure Cloud Deployments",
      "Infrastructure Automation (IaC)",
      "High Availability & Failovers",
      "Network Design & Security Audits",
    ],
    color: "from-blue-600 to-blue-800",
    active: false,
  },
  {
    icon: <PaletteIcon className="w-6 h-6" />,
    title: "Graphic Design & UI/UX",
    description:
      "Custom branding assets, design systems, and responsive wireframes that align with modern web standard aesthetics. Crafted using Figma, Adobe Photoshop, Adobe Illustrator, and CorelDraw.",
    features: [
      "Figma UI Prototyping & Design Systems",
      "Adobe Photoshop & Illustrator Assets",
      "CorelDraw Layouts & Print Assets",
      "Brand Identity & Visual Logos",
    ],
    color: "from-blue-600 to-blue-800",
    active: false,
  },
  {
    icon: <VideoIcon className="w-6 h-6" />,
    title: "Content Creation",
    description:
      "High-quality, engaging visual and textual content created to capture attention. We edit videos using Adobe Premiere and other professional editors.",
    features: [
      "Adobe Premiere Video Editing",
      "Social Media Content Strategies",
      "Technical Writing & Copywriting",
      "Motion Graphics & Promotional Material",
    ],
    color: "from-blue-600 to-blue-800",
    active: false,
  },
  {
    icon: <BoxIcon className="w-6 h-6" />,
    title: "3D Modeling & Animation",
    description:
      "Creative 3D assets, object modeling, and interactive animations tailored for modern web apps, gaming engines, and visual promotions, modeled and animated primarily in Blender.",
    features: [
      "Blender 3D Asset Modeling & Renders",
      "Realistic Materials & Shading",
      "Interactive Web 3D Assets (Three.js)",
      "High-Fidelity Animations & Video Loops",
    ],
    color: "from-blue-600 to-blue-800",
    active: false,
  },
];

export default function ServicesPage() {
  return (
    <div className="py-14 bg-white dark:bg-[#080b11] relative">
      <div className="absolute inset-0 image-dot opacity-[0.15] -z-10"></div>

      <div className="max-w-7xl mx-auto px-6">
        {/* Hero Section */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-4">
          <div className="inline-flex items-center px-3 py-1 rounded-full bg-primary-light dark:bg-primary/20 text-primary text-xs font-semibold uppercase tracking-wider">
            Capabilities
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-brand-black">
            Our <span className="text-primary">Services</span>
          </h1>
          <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300 font-sans leading-relaxed">
            We provide specialized digital craftsmanship to engineer performant,
            clean, and reliable systems for your company.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1, duration: 0.4 }}
              className="group relative bg-white dark:bg-brand-gray/40 rounded-xl border border-brand-border p-6 hover:border-primary/50 hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="inline-flex p-3 rounded-lg bg-primary/5 text-primary transition-all duration-300 group-hover:bg-primary group-hover:text-white">
                    {service.icon}
                  </div>
                  {service.active ? (
                    <span className="px-2.5 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-wider bg-emerald-500/10 text-emerald-500 border border-emerald-500/20">
                      Active Focus
                    </span>
                  ) : (
                    <span className="px-2.5 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-wider bg-gray-500/10 text-gray-400 border border-gray-500/20">
                      Future Expansion
                    </span>
                  )}
                </div>
                <h3 className="text-lg font-bold text-brand-black mb-2.5">
                  {service.title}
                </h3>
                <p className="text-xs text-gray-500 dark:text-gray-400 font-sans leading-relaxed mb-4">
                  {service.description}
                </p>
                <div className="space-y-2.5 mb-6">
                  {service.features.map((feature) => (
                    <div
                      key={feature}
                      className="flex items-center text-[11px] text-gray-600 dark:text-gray-300 font-sans"
                    >
                      <div className="w-1.5 h-1.5 rounded-full bg-primary mr-3 shrink-0"></div>
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
              <Link
                href="/contact"
                className="inline-flex items-center text-xs font-semibold text-primary hover:text-primary-hover group/link"
              >
                <span>
                  {service.active
                    ? `Get started with ${service.title}`
                    : `Discuss Future ${service.title}`}
                </span>
                <svg
                  aria-hidden="true"
                  className="w-3.5 h-3.5 ml-1.5 group-hover/link:translate-x-1 transition-transform"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M14 5l7 7m0 0l-7 7m7-7H3"
                  />
                </svg>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="mt-16 bg-[#0b0f19] dark:bg-[#111622] text-white rounded-2xl p-10 text-center relative overflow-hidden border border-gray-800/40 dark:border-brand-border/40">
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl pointer-events-none"></div>
          <div className="relative z-10 space-y-5 max-w-2xl mx-auto">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
              Ready to Start Your Project?
            </h2>
            <p className="text-xs sm:text-sm text-gray-400 font-sans leading-relaxed">
              Let&apos;s schedule a discussion on how we can build
              high-performance systems and assets tailored for your operations.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center pt-1">
              <Link
                href="/contact"
                className="px-7 py-3 bg-primary text-white rounded-full font-medium hover:bg-primary-hover transition-colors shadow-lg shadow-primary/20 text-sm"
              >
                Start a Project
              </Link>
              <Link
                href="/team"
                className="px-7 py-3 border border-gray-800 bg-white/5 hover:border-gray-700 text-white rounded-full font-medium transition-colors text-sm"
              >
                Meet Our Team
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
