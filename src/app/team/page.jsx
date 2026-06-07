"use client";

import { IconBrandGithub, IconBrandLinkedin } from "@tabler/icons-react";
import { motion } from "framer-motion";
import Link from "next/link";
import { useLanguage } from "../../lib/LanguageContext";
import { translations } from "../../lib/translations";
import { team } from "../../data/homepage";

const roles = [
  { titleEn: "Frontend Projects", titleId: "Proyek Frontend", count: 12 },
  { titleEn: "Backend Integrations", titleId: "Integrasi Backend", count: 8 },
  { titleEn: "Networks Designed", titleId: "Jaringan Dirancang", count: 6 },
  { titleEn: "3D Visual Assets", titleId: "Aset Visual 3D", count: 18 },
  { titleEn: "Graphic Assets", titleId: "Aset Grafis", count: 32 },
  { titleEn: "Delivered Apps", titleId: "Aplikasi Terkirim", count: 5 },
];

export default function TeamPage() {
  const { lang } = useLanguage();
  const t = translations[lang].team;

  // Merge team data from homepage.js with localized bios from translations
  const localizedTeam = team.map((member) => {
    const memberTranslation = t.members[member.name];
    return {
      ...member,
      role: memberTranslation?.role || member.role,
      bio: memberTranslation?.bio || member.bio,
      // Expertise data from team/page local data (not in homepage.js)
      expertise: member.name === "Muhammad Harris Maulana Saputra"
        ? ["Project Management", "Next.js & React", "TypeScript", "Frontend Architecture"]
        : member.name === "Diandra Anursa"
          ? ["Node.js", "Golang", "PostgreSQL & Redis", "DevOps & Docker"]
          : ["JavaScript & Go", "Networking Architectures", "System Administration", "API Integrations"],
    };
  });

  return (
    <div className="py-14 bg-background relative">
      <div className="absolute inset-0 image-dot opacity-[0.15] -z-10" />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        {/* Hero Section */}
        <div className="text-center max-w-3xl mx-auto mb-10 space-y-4">
          <div className="inline-flex items-center px-3 py-1 rounded-full bg-primary-light dark:bg-primary/20 text-primary text-xs font-semibold uppercase tracking-wider">
            {t.subtitle}
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-brand-black">
            {lang === "id" ? (
              <>Temui <span className="text-primary">Tim Kami</span></>
            ) : (
              <>Meet Our <span className="text-primary">Team</span></>
            )}
          </h1>
          <p className="text-sm sm:text-base text-foreground/70 font-sans leading-relaxed">
            {t.desc}
          </p>
        </div>

        {/* Roles Stats */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-5 mb-16">
          {roles.map((role) => (
            <div
              key={role.titleEn}
              className="bg-white dark:bg-brand-gray/40 p-4 rounded-xl border border-brand-border/80 text-center shadow-sm"
            >
              <div className="text-2xl font-bold text-brand-black mb-1">
                {role.count}
              </div>
              <div className="text-[10px] uppercase tracking-wider font-bold text-gray-400 dark:text-gray-500 font-sans">
                {lang === "id" ? role.titleId : role.titleEn}
              </div>
            </div>
          ))}
        </div>

        {/* Team Members */}
        <div className="space-y-10">
          {localizedTeam.map((member, index) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4 }}
              className={`flex flex-col lg:flex-row gap-6 lg:gap-10 items-center p-5 sm:p-6 rounded-2xl border border-brand-border bg-white dark:bg-brand-gray/40 ${index % 2 === 1 ? "lg:flex-row-reverse" : ""
                }`}
            >
              {/* Profile Image */}
              <div className="w-full sm:w-56 h-56 shrink-0 overflow-hidden rounded-xl border border-brand-border relative">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={member.image}
                  alt={`Portrait photo of ${member.name}, ${member.role}`}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>

              {/* Profile Info */}
              <div className="flex-1 space-y-4 w-full text-left">
                <div className="space-y-1.5">
                  <div className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-primary-light dark:bg-primary/20 text-primary text-[10px] font-bold uppercase tracking-wider font-sans">
                    {member.role}
                  </div>
                  <h2 className="text-2xl font-bold text-brand-black">
                    {member.name}
                  </h2>
                  <p className="text-xs text-foreground/60 font-sans leading-relaxed pt-1">
                    {member.bio}
                  </p>
                </div>

                {/* Expertise */}
                <div className="space-y-2">
                  <h3 className="text-[10px] font-bold uppercase tracking-wider text-gray-400 dark:text-gray-500 font-heading">
                    {t.expertiseTitle}
                  </h3>
                  <div className="flex flex-wrap gap-1.5">
                    {member.expertise.map((skill) => (
                      <span
                        key={skill}
                        className="px-2.5 py-0.5 bg-brand-gray dark:bg-brand-gray/60 border border-brand-border/60 text-gray-600 dark:text-gray-300 rounded-md text-[10px] font-semibold font-sans"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Social Links */}
                <div className="flex space-x-2.5 pt-1">
                  <a
                    href={member.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-8 h-8 bg-brand-gray dark:bg-brand-gray/60 border border-brand-border/60 text-gray-500 dark:text-gray-400 rounded-full flex items-center justify-center hover:bg-brand-black hover:text-white dark:hover:bg-white dark:hover:text-black transition-colors duration-150"
                    aria-label="GitHub Profile"
                  >
                    <IconBrandGithub size={15} />
                  </a>
                  {/* LinkedIn hidden — no real URL yet */}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Join CTA */}
        <div
          className="mt-16 text-white rounded-2xl p-10 text-center relative overflow-hidden"
          style={{ background: "linear-gradient(135deg, #1a3a5c 0%, #0e2540 40%, #0b1e35 100%)" }}
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary/15 rounded-full blur-3xl pointer-events-none" />
          <div className="relative z-10 max-w-2xl mx-auto space-y-5">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
              {t.bannerTitle}
            </h2>
            <p className="text-xs sm:text-sm text-gray-400 font-sans leading-relaxed">
              {t.bannerDesc}
            </p>
            <div className="pt-1">
              <Link
                href="/contact"
                className="px-7 py-3 bg-primary text-white rounded-full font-medium hover:bg-primary-hover transition-colors shadow-lg shadow-primary/20 text-sm"
              >
                {t.bannerBtn}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
