"use client";

import { CalendarIcon, ChevronRightIcon, ClockIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { latestBlogs } from "../../data/blog";
import { useLanguage } from "../../lib/LanguageContext";
import { translations } from "../../lib/translations";

export default function BlogSection() {
  const { lang } = useLanguage();
  const _t = translations[lang].home;

  return (
    <section className="w-full max-w-7xl mx-auto px-8 lg:px-12 py-24 sm:py-32">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-10 gap-4">
        <div className="space-y-2">
          <div className="text-primary text-xs font-semibold tracking-wider font-sans uppercase">
            {lang === "id" ? "Wawasan & Pembaruan" : "Insights & Updates"}
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-brand-black">
            {lang === "id" ? "Artikel Blog Terbaru" : "Latest Blog Posts"}
          </h2>
          <p className="text-foreground/80 font-sans max-w-xl text-xs">
            {lang === "id"
              ? "Baca pola rekayasa teknis, panduan backend, dan praktik styling frontend."
              : "Read technical engineering patterns, backend guides, and frontend styling practices."}
          </p>
        </div>
        <Link
          href="/blog"
          className="inline-flex items-center px-4.5 py-2 bg-brand-gray text-foreground/60 hover:bg-primary hover:text-white rounded-full text-xs font-semibold transition-[background-color,color] duration-[180ms]"
        >
          <span>
            {lang === "id" ? "Lihat semua artikel" : "View all posts"}
          </span>
          <ChevronRightIcon size={12} className="ml-1" />
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {latestBlogs.map((post) => (
          <Link
            key={post.slug}
            href={`/blog/${post.slug}`}
            className="group bg-white dark:bg-brand-gray/40 rounded-xl border border-brand-border overflow-hidden flex flex-col justify-between hover:-translate-y-0.5 transition-[border-color] duration-300"
          >
            <div>
              <div className="relative h-40 overflow-hidden bg-brand-gray">
                <Image
                  src={post.image}
                  alt={post.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
                <div className="absolute top-3 right-3">
                  <span className="px-2 py-0.5 rounded-full text-[8px] font-bold uppercase tracking-wider bg-white dark:bg-brand-gray border border-brand-border text-primary shadow-sm">
                    {post.category}
                  </span>
                </div>
              </div>
              <div className="p-5">
                <div className="flex items-center space-x-2.5 text-[9px] text-foreground/50 font-sans mb-2">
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
                <p className="text-[11px] text-foreground/60 font-sans mt-2.5 line-clamp-2 leading-relaxed">
                  {post.excerpt}
                </p>
              </div>
            </div>
            <div className="px-5 pb-5 pt-2.5 border-t border-brand-border flex items-center justify-between text-[11px] text-foreground/50 font-sans">
              <span className="font-medium text-foreground/80">
                {post.author}
              </span>
              <span className="inline-flex items-center text-primary font-semibold group-hover:translate-x-1 transition-transform">
                <span>{lang === "id" ? "Baca Artikel" : "Read Post"}</span>
                <ChevronRightIcon size={10} className="ml-1" />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
