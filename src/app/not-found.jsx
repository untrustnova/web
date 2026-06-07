import Link from "next/link";
import {
  ArrowLeftIcon,
  BookOpenIcon,
  HomeIcon,
  MailIcon,
  RocketIcon,
  UsersIcon,
} from "lucide-react";

export const metadata = {
  title: "404 — Page Not Found",
  description: "The page you are looking for could not be found.",
};

const quickLinks = [
  { href: "/", label: "Home", icon: HomeIcon },
  { href: "/services", label: "Services", icon: RocketIcon },
  { href: "/projects", label: "Projects", icon: BookOpenIcon },
  { href: "/team", label: "Team", icon: UsersIcon },
  { href: "/contact", label: "Contact", icon: MailIcon },
];

export default function NotFound() {
  return (
    <div className="min-h-[80vh] bg-background flex flex-col items-center justify-center px-6 py-20 relative">
      {/* Background dot */}
      <div className="absolute inset-0 image-dot opacity-[0.15] -z-10" />

      {/* Glow accent */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-96 h-96 bg-primary/10 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-lg w-full text-center space-y-8">
        {/* 404 Big Number */}
        <div className="relative inline-block">
          <span
            className="text-[9rem] sm:text-[12rem] font-black leading-none select-none"
            style={{
              background: "linear-gradient(135deg, var(--primary) 0%, var(--accent) 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            404
          </span>
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 w-3/4 h-2 bg-primary/15 blur-lg rounded-full" />
        </div>

        {/* Heading & Description */}
        <div className="space-y-3">
          <h1 className="text-2xl sm:text-3xl font-bold text-brand-black">
            {/* biome-ignore lint/suspicious/noExplicitAny: rendering static text */}
            Page Not Found
          </h1>
          <p className="text-foreground/60 font-sans text-sm leading-relaxed max-w-sm mx-auto">
            The page you were looking for doesn&apos;t exist or has been moved. Check the URL or navigate to one of the links below.
          </p>
        </div>

        {/* Quick Links Grid */}
        <div className="grid grid-cols-3 gap-2 sm:gap-3 max-w-xs mx-auto">
          {quickLinks.slice(0, 3).map(({ href, label, icon: Icon }) => (
            <Link
              key={href}
              href={href}
              className="group flex flex-col items-center gap-1.5 p-3 rounded-xl bg-white dark:bg-brand-gray/40 border border-brand-border hover:border-primary/40 hover:bg-primary/5 transition-all duration-200 text-foreground/60 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <Icon className="w-4 h-4 shrink-0" />
              <span className="text-[10px] font-semibold font-sans">{label}</span>
            </Link>
          ))}
        </div>
        <div className="grid grid-cols-2 gap-2 sm:gap-3 max-w-48 mx-auto">
          {quickLinks.slice(3).map(({ href, label, icon: Icon }) => (
            <Link
              key={href}
              href={href}
              className="group flex flex-col items-center gap-1.5 p-3 rounded-xl bg-white dark:bg-brand-gray/40 border border-brand-border hover:border-primary/40 hover:bg-primary/5 transition-all duration-200 text-foreground/60 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <Icon className="w-4 h-4 shrink-0" />
              <span className="text-[10px] font-semibold font-sans">{label}</span>
            </Link>
          ))}
        </div>

        {/* Primary CTA */}
        <Link
          href="/"
          className="inline-flex items-center gap-2 px-7 py-3 bg-primary text-white rounded-full font-medium hover:bg-primary-hover transition-colors shadow-lg shadow-primary/20 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
        >
          <ArrowLeftIcon className="w-4 h-4" />
          <span>Back to Home</span>
        </Link>
      </div>
    </div>
  );
}
