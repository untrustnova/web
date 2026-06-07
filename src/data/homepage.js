import {
  BoxIcon,
  CpuIcon,
  Globe2Icon,
  PaletteIcon,
  SmartphoneIcon,
  VideoIcon,
} from "lucide-react";

// Inline SVG icons for partners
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
      fill="#e2b340"
    />
    <path
      d="M12 6l1.5 3h3.5l-2.5 2 1 3.5-3.5-2-3.5 2 1-3.5-2.5-2h3.5L12 6z"
      fill="#ffffff"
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
    <rect width="24" height="24" rx="6" fill="#f0efe9" />
    <circle cx="12" cy="12" r="7" stroke="#e2b340" strokeWidth="2" />
    <path
      d="M12 8v8M8 12h8m-3-3l-6 6m0-6l6 6"
      stroke="#e2b340"
      strokeWidth="1.5"
    />
    <circle cx="12" cy="12" r="3" fill="#e2b340" />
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
    <rect width="24" height="24" rx="6" fill="#fafaf8" />
    <path
      d="M4 18l5-8 5 6 6-10"
      stroke="#e2b340"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <circle cx="20" cy="6" r="2.5" fill="#c49a2c" />
    <path
      d="M9 10l5-5 3 2.5"
      stroke="#e2b340"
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
      fill="#c49a2c"
      fillOpacity="0.15"
      stroke="#c49a2c"
      strokeWidth="2"
    />
    <circle
      cx="12"
      cy="11"
      r="3"
      fill="#e2b340"
      stroke="#c49a2c"
      strokeWidth="1.5"
    />
    <path d="M9 7h6" stroke="#c49a2c" strokeWidth="2" strokeLinecap="round" />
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
    <rect width="24" height="24" rx="6" fill="#c49a2c" />
    <path
      d="M9 8l-4 4 4 4m6-8l4 4-4 4"
      stroke="#ffffff"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M13 7l-2 10"
      stroke="#ffffff"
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
    <path d="M12 2L3 6.5v11L12 22l9-4.5v-11L12 2z" fill="#1a1a2e" />
    <path d="M7 10h10v2H7z" fill="#e2b340" />
    <path d="M7 7h10v1.5H7z" fill="#e8e6e1" />
    <path d="M7 14h10v1.5H7z" fill="#e8e6e1" />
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
    <rect width="24" height="24" rx="6" fill="#1a1a2e" />
    <path d="M12 6l7 3.5-7 3.5-7-3.5 7-3.5z" fill="#e2b340" />
    <path
      d="M8 11.5V15c0 1.1.9 2 2 2h4c1.1 0 2-.9 2-2v-3.5"
      stroke="#e2b340"
      strokeWidth="1.5"
    />
    <circle cx="12" cy="13" r="1.5" fill="#e8e6e1" />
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
      fill="#1d1d1a"
      fillOpacity="0.1"
      stroke="#e2b340"
      strokeWidth="2"
    />
    <path
      d="M12 3a13 13 0 013 9 13 13 0 01-3 9m0-18a13 13 0 00-3 9 13 13 0 003 9M3 12h18"
      stroke="#e2b340"
      strokeWidth="1.5"
    />
    <path d="M12 6c2 0 4 2 4 6s-2 6-4 6" stroke="#c49a2c" strokeWidth="1.5" />
  </svg>
);

export const partners = [
  {
    name: "Kemendikbudristek",
    logo: <IconKemendikbud size={18} />,
    description: "Academic Partner",
  },
  {
    name: "SMK Negeri",
    logo: <IconSMK size={18} />,
    description: "Education Partner",
  },
  {
    name: "Kampus Merdeka",
    logo: <IconKampusMerdeka size={18} />,
    description: "Platform Partner",
  },
  {
    name: "Saweria",
    logo: <IconSaweria size={18} />,
    description: "Community Support",
  },
  {
    name: "Dicoding",
    logo: <IconDicoding size={18} />,
    description: "Learning Partner",
  },
  {
    name: "MikroTik Academy",
    logo: <IconMikroTik size={18} />,
    description: "Infrastructure Partner",
  },
  {
    name: "GitHub Education",
    logo: <IconGitHubEducation size={18} />,
    description: "Development Partner",
  },
  {
    name: "Dinas Kominfo",
    logo: <IconKominfo size={18} />,
    description: "Government Partner",
  },
];

export const services = [
  {
    icon: <Globe2Icon className="w-6 h-6" />,
    title: "Website Development",
    cli: "Next.js / Laravel / Go",
    desc: "Custom Next.js & React architectures optimized for ultimate speed, visual sleekness, and search visibility.",
    active: true,
  },
  {
    icon: <SmartphoneIcon className="w-6 h-6" />,
    title: "App Development",
    cli: "React Native / Flutter",
    desc: "Cross-platform mobile applications delivering native performance, responsive layouts, and user-centric flows.",
    active: false,
  },
  {
    icon: <CpuIcon className="w-6 h-6" />,
    title: "Networking & IT",
    cli: "MikroTik / Cisco / AWS",
    desc: "Secure network infrastructure design, system administration, server maintenance, and robust cloud configurations.",
    active: false,
  },
  {
    icon: <PaletteIcon className="w-6 h-6" />,
    title: "Graphic Design",
    cli: "Figma / Adobe Suite",
    desc: "Visual branding, UI/UX wireframes, digital assets, and high-fidelity mockups that tell your brand's unique story.",
    active: false,
  },
  {
    icon: <VideoIcon className="w-6 h-6" />,
    title: "Content Creation",
    cli: "Video / Copywriting",
    desc: "Creative video productions, technical writings, copywriting, and social media assets to engage your audience.",
    active: false,
  },
  {
    icon: <BoxIcon className="w-6 h-6" />,
    title: "3D Animation",
    cli: "Blender / Three.js",
    desc: "Creative 3D assets, product models, and visual animations to bring complex objects and ideas to life.",
    active: false,
  },
];

export const homepageSamplePlans = [
  {
    serviceName: "Website Development",
    name: "Biasa",
    usdPrice: 49,
    period: "per project",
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
    period: "per project",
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

export const team = [
  {
    name: "Muhammad Harris Maulana Saputra",
    role: "Head of Project Management & Frontend Dev",
    bio: "Coordinates project timelines, designs clean frontend architectures, and coordinates workflows to deliver on time.",
    github: "https://github.com/rhazelina",
    // image: "https://github.com/witthayanuraks.png",
    image: "https://github.com/rhazelina.png",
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

export const latestProjects = [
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

export const latestBlogs = [
  {
    slug: "getting-started-with-nextjs-14",
    title: "Getting Started with Next.js: Core Optimization Patterns",
    excerpt:
      "Learn how to structure codebases and manage server-side components using modern web framework parameters.",
    author: "Muhammad Harris Maulana Saputra",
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
