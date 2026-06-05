"use client";

import { IconBrandGithub, IconBrandLinkedin } from "@tabler/icons-react";
import { motion } from "framer-motion";
import {
  ArrowRightIcon,
  BoxIcon,
  CalendarIcon,
  Check,
  ChevronRightIcon,
  ClockIcon,
  CpuIcon,
  Globe2Icon,
  MailIcon,
  PaletteIcon,
  SmartphoneIcon,
  StarIcon,
  UsersIcon,
  VideoIcon,
} from "lucide-react";
import Link from "next/link";
import { useState } from "react";

const IconKemendikbud = ({ size = 18 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <title>Kemendikbudristek Logo</title>
    <path
      d="M12 2L3 7v6c0 5.5 4.5 10 9 11 4.5-1 9-5.5 9-11V7l-9-5z"
      fill="#0052FF"
    />
    <path
      d="M12 6l1.5 3h3.5l-2.5 2 1 3.5-3.5-2-3.5 2 1-3.5-2.5-2h3.5L12 6z"
      fill="#FFD700"
    />
  </svg>
);

const IconSMK = ({ size = 18 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <title>SMK Negeri Logo</title>
    <rect width="24" height="24" rx="6" fill="#10B981" fillOpacity="0.1" />
    <circle cx="12" cy="12" r="7" stroke="#10B981" strokeWidth="2" />
    <path
      d="M12 8v8M8 12h8m-3-3l-6 6m0-6l6 6"
      stroke="#10B981"
      strokeWidth="1.5"
    />
    <circle cx="12" cy="12" r="3" fill="#10B981" />
  </svg>
);

const IconKampusMerdeka = ({ size = 18 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <title>Kampus Merdeka Logo</title>
    <rect width="24" height="24" rx="6" fill="#FFF" />
    <path
      d="M4 18l5-8 5 6 6-10"
      stroke="#0052FF"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <circle cx="20" cy="6" r="2.5" fill="#FF2D20" />
    <path
      d="M9 10l5-5 3 2.5"
      stroke="#EA7600"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const IconSaweria = ({ size = 18 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <title>Saweria Logo</title>
    <path
      d="M4 5h16v7c0 4.4-3.6 8-8 8s-8-3.6-8-8V5z"
      fill="#FF7B00"
      fillOpacity="0.15"
      stroke="#FF7B00"
      strokeWidth="2"
    />
    <circle
      cx="12"
      cy="11"
      r="3"
      fill="#FFD700"
      stroke="#FF7B00"
      strokeWidth="1.5"
    />
    <path d="M9 7h6" stroke="#FF7B00" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

const IconDicoding = ({ size = 18 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <title>Dicoding Logo</title>
    <rect width="24" height="24" rx="6" fill="#2E7D32" />
    <path
      d="M9 8l-4 4 4 4m6-8l4 4-4 4"
      stroke="#FFF"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M13 7l-2 10"
      stroke="#FFF"
      strokeWidth="1.8"
      strokeLinecap="round"
    />
  </svg>
);

const IconMikroTik = ({ size = 18 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <title>MikroTik Academy Logo</title>
    <path d="M12 2L3 6.5v11L12 22l9-4.5v-11L12 2z" fill="#2B2D42" />
    <path d="M7 10h10v2H7z" fill="#E57000" />
    <path d="M7 7h10v1.5H7z" fill="#FFF" />
    <path d="M7 14h10v1.5H7z" fill="#FFF" />
  </svg>
);

const IconGitHubEducation = ({ size = 18 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <title>GitHub Education Logo</title>
    <rect width="24" height="24" rx="6" fill="#24292E" />
    <path d="M12 6l7 3.5-7 3.5-7-3.5 7-3.5z" fill="#10B981" />
    <path
      d="M8 11.5V15c0 1.1.9 2 2 2h4c1.1 0 2-.9 2-2v-3.5"
      stroke="#10B981"
      strokeWidth="1.5"
    />
    <circle cx="12" cy="13" r="1.5" fill="#FFF" />
  </svg>
);

const IconKominfo = ({ size = 18 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <title>Dinas Kominfo Logo</title>
    <circle
      cx="12"
      cy="12"
      r="9"
      fill="#0052FF"
      fillOpacity="0.1"
      stroke="#0052FF"
      strokeWidth="2"
    />
    <path
      d="M12 3a13 13 0 013 9 13 13 0 01-3 9m0-18a13 13 0 00-3 9 13 13 0 003 9M3 12h18"
      stroke="#0052FF"
      strokeWidth="1.5"
    />
    <path d="M12 6c2 0 4 2 4 6s-2 6-4 6" stroke="#FFD700" strokeWidth="1.5" />
  </svg>
);

const partners = [
  { name: "Kemendikbudristek", logo: <IconKemendikbud size={18} /> },
  { name: "SMK Negeri", logo: <IconSMK size={18} /> },
  { name: "Kampus Merdeka", logo: <IconKampusMerdeka size={18} /> },
  { name: "Saweria", logo: <IconSaweria size={18} /> },
  { name: "Dicoding", logo: <IconDicoding size={18} /> },
  { name: "MikroTik Academy", logo: <IconMikroTik size={18} /> },
  { name: "GitHub Education", logo: <IconGitHubEducation size={18} /> },
  { name: "Dinas Kominfo", logo: <IconKominfo size={18} /> },
];

const services = [
  {
    icon: <Globe2Icon className="w-6 h-6" />,
    title: "Website Development",
    desc: "Custom Next.js & React architectures optimized for ultimate speed, visual sleekness, and search visibility.",
    active: true,
  },
  {
    icon: <SmartphoneIcon className="w-6 h-6" />,
    title: "App Development",
    desc: "Cross-platform mobile applications delivering native performance, responsive layouts, and user-centric flows.",
    active: false,
  },
  {
    icon: <CpuIcon className="w-6 h-6" />,
    title: "Networking & IT",
    desc: "Secure network infrastructure design, system administration, server maintenance, and robust cloud configurations.",
    active: false,
  },
  {
    icon: <PaletteIcon className="w-6 h-6" />,
    title: "Graphic Design",
    desc: "Visual branding, UI/UX wireframes, digital assets, and high-fidelity mockups that tell your brand's unique story.",
    active: false,
  },
  {
    icon: <VideoIcon className="w-6 h-6" />,
    title: "Content Creation",
    desc: "Creative video productions, technical writings, copywriting, and social media assets to engage your audience.",
    active: false,
  },
  {
    icon: <BoxIcon className="w-6 h-6" />,
    title: "3D Animation",
    desc: "Creative 3D assets, product models, and visual animations to bring complex objects and ideas to life.",
    active: false,
  },
];

const homepageSamplePlans = [
  {
    serviceName: "Website Development",
    name: "Biasa",
    usdPrice: 49,
    period: "per landing page",
    desc: "Perfect for single-page portfolios, simple event landing pages, or Wordpress sites.",
    features: [
      "Next.js or Wordpress Setup",
      "Responsive Mobile/Desktop Layout",
      "Tailwind CSS v4 / Custom Styling",
      "Basic SEO Meta Optimization",
      "1 Week Deployment Support",
    ],
    cta: "Order Landing Page",
    popular: false,
  },
  {
    serviceName: "Website Development",
    name: "Best Seller",
    usdPrice: 149,
    period: "per website",
    desc: "Ideal for growing businesses, custom CMS, or robust multi-page Laravel/Next.js portals.",
    features: [
      "Multi-page Next.js or Laravel App",
      "Wordpress Custom Theme/Backend Integration",
      "Custom Design System Integration",
      "Advanced SEO & Performance Audit",
      "1 Month Continuous Support",
    ],
    cta: "Build My Business Site",
    popular: true,
  },
  {
    serviceName: "Website Development",
    name: "Enterprise",
    usdPrice: null,
    isCustom: true,
    period: "per application",
    desc: "For complex full-stack systems requiring custom dashboards, Golang/Laravel APIs, and databases.",
    features: [
      "Golang / Next.js / Laravel Full-stack App",
      "Secure Database & Admin Dashboard",
      "Custom REST/GraphQL API Integration",
      "Payment Gateway & Auth Configuration",
      "3 Months Maintenance Warranty",
    ],
    cta: "Request Enterprise Quote",
    popular: false,
  },
];

const team = [
  {
    name: "Aris Noer Cahya",
    role: "Head of Project Management & PM",
    bio: "Coordinates project timelines, designs clean frontend architectures, and coordinates workflows to deliver on time.",
    github: "https://github.com/Witthayanuraks",
    image: "https://github.com/witthayanuraks.png",
  },
  {
    name: "Diandra Anursa",
    role: "Backend & Systems Developer",
    bio: "Architects high-performance microservices, designs optimized database schemas, and orchestrates DevOps pipelines.",
    github: "https://github.com/AndraZero121",
    image: "https://github.com/andrazero121.png",
  },
  {
    name: "Ernesto Yoofi",
    role: "Fullstack Developer & Network Architect",
    bio: "Integrates frontend and backend systems, handles networking solutions, and configures secure system operations.",
    github: "https://github.com/ernestoyoofi",
    image: "https://github.com/ernestoyoofi.png",
  },
];

const latestProjects = [
  {
    id: 1,
    title: "Novarsity Web Framework",
    desc: "A high-performance boilerplate and component setup optimized for React 19, Next.js 16, and Tailwind CSS v4.",
    category: "Web Apps",
    tags: ["Next.js", "React 19", "Tailwind CSS v4"],
    stars: 148,
    contributors: 3,
    image:
      "https://images.unsplash.com/photo-1551650975-87deedd944c3?w=800&h=400&fit=crop",
    github: "https://github.com/untrustnova",
  },
  {
    id: 2,
    title: "Enterprise Core Network Architectures",
    desc: "Automated network setups using Terraform and Cloud Core networks designed for high availability and failover.",
    category: "Networking",
    tags: ["Terraform", "AWS", "IT Security"],
    stars: 34,
    contributors: 2,
    image:
      "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&h=400&fit=crop",
    github: "https://github.com/untrustnova",
  },
  {
    id: 3,
    title: "Sleek UI Design Token System",
    desc: "A design system built to bridge the gap between Figma design tokens and Next.js tailwind configurations.",
    category: "UI/UX Design",
    tags: ["Figma", "UI/UX", "Design Tokens"],
    stars: 87,
    contributors: 2,
    image:
      "https://images.unsplash.com/photo-1561070791-26c113006238?w=800&h=400&fit=crop",
    github: "https://github.com/untrustnova",
  },
];

const latestBlogs = [
  {
    slug: "getting-started-with-nextjs-14",
    title: "Getting Started with Next.js: Core Optimization Patterns",
    excerpt:
      "Learn how to structure codebases and manage server-side components using modern web framework parameters.",
    author: "Aris Noer Cahya",
    date: "2026-05-15",
    readTime: "8 min",
    category: "Web Development",
    image:
      "https://images.unsplash.com/photo-1551650975-87deedd944c3?w=800&h=500&fit=crop",
  },
  {
    slug: "golang-microservices-architecture",
    title: "Building Reliable Microservices and Server Routing",
    excerpt:
      "A technical walkthrough on designing backend architectures with Go and secure server configurations.",
    author: "Diandra Anursa",
    date: "2026-05-10",
    readTime: "10 min",
    category: "Backend",
    image:
      "https://images.unsplash.com/photo-1627398242454-45a1465c2479?w=800&h=500&fit=crop",
  },
  {
    slug: "modern-web-security-practices",
    title: "Essential Security Protocols for Client-Server Integrity",
    excerpt:
      "Critical security layers and encryption audits to safeguard user data and database transactions.",
    author: "Ernesto Yoofi",
    date: "2026-04-20",
    readTime: "7 min",
    category: "Security",
    image:
      "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=800&h=500&fit=crop",
  },
];

const TechVisual = () => {
  return (
    <div className="relative w-full aspect-square max-w-[340px] lg:max-w-[380px] mx-auto flex items-center justify-center">
      {/* Decorative Blur Backgrounds */}
      <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-purple-500/10 rounded-full blur-3xl animate-pulse"></div>

      {/* Rotating Ring 1 */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        className="absolute w-4/5 h-4/5 border-2 border-dashed border-primary/20 rounded-full"
      />

      {/* Rotating Ring 2 */}
      <motion.div
        animate={{ rotate: -360 }}
        transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
        className="absolute w-3/5 h-3/5 border border-dashed border-brand-border/30 rounded-full"
      />

      {/* Main Glass Dashboard Card */}
      <motion.div
        initial={{ y: 6 }}
        animate={{ y: -6 }}
        transition={{
          duration: 4,
          repeat: Infinity,
          repeatType: "reverse",
          ease: "easeInOut",
        }}
        className="relative z-10 w-[260px] h-[310px] bg-white/70 dark:bg-brand-gray/80 backdrop-blur-md rounded-2xl border border-brand-border/60 shadow-2xl p-5 flex flex-col justify-between"
      >
        <div className="space-y-3">
          <div className="flex items-center justify-between pb-2 border-b border-brand-border/50">
            <div className="flex items-center space-x-1.5">
              <span className="w-2 h-2 rounded-full bg-red-400"></span>
              <span className="w-2 h-2 rounded-full bg-yellow-400"></span>
              <span className="w-2 h-2 rounded-full bg-green-400"></span>
            </div>
            <span className="text-[8px] uppercase tracking-wider font-bold text-primary bg-primary-light dark:bg-primary/20 px-2 py-0.5 rounded">
              System Active
            </span>
          </div>

          <div className="space-y-2 font-mono text-[10px] text-gray-600 dark:text-gray-300">
            <div className="text-primary font-semibold">
              const novarsity = {"{"}
            </div>
            <div className="pl-4">role: &quot;Digital Studio&quot;,</div>
            <div className="pl-4">engine: &quot;Next.js &amp; Go&quot;,</div>
            <div className="pl-4">design: &quot;Sleek &amp; Clean&quot;,</div>
            <div className="text-primary font-semibold">{"}"};</div>
          </div>
        </div>

        {/* System Nodes Visual representation */}
        <div className="relative h-20 bg-brand-gray/60 dark:bg-black/30 rounded-xl border border-brand-border/40 overflow-hidden p-2 flex items-center justify-around">
          <div className="absolute inset-0 image-dot opacity-[0.2]"></div>

          <div className="relative flex flex-col items-center">
            <div className="w-6.5 h-6.5 rounded-lg bg-primary/10 text-primary flex items-center justify-center font-bold text-[9px]">
              API
            </div>
            <span className="text-[7.5px] text-gray-400 mt-1 font-sans">
              Active
            </span>
          </div>

          <div className="w-5 border-t border-dashed border-primary/40 animate-pulse"></div>

          <div className="relative flex flex-col items-center">
            <motion.div
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="w-7 h-7 rounded-full bg-primary text-white flex items-center justify-center shadow-lg shadow-primary/20"
            >
              <CpuIcon className="w-3.5 h-3.5" />
            </motion.div>
            <span className="text-[7.5px] font-bold text-brand-black mt-1 font-sans">
              Core
            </span>
          </div>

          <div className="w-5 border-t border-dashed border-primary/40 animate-pulse"></div>

          <div className="relative flex flex-col items-center">
            <div className="w-6.5 h-6.5 rounded-lg bg-brand-black/5 dark:bg-white/5 text-brand-black flex items-center justify-center font-bold text-[9px]">
              DB
            </div>
            <span className="text-[7.5px] text-gray-400 mt-1 font-sans">
              Sync
            </span>
          </div>
        </div>

        <div className="flex items-center justify-between text-[8px] text-gray-400 pt-2 border-t border-brand-border/50">
          <span>Packets: 4.1K/s</span>
          <span className="text-emerald-500 font-semibold">Latency: 12ms</span>
        </div>
      </motion.div>

      {/* Floating Decorative Elements */}
      <motion.div
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-16 -left-2 z-20 bg-white dark:bg-brand-gray border border-brand-border/60 shadow-lg rounded-lg px-2.5 py-1.5 flex items-center space-x-1.5 text-[9px] font-medium text-brand-black"
      >
        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping"></span>
        <span>80+ Delivered</span>
      </motion.div>

      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-16 -right-2 z-20 bg-white dark:bg-brand-gray border border-brand-border/60 shadow-lg rounded-lg px-2.5 py-1.5 flex items-center space-x-1.5 text-[9px] font-medium text-brand-black"
      >
        <StarIcon size={10} className="text-amber-500 fill-amber-500" />
        <span>98% Client Rate</span>
      </motion.div>
    </div>
  );
};

export default function Homepage() {
  const [currency, setCurrency] = useState("USD"); // "USD" or "IDR"

  const formatPrice = (usdPrice) => {
    if (currency === "USD") {
      return `$${usdPrice}`;
    }
    return `Rp. ${(usdPrice * 18000).toLocaleString("id-ID")}`;
  };

  return (
    <div className="w-full relative">
      {/* Background Graphic Grid */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute inset-0 bg-white dark:bg-[#080b11]"></div>
        <div className="absolute inset-0 image-dot opacity-[0.25]"></div>
        <div className="absolute -top-40 right-10 w-96 h-96 bg-primary/5 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 -left-40 w-96 h-96 bg-primary/5 rounded-full blur-3xl"></div>
      </div>

      {/* Hero Section (Golden Ratio: ~62% Left, ~38% Right) */}
      <section className="relative w-full max-w-7xl mx-auto min-h-[65vh] lg:min-h-[70vh] flex items-center px-6 py-10 sm:py-14">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-10 w-full">
          {/* Left Column (Golden Ratio: 61.8% width) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:w-[61.8%] space-y-5 text-left"
          >
            <div className="inline-flex flex-wrap items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary-light dark:bg-primary/20 text-primary text-[10px] sm:text-[11px] font-semibold tracking-wide font-sans">
              <span className="uppercase tracking-wider font-bold">
                The Vibe:
              </span>
              <span className="text-gray-600 dark:text-gray-300 normal-case italic font-normal">
                &quot;Where unlikely ideas earn trust—then sometimes explode
                into masterpieces.&quot;
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-brand-black leading-[1.12]">
              Where Design × <br />
              Engineering × <br />
              <span className="text-primary">Curiosity Meet</span>
            </h1>

            <div className="space-y-4 max-w-xl">
              <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300 leading-relaxed font-sans">
                <span className="font-semibold text-brand-black">
                  Novarsity
                </span>{" "}
                is an independent collective turning &quot;what ifs&quot; into
                reliable, human-centered digital products. We don&apos;t chase
                trends; we chase learning.
              </p>

              <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 font-sans border-l-2 border-primary/40 pl-3 italic">
                Our philosophy is simple: Ship small, break things, fix them,
                and learn.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <Link
                href="/contact"
                className="group px-7 py-3 bg-brand-black text-white dark:bg-white dark:text-black rounded-full font-medium hover:bg-primary hover:text-white dark:hover:bg-primary dark:hover:text-white transition-all duration-300 flex items-center justify-center space-x-2 shadow-lg hover:shadow-primary/10 text-sm"
              >
                <span>Discuss Your Project</span>
                <ArrowRightIcon
                  size={14}
                  className="group-hover:translate-x-1 transition-transform"
                />
              </Link>
              <Link
                href="/projects"
                className="px-7 py-3 border border-brand-border bg-white dark:bg-brand-gray text-gray-700 dark:text-gray-300 rounded-full font-medium hover:border-primary hover:text-primary transition-all duration-300 flex items-center justify-center text-sm"
              >
                <span>View Portfolio</span>
              </Link>
            </div>
          </motion.div>

          {/* Right Column (Golden Ratio: 38.2% width) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="lg:w-[38.2%] w-full"
          >
            <TechVisual />
          </motion.div>
        </div>
      </section>

      {/* Infinite Partner Marquee */}
      <section className="w-full bg-brand-gray/40 border-y border-brand-border/40 py-8 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-8 w-full">
          {/* Left Column (Text) */}
          <div className="w-full md:w-[35%] shrink-0 text-center md:text-left space-y-1.5">
            <span className="text-primary text-[10px] font-bold uppercase tracking-wider font-sans">
              Collaborations
            </span>
            <h3 className="text-xl sm:text-2xl font-bold text-brand-black tracking-tight">
              Our Partners &amp; Sponsored
            </h3>
            <p className="text-xs text-gray-500 dark:text-gray-400 font-sans max-w-sm leading-relaxed">
              We work alongside modern tech platforms, design systems, and
              academic sponsors to deliver quality assets.
            </p>
          </div>

          {/* Right Column (Marquee Container) */}
          <div className="w-full md:w-[65%] overflow-hidden relative py-2">
            {/* Fade overlays on edges */}
            <div className="absolute inset-y-0 left-0 w-12 bg-gradient-to-r from-white dark:from-[#080b11] to-transparent z-10 pointer-events-none" />
            <div className="absolute inset-y-0 right-0 w-12 bg-gradient-to-l from-white dark:from-[#080b11] to-transparent z-10 pointer-events-none" />

            <div className="animate-marquee flex gap-10 whitespace-nowrap items-center">
              {Array(3)
                .fill(partners)
                .flat()
                .map((partner, idx) => (
                  <div
                    key={`partner-${partner.name}-${idx}`}
                    className="inline-flex items-center space-x-2.5 px-4.5 py-2.5 rounded-xl bg-white dark:bg-[#111622] border border-brand-border dark:border-brand-border/40 shadow-sm text-gray-600 dark:text-gray-300 transition-colors duration-200"
                  >
                    {partner.logo}
                    <span className="text-xs font-semibold font-sans">
                      {partner.name}
                    </span>
                  </div>
                ))}
            </div>
          </div>
        </div>
      </section>

      {/* About Us Section with Path Tree Timeline */}
      <section className="w-full max-w-7xl mx-auto px-6 py-16 sm:py-20 border-b border-brand-border/40">
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-16 items-start w-full">
          {/* Left Column (Introduce the team) */}
          <div className="lg:w-[38.2%] space-y-4">
            <div className="text-primary text-xs font-semibold tracking-wider uppercase font-sans">
              About Us
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-brand-black tracking-tight leading-[1.2]">
              A Small Team with <br />
              <span className="text-primary">Diverse Digital Talents</span>
            </h2>
            <p className="text-sm text-gray-600 dark:text-gray-300 font-sans leading-relaxed">
              We are a tight-knit collective of developers, designers, and
              systems engineers. Working from a foundation of intense curiosity
              and precise engineering, we build products that solve real-world
              problems.
            </p>
            <p className="text-xs text-gray-500 dark:text-gray-400 font-sans leading-relaxed">
              Our journey is defined by constant learning, technical
              experimentation, and shifting unlikely ideas into highly trusted
              digital solutions.
            </p>
          </div>

          {/* Right Column (Path Tree Timeline) */}
          <div className="lg:w-[61.8%] w-full relative pl-6 sm:pl-8 border-l border-brand-border dark:border-brand-border/40 ml-2 sm:ml-4 py-2 space-y-10">
            {/* Timeline Item 1 */}
            <div className="relative group">
              {/* Timeline Connector Dot */}
              <div className="absolute -left-[31px] sm:-left-[39px] top-1.5 w-4.5 h-4.5 rounded-full border-4 border-white dark:border-[#080b11] bg-primary group-hover:scale-110 transition-transform duration-200 shadow-sm" />

              <div className="space-y-1.5">
                <span className="inline-block px-2.5 py-0.5 rounded bg-primary-light dark:bg-primary/20 text-primary text-[10px] font-bold font-sans">
                  10 Mei 2025
                </span>
                <h3 className="text-base font-bold text-brand-black tracking-tight">
                  Untrustnova dibentuk sebagai komunitas kecil
                </h3>
                <p className="text-xs text-gray-500 dark:text-gray-400 font-sans max-w-xl leading-relaxed">
                  Perjalanan kami dimulai dari ketertarikan bersama untuk
                  mengeksplorasi teknologi baru dan membangun proyek sampingan
                  independen yang fokus pada kualitas kode serta kegunaan nyata.
                </p>
              </div>
            </div>

            {/* Timeline Item 2 */}
            <div className="relative group">
              {/* Timeline Connector Dot */}
              <div className="absolute -left-[31px] sm:-left-[39px] top-1.5 w-4.5 h-4.5 rounded-full border-4 border-white dark:border-[#080b11] bg-primary group-hover:scale-110 transition-transform duration-200 shadow-sm" />

              <div className="space-y-1.5">
                <span className="inline-block px-2.5 py-0.5 rounded bg-primary-light dark:bg-primary/20 text-primary text-[10px] font-bold font-sans">
                  10 November 2025
                </span>
                <h3 className="text-base font-bold text-brand-black tracking-tight">
                  Mulai Beroperasi Secara Profesional
                </h3>
                <p className="text-xs text-gray-500 dark:text-gray-400 font-sans max-w-xl leading-relaxed">
                  Kami mulai mengambil tantangan nyata, menangani proyek klien
                  pertama kami, dan mengonsolidasikan alur kerja pengembangan
                  perangkat lunak terdistribusi kami.
                </p>
              </div>
            </div>

            {/* Timeline Item 3 */}
            <div className="relative group">
              {/* Timeline Connector Dot */}
              <div className="absolute -left-[31px] sm:-left-[39px] top-1.5 w-4.5 h-4.5 rounded-full border-4 border-white dark:border-[#080b11] bg-primary group-hover:scale-110 transition-transform duration-200 shadow-sm" />

              <div className="space-y-1.5">
                <span className="inline-block px-2.5 py-0.5 rounded bg-primary-light dark:bg-primary/20 text-primary text-[10px] font-bold font-sans">
                  5 Maret 2026
                </span>
                <h3 className="text-base font-bold text-brand-black tracking-tight">
                  Rebranding menjadi Novarsity &amp; Membagi Struktur
                </h3>
                <p className="text-xs text-gray-500 dark:text-gray-400 font-sans max-w-xl leading-relaxed">
                  Kami melakukan rebranding nama bisnis kami menjadi{" "}
                  <span className="font-semibold text-brand-black">
                    Novarsity
                  </span>{" "}
                  untuk fokus pada layanan teknologi komersial (Web
                  Development). Sementara itu, nama{" "}
                  <span className="font-semibold text-brand-black">
                    Untrustnova
                  </span>{" "}
                  tetap dipertahankan dan berjalan aktif sebagai wadah komunitas
                  terbuka kami.
                </p>
              </div>
            </div>

            {/* Timeline Item 4 */}
            <div className="relative group">
              {/* Timeline Connector Dot */}
              <div className="absolute -left-[31px] sm:-left-[39px] top-1.5 w-4.5 h-4.5 rounded-full border-4 border-white dark:border-[#080b11] bg-primary group-hover:scale-110 transition-transform duration-200 shadow-sm" />

              <div className="space-y-1.5">
                <span className="inline-block px-2.5 py-0.5 rounded bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-[10px] font-bold font-sans">
                  Sampai Sekarang
                </span>
                <h3 className="text-base font-bold text-brand-black tracking-tight flex items-center gap-1.5">
                  Terus Berlanjut &amp; Berkembang
                  <span className="flex h-2 w-2 relative">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                  </span>
                </h3>
                <p className="text-xs text-gray-500 dark:text-gray-400 font-sans max-w-xl leading-relaxed">
                  Kami terus berkolaborasi, memperluas wawasan keahlian kami di
                  bidang rekayasa sistem, dan siap menciptakan solusi digital
                  premium bagi klien-klien kami.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* What We Do Section (Golden Ratio Sidebar layout: ~38.2% Left, ~61.8% Right) */}
      <section
        id="services"
        className="w-full max-w-7xl mx-auto px-6 py-16 sm:py-20"
      >
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-16 items-start w-full">
          {/* Left Column (Golden Ratio: 38.2% width) */}
          <div className="lg:w-[38.2%] space-y-4 lg:sticky lg:top-24">
            <div className="text-primary text-xs font-semibold tracking-wider uppercase font-sans">
              Core Competencies
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-brand-black tracking-tight leading-[1.2]">
              Solutions Engineered <br className="hidden sm:inline" />
              for the Modern Web
            </h2>
            <p className="text-gray-600 dark:text-gray-300 font-sans text-sm leading-relaxed">
              We design and engineer bespoke systems from high-performance
              Next.js architectures to secure network infrastructures, robust
              database routing, and creative 3D assets.
            </p>
            <div className="pt-1">
              <Link
                href="/services"
                className="inline-flex items-center px-4.5 py-2 bg-primary-light dark:bg-primary/20 text-primary hover:bg-primary hover:text-white rounded-full text-xs font-semibold transition-all duration-200"
              >
                <span>Explore all services</span>
                <ChevronRightIcon size={12} className="ml-1" />
              </Link>
            </div>
          </div>

          {/* Right Column (Golden Ratio: 61.8% width) */}
          <div className="lg:w-[61.8%] grid grid-cols-1 sm:grid-cols-2 gap-5 w-full">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05, duration: 0.4 }}
                className="group relative p-5 bg-white dark:bg-brand-gray/40 rounded-xl border border-brand-border hover:border-primary/50 transition-all duration-300 flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="w-10 h-10 rounded-lg bg-primary/5 text-primary flex items-center justify-center transition-all duration-300 group-hover:bg-primary group-hover:text-white group-hover:scale-105">
                      {service.icon}
                    </div>
                    {service.active ? (
                      <span className="px-2 py-0.5 rounded text-[8px] font-bold uppercase tracking-wider bg-emerald-500/10 text-emerald-500 border border-emerald-500/20">
                        Active Focus
                      </span>
                    ) : (
                      <span className="px-2 py-0.5 rounded text-[8px] font-bold uppercase tracking-wider bg-gray-500/10 text-gray-400 border border-gray-500/20">
                        Future Expansion
                      </span>
                    )}
                  </div>
                  <h3 className="text-base font-bold text-brand-black">
                    {service.title}
                  </h3>
                  <p className="text-xs text-gray-500 dark:text-gray-400 font-sans leading-relaxed">
                    {service.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section
        id="team"
        className="w-full max-w-7xl mx-auto px-6 py-16 sm:py-20"
      >
        <div className="max-w-3xl mx-auto text-center mb-10 space-y-2">
          <div className="text-primary text-xs font-semibold tracking-wider uppercase font-sans">
            Our Engineers &amp; Designers
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-brand-black">
            Meet Our Team
          </h2>
          <p className="text-gray-600 dark:text-gray-300 text-sm font-sans">
            The developers, designers, and system administrators bringing
            high-performance digital projects to life.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {team.map((member, index) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08, duration: 0.4 }}
              className="group relative p-5 bg-white dark:bg-brand-gray/40 rounded-xl border border-brand-border hover:border-primary/50 transition-all duration-300 flex flex-col justify-between"
            >
              <div className="space-y-4">
                <div className="w-14 h-14 rounded-full overflow-hidden border border-brand-border shadow-sm">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    loading="lazy"
                  />
                </div>
                <div className="space-y-1">
                  <h3 className="text-base font-bold text-brand-black group-hover:text-primary transition-colors">
                    {member.name}
                  </h3>
                  <div className="text-[10px] font-bold text-primary uppercase font-sans">
                    {member.role}
                  </div>
                  <p className="text-xs text-gray-500 dark:text-gray-400 font-sans leading-relaxed pt-1.5">
                    {member.bio}
                  </p>
                </div>
              </div>
              <div className="pt-4 flex items-center space-x-2.5">
                <a
                  href={member.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-7 h-7 rounded-full bg-brand-gray dark:bg-brand-gray/60 border border-brand-border/60 flex items-center justify-center text-gray-500 dark:text-gray-400 hover:text-white hover:bg-brand-black transition-colors duration-155"
                  aria-label="GitHub Profile"
                >
                  <IconBrandGithub size={14} />
                </a>
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-7 h-7 rounded-full bg-brand-gray dark:bg-brand-gray/60 border border-brand-border/60 flex items-center justify-center text-gray-500 dark:text-gray-400 hover:text-white hover:bg-brand-black transition-colors duration-155"
                  aria-label="LinkedIn Profile"
                >
                  <IconBrandLinkedin size={14} />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Pricing Section */}
      <section
        id="pricing"
        className="w-full max-w-7xl mx-auto px-6 py-16 sm:py-20 border-t border-brand-border/40"
      >
        <div className="max-w-3xl mx-auto text-center mb-10 space-y-2">
          <div className="text-primary text-xs font-semibold tracking-wider uppercase font-sans">
            Transparent Pricing
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-brand-black">
            Our Studio Packages
          </h2>
          <p className="text-gray-600 dark:text-gray-300 text-sm font-sans">
            Affordable, transparent pricing tailored to our core digital
            services. Toggle between USD and IDR currencies.
          </p>

          {/* Interactive Currency Toggle */}
          <div className="flex justify-center items-center space-x-3 pt-6">
            <span
              className={`text-xs font-semibold transition-colors duration-200 ${
                currency === "USD"
                  ? "text-primary"
                  : "text-gray-400 dark:text-gray-500"
              }`}
            >
              USD ($)
            </span>
            <button
              type="button"
              onClick={() => setCurrency(currency === "USD" ? "IDR" : "USD")}
              className="w-12 h-6.5 rounded-full bg-brand-gray dark:bg-brand-gray/80 border border-brand-border/60 relative p-0.5 transition-colors duration-200 focus:outline-none"
              aria-label="Toggle currency"
            >
              <div
                className={`w-5 h-5 rounded-full bg-primary shadow-sm transform transition-transform duration-200 ${
                  currency === "IDR" ? "translate-x-5.5" : "translate-x-0"
                }`}
              />
            </button>
            <span
              className={`text-xs font-semibold transition-colors duration-200 ${
                currency === "IDR"
                  ? "text-primary"
                  : "text-gray-400 dark:text-gray-500"
              }`}
            >
              IDR (Rp.)
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch pt-6">
          {homepageSamplePlans.map((plan, index) => (
            <motion.div
              key={`${plan.serviceName}-${plan.name}`}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05, duration: 0.4 }}
              className={`group relative p-6 sm:p-8 bg-white dark:bg-brand-gray/40 rounded-2xl border flex flex-col justify-between transition-all duration-300 hover:shadow-xl ${
                plan.popular
                  ? "border-primary shadow-lg shadow-primary/5 scale-105 z-10"
                  : "border-brand-border hover:border-primary/50"
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-primary text-white text-[10px] font-bold tracking-wider uppercase px-3.5 py-1 rounded-full shadow-md">
                  Best Seller
                </div>
              )}

              <div className="space-y-6">
                <div className="space-y-2">
                  {plan.serviceName && (
                    <div className="text-[10px] font-bold text-primary uppercase tracking-wider">
                      {plan.serviceName}
                    </div>
                  )}
                  <h3 className="text-lg font-bold text-brand-black">
                    {plan.name}
                  </h3>
                  <p className="text-xs text-gray-500 dark:text-gray-400 font-sans leading-relaxed">
                    {plan.desc}
                  </p>
                </div>

                <div className="flex items-baseline space-x-1">
                  {plan.isCustom || plan.name === "Enterprise" ? (
                    <span className="text-3xl sm:text-4xl font-extrabold text-brand-black transition-all duration-300">
                      Custom
                    </span>
                  ) : (
                    <>
                      <span className="text-3xl sm:text-4xl font-extrabold text-brand-black transition-all duration-300">
                        {formatPrice(plan.usdPrice)}
                      </span>
                      <span className="text-xs text-gray-400 dark:text-gray-500 font-sans">
                        / {plan.period}
                      </span>
                    </>
                  )}
                </div>

                <ul className="space-y-3 pt-2">
                  {plan.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start space-x-2.5 text-xs text-gray-600 dark:text-gray-300 font-sans"
                    >
                      <div className="w-4 h-4 rounded-full bg-primary/10 text-primary flex items-center justify-center shrink-0 mt-0.5">
                        <Check size={10} className="stroke-[3]" />
                      </div>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-8">
                <Link
                  href="/contact"
                  className={`w-full py-3 rounded-xl text-center text-xs font-semibold font-heading block transition-all duration-200 ${
                    plan.popular
                      ? "bg-primary hover:bg-primary-hover text-white shadow-md shadow-primary/20"
                      : "bg-brand-gray dark:bg-brand-gray/60 hover:bg-primary hover:text-white text-brand-black dark:text-white border border-brand-border/60 hover:border-primary"
                  }`}
                >
                  {plan.cta}
                </Link>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Link
            href="/pricing"
            className="inline-flex items-center px-6 py-3 bg-primary text-white hover:bg-primary-hover rounded-full text-xs font-semibold shadow-md shadow-primary/20 transition-all duration-200"
          >
            <span>View Full Pricing Packages</span>
            <ChevronRightIcon size={12} className="ml-1.5" />
          </Link>
        </div>
      </section>

      {/* Latest Projects Section */}
      <section className="w-full bg-brand-gray/30 border-y border-brand-border/40 py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-10 gap-4">
            <div className="space-y-2">
              <div className="text-primary text-xs font-semibold tracking-wider uppercase font-sans">
                Portfolio Highlights
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold text-brand-black">
                Latest Projects
              </h2>
              <p className="text-gray-600 dark:text-gray-300 font-sans max-w-xl text-xs">
                Explore our latest digital builds, custom platforms, and
                open-source contributions.
              </p>
            </div>
            <Link
              href="/projects"
              className="inline-flex items-center px-4.5 py-2 bg-white dark:bg-brand-gray border border-brand-border hover:border-primary hover:text-primary rounded-full text-xs font-semibold transition-all duration-200"
            >
              <span>View all projects</span>
              <ChevronRightIcon size={12} className="ml-1" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {latestProjects.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05, duration: 0.4 }}
                className="group bg-white dark:bg-brand-gray/40 rounded-xl border border-brand-border overflow-hidden flex flex-col justify-between hover:border-primary/50 transition-all duration-300"
              >
                <div>
                  <div className="relative h-40 overflow-hidden bg-brand-gray">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      loading="lazy"
                    />
                    <div className="absolute top-3 right-3">
                      <span className="px-2 py-0.5 rounded-full text-[8px] font-bold uppercase tracking-wider bg-white dark:bg-[#1e283b] border border-brand-border text-primary shadow-sm">
                        {project.category}
                      </span>
                    </div>
                  </div>
                  <div className="p-5">
                    <h3 className="text-sm font-bold text-brand-black group-hover:text-primary transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-[11px] text-gray-500 dark:text-gray-400 font-sans mt-2 leading-relaxed">
                      {project.desc}
                    </p>
                  </div>
                </div>
                <div className="px-5 pb-5 pt-3 border-t border-brand-border flex items-center justify-between">
                  <div className="flex items-center space-x-2.5">
                    <span className="flex items-center text-[10px] text-gray-500 dark:text-gray-400 font-sans">
                      <StarIcon className="w-2.5 h-2.5 mr-1 text-amber-500 fill-amber-500" />
                      {project.stars}
                    </span>
                    <span className="flex items-center text-[10px] text-gray-500 dark:text-gray-400 font-sans">
                      <UsersIcon className="w-2.5 h-2.5 mr-1 text-gray-400" />
                      {project.contributors}
                    </span>
                  </div>
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-1.5 text-gray-400 hover:text-brand-black dark:hover:text-white hover:bg-brand-gray rounded-lg transition-colors"
                  >
                    <IconBrandGithub size={14} />
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Latest Blog Section */}
      <section className="w-full max-w-7xl mx-auto px-6 py-16 sm:py-20">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-10 gap-4">
          <div className="space-y-2">
            <div className="text-primary text-xs font-semibold tracking-wider uppercase font-sans">
              Insights &amp; Updates
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-brand-black">
              Latest Blog Posts
            </h2>
            <p className="text-gray-600 dark:text-gray-300 font-sans max-w-xl text-xs">
              Read technical engineering patterns, backend guides, and frontend
              styling practices.
            </p>
          </div>
          <Link
            href="/blog"
            className="inline-flex items-center px-4.5 py-2 bg-brand-gray text-gray-600 dark:text-gray-300 hover:bg-primary hover:text-white rounded-full text-xs font-semibold transition-all duration-200"
          >
            <span>View all posts</span>
            <ChevronRightIcon size={12} className="ml-1" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {latestBlogs.map((post, index) => (
            <motion.div
              key={post.slug}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05, duration: 0.4 }}
              className="group bg-white dark:bg-brand-gray/40 rounded-xl border border-brand-border overflow-hidden flex flex-col justify-between hover:border-primary/50 transition-all duration-300"
            >
              <Link href={`/blog/${post.slug}`}>
                <div className="relative h-40 overflow-hidden bg-brand-gray">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  <div className="absolute top-3 right-3">
                    <span className="px-2 py-0.5 rounded-full text-[8px] font-bold uppercase tracking-wider bg-white dark:bg-[#1e283b] border border-brand-border text-primary shadow-sm">
                      {post.category}
                    </span>
                  </div>
                </div>
                <div className="p-5">
                  <div className="flex items-center space-x-2.5 text-[9px] text-gray-400 font-sans mb-2">
                    <span className="flex items-center">
                      <CalendarIcon size={9} className="mr-1" />
                      {post.date}
                    </span>
                    <span className="flex items-center">
                      <ClockIcon size={9} className="mr-1" />
                      {post.readTime}
                    </span>
                  </div>
                  <h3 className="text-sm font-bold text-brand-black dark:text-white group-hover:text-primary transition-colors line-clamp-2 leading-snug">
                    {post.title}
                  </h3>
                  <p className="text-[11px] text-gray-500 dark:text-gray-400 font-sans mt-2.5 line-clamp-2 leading-relaxed">
                    {post.excerpt}
                  </p>
                </div>
              </Link>
              <div className="px-5 pb-5 pt-2.5 border-t border-brand-border flex items-center justify-between text-[11px] text-gray-400 font-sans">
                <span className="font-medium text-gray-600 dark:text-gray-300">
                  {post.author}
                </span>
                <Link
                  href={`/blog/${post.slug}`}
                  className="inline-flex items-center text-primary font-semibold group-hover:translate-x-1 transition-transform"
                >
                  <span>Read Post</span>
                  <ChevronRightIcon size={10} className="ml-1" />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Call to Action (Contact CTA) */}
      <section className="w-full max-w-5xl mx-auto px-6 pb-16 sm:pb-20">
        <div className="relative overflow-hidden rounded-2xl bg-white dark:bg-[#111622] text-brand-black dark:text-white p-8 sm:p-10 text-center border border-brand-border dark:border-brand-border/40">
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 dark:bg-primary/10 rounded-full blur-3xl pointer-events-none"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl pointer-events-none"></div>

          <div className="relative z-10 max-w-2xl mx-auto space-y-5">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight">
              Ready to Innovate with Novarsity?
            </h2>
            <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 font-sans leading-relaxed">
              We specialize in custom web architectures, responsive mobile
              systems, secure networks, 3D modeling, and brand assets.
              Let&apos;s co-create a product that drives efficiency.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center pt-1">
              <Link
                href="/contact"
                className="px-7 py-3 bg-primary text-white rounded-full font-medium hover:bg-primary-hover transition-colors flex items-center justify-center space-x-2 shadow-lg shadow-primary/20 text-sm"
              >
                <MailIcon size={14} />
                <span>Contact Us Now</span>
              </Link>
              <a
                href="https://discord.gg"
                target="_blank"
                rel="noopener noreferrer"
                className="px-7 py-3 border border-brand-border dark:border-gray-800 bg-brand-gray/50 dark:bg-white/5 text-brand-black hover:bg-brand-gray dark:hover:bg-white/10 rounded-full font-medium transition-colors flex items-center justify-center text-sm"
              >
                <span>Join Our Discord</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
