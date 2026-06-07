"use client";

import {
  ArrowRightIcon,
  BookOpenIcon,
  CalendarIcon,
  ClockIcon,
  SearchIcon,
  UserIcon,
} from "lucide-react";
import Link from "next/link";
import { useState } from "react";

// Blog posts data
const blogPosts = [
  {
    id: 1,
    slug: "getting-started-with-nextjs-14",
    title: "Getting Started with Next.js: Core Optimization Patterns",
    excerpt:
      "Learn how to structure codebases and manage server-side components using modern web framework parameters.",
    author: "Muhammad Harris Maulana Saputra",
    date: "2026-05-15",
    readTime: "8 min",
    category: "Web Development",
    tags: ["Next.js", "React", "TypeScript", "Performance"],
    image:
      "https://images.unsplash.com/photo-1551650975-87deedd944c3?w=800&h=500&fit=crop",
    featured: true,
  },
  {
    id: 2,
    slug: "golang-microservices-architecture",
    title: "Building Reliable Microservices and Server Routing",
    excerpt:
      "A technical walkthrough on designing backend architectures with Go and secure server configurations.",
    author: "Diandra Anursa",
    date: "2026-05-10",
    readTime: "10 min",
    category: "Backend",
    tags: ["Golang", "Microservices", "API", "Architecture"],
    image:
      "https://images.unsplash.com/photo-1627398242454-45a1465c2479?w=800&h=500&fit=crop",
    featured: true,
  },
  {
    id: 3,
    slug: "modern-web-security-practices",
    title: "Essential Security Protocols for Client-Server Integrity",
    excerpt:
      "Critical security layers and encryption audits to safeguard user data and database transactions.",
    author: "Ernesto Yoofi",
    date: "2026-04-20",
    readTime: "7 min",
    category: "Security",
    tags: ["Security", "SSL", "System Admin"],
    image:
      "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=800&h=500&fit=crop",
    featured: false,
  },
];

const categories = ["All Posts", "Web Development", "Backend", "Security"];

export default function BlogPage() {
  const [selectedCategory, setSelectedCategory] = useState("All Posts");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredPosts = blogPosts.filter((post) => {
    const matchesCategory =
      selectedCategory === "All Posts" || post.category === selectedCategory;
    const matchesSearch =
      searchQuery === "" ||
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.tags.some((tag) =>
        tag.toLowerCase().includes(searchQuery.toLowerCase()),
      );

    return matchesCategory && matchesSearch;
  });

  const featuredPosts = blogPosts.filter((post) => post.featured);

  return (
    <div className="py-14 bg-white dark:bg-[#080b11] relative">
      <div className="absolute inset-0 image-dot opacity-[0.15] -z-10"></div>

      <div className="max-w-7xl mx-auto px-6">
        {/* Hero Section */}
        <div className="text-center max-w-3xl mx-auto mb-10 space-y-4">
          <div className="inline-flex items-center px-3 py-1 rounded-full bg-primary-light dark:bg-primary/20 text-primary text-xs font-semibold uppercase tracking-wider">
            <BookOpenIcon className="w-3.5 h-3.5 mr-1.5" />
            Insights & Guides
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-brand-black">
            Our <span className="text-primary">Blog</span>
          </h1>
          <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300 font-sans leading-relaxed">
            Technical guides, security updates, and design insights from the
            Novarsity dev team.
          </p>
        </div>

        {/* Search Bar */}
        <div className="max-w-xl mx-auto mb-8">
          <div className="relative">
            <SearchIcon className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            <input
              type="text"
              placeholder="Search articles..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-11 pr-4 py-2.5 border border-brand-border bg-brand-gray/20 dark:bg-black/30 text-brand-black placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary text-sm font-sans rounded-full transition-all"
            />
          </div>
        </div>

        {/* Categories */}
        <div className="flex flex-wrap gap-2 justify-center mb-10">
          {categories.map((category) => (
            <button
              type="button"
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-4.5 py-1.5 rounded-full text-xs font-semibold border transition-all duration-200 ${selectedCategory === category
                  ? "bg-primary text-white border-primary shadow-sm shadow-primary/25"
                  : "bg-brand-gray dark:bg-brand-gray/40 text-gray-600 dark:text-gray-300 border-brand-border/40 hover:bg-gray-200 dark:hover:bg-brand-border hover:text-brand-black dark:hover:text-white"
                }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Featured Posts */}
        {selectedCategory === "All Posts" && featuredPosts.length > 0 && (
          <div className="mb-12">
            <h2 className="text-lg font-bold text-brand-black mb-6 font-heading uppercase tracking-wide text-gray-400 dark:text-gray-500">
              Featured Articles
            </h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {featuredPosts.map((post) => (
                <Link
                  key={post.id}
                  href={`/blog/${post.slug}`}
                  className="group block"
                >
                  <div className="bg-white dark:bg-brand-gray/40 rounded-xl border border-brand-border overflow-hidden flex flex-col justify-between hover:border-primary/50 hover:shadow-xl transition-all duration-300 h-full">
                    <div className="relative h-60 overflow-hidden bg-brand-gray">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={post.image}
                        alt={post.title}
                        className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-500"
                        loading="lazy"
                      />
                      <div className="absolute top-4 left-4">
                        <span className="px-2.5 py-0.5 bg-white/90 dark:bg-[#111622]/90 border border-brand-border text-brand-black dark:text-white rounded-md text-[10px] font-bold uppercase tracking-wider">
                          {post.category}
                        </span>
                      </div>
                    </div>
                    <div className="p-5 flex-1 flex flex-col justify-between text-left">
                      <div className="space-y-2.5">
                        <h3 className="text-xl sm:text-2xl font-bold text-brand-black group-hover:text-primary transition-colors leading-snug">
                          {post.title}
                        </h3>
                        <p className="text-xs text-gray-500 dark:text-gray-400 font-sans leading-relaxed">
                          {post.excerpt}
                        </p>
                      </div>
                      <div className="flex items-center justify-between pt-4 mt-4 border-t border-brand-border/60">
                        <div className="flex items-center text-[11px] text-gray-400 dark:text-gray-500 font-sans">
                          <UserIcon className="w-3 h-3 mr-1" />
                          <span className="text-gray-600 dark:text-gray-300">
                            {post.author}
                          </span>
                          <CalendarIcon className="w-3 h-3 ml-4 mr-1" />
                          <span>{post.date}</span>
                        </div>
                        <div className="flex items-center text-xs font-semibold text-primary group-hover:translate-x-1 transition-transform">
                          <span>Read article</span>
                          <ArrowRightIcon className="w-3.5 h-3.5 ml-1.5" />
                        </div>
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}

        {/* All Posts Grid */}
        <div>
          {selectedCategory === "All Posts" && featuredPosts.length > 0 && (
            <h2 className="text-lg font-bold text-brand-black mb-6 font-heading uppercase tracking-wide text-gray-400 dark:text-gray-500">
              All Articles
            </h2>
          )}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredPosts.map((post) => (
              <Link
                key={post.id}
                href={`/blog/${post.slug}`}
                className="group block"
              >
                <div className="bg-white dark:bg-brand-gray/40 rounded-xl border border-brand-border overflow-hidden hover:border-primary/50 hover:shadow-xl transition-all duration-300 flex flex-col justify-between h-full">
                  <div className="relative h-44 overflow-hidden bg-brand-gray">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={post.image}
                      alt={post.title}
                      className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-500"
                      loading="lazy"
                    />
                    <div className="absolute top-3 right-3">
                      <span className="px-2.5 py-0.5 bg-white/90 dark:bg-[#111622]/90 border border-brand-border text-brand-black dark:text-white rounded-md text-[9px] font-bold uppercase tracking-wider">
                        {post.category}
                      </span>
                    </div>
                  </div>
                  <div className="p-5 flex-1 flex flex-col justify-between text-left">
                    <div className="space-y-2.5">
                      <h3 className="text-sm font-bold text-brand-black group-hover:text-primary transition-colors line-clamp-2 leading-snug">
                        {post.title}
                      </h3>
                      <p className="text-xs text-gray-500 dark:text-gray-400 font-sans leading-relaxed line-clamp-2">
                        {post.excerpt}
                      </p>
                      <div className="flex flex-wrap gap-1.5 pt-1.5">
                        {post.tags.slice(0, 2).map((tag) => (
                          <span
                            key={tag}
                            className="px-2 py-0.5 bg-primary/5 border border-primary/10 text-primary text-[9px] font-bold rounded"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="flex items-center justify-between text-[11px] text-gray-400 font-sans pt-3 mt-4 border-t border-brand-border/60">
                      <div className="flex items-center">
                        <UserIcon className="w-3 h-3 mr-1" />
                        <span className="text-gray-600 dark:text-gray-300">
                          {post.author}
                        </span>
                      </div>
                      <div className="flex items-center space-x-3">
                        <div className="flex items-center">
                          <CalendarIcon className="w-3 h-3 mr-1" />
                          <span>{post.date}</span>
                        </div>
                        <div className="flex items-center">
                          <ClockIcon className="w-3 h-3 mr-1" />
                          <span>{post.readTime}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* No Results */}
        {filteredPosts.length === 0 && (
          <div className="text-center py-16">
            <div className="text-3xl mb-4">🔍</div>
            <h3 className="text-lg font-bold text-brand-black mb-2">
              No articles found
            </h3>
            <p className="text-xs text-gray-500 dark:text-gray-400 max-w-xs mx-auto mb-5">
              Try adjusting your query or resetting the category filter to find
              the article.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory("All Posts");
                setSearchQuery("");
              }}
              className="px-5 py-2.5 bg-primary text-white rounded-full text-xs font-semibold hover:bg-primary-hover transition-colors shadow-sm"
            >
              Reset Filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
