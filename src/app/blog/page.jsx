"use client";

import { CalendarIcon, UserIcon, ClockIcon, TagIcon, SearchIcon, ArrowRightIcon, BookOpenIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

// Blog posts data (in real app, fetch from CMS or markdown files)
const blogPosts = [
  {
    id: 1,
    slug: "getting-started-with-nextjs-14",
    title: "Getting Started with Next.js 14: A Comprehensive Guide",
    excerpt: "Learn the new features and best practices for building modern web applications with Next.js 14.",
    content: "Full blog content here...",
    author: "Aris Noer Cahya",
    date: "2024-01-15",
    readTime: "8 min",
    category: "Web Development",
    tags: ["Next.js", "React", "TypeScript", "Tutorial"],
    image: "https://images.unsplash.com/photo-1551650975-87deedd944c3?w=800&h=500&fit=crop",
    featured: true
  },
  {
    id: 2,
    slug: "open-source-contribution-guide",
    title: "How to Contribute to Open Source Projects Effectively",
    excerpt: "A practical guide for developers looking to make meaningful contributions to open source projects.",
    author: "Diandra Anursa",
    date: "2024-01-10",
    readTime: "6 min",
    category: "Open Source",
    tags: ["GitHub", "Open Source", "Community"],
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=500&fit=crop",
    featured: false
  },
  {
    id: 3,
    slug: "golang-microservices-architecture",
    title: "Building Scalable Microservices with Go",
    excerpt: "Learn how to design and implement microservices architecture using Go for high-performance applications.",
    author: "Ernesto Yoofi",
    date: "2024-01-05",
    readTime: "10 min",
    category: "Backend",
    tags: ["Golang", "Microservices", "API", "Architecture"],
    image: "https://images.unsplash.com/photo-1627398242454-45a1465c2479?w=800&h=500&fit=crop",
    featured: true
  },
  {
    id: 4,
    slug: "modern-web-security-practices",
    title: "Essential Security Practices for Modern Web Applications",
    excerpt: "Critical security measures every developer should implement in their web applications.",
    author: "Aris Noer Cahya",
    date: "2023-12-20",
    readTime: "7 min",
    category: "Security",
    tags: ["Security", "Web Development", "Best Practices"],
    image: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=800&h=500&fit=crop",
    featured: false
  },
  {
    id: 5,
    slug: "react-performance-optimization",
    title: "Advanced React Performance Optimization Techniques",
    excerpt: "Learn how to identify and fix performance bottlenecks in React applications.",
    author: "Diandra Anursa",
    date: "2023-12-15",
    readTime: "9 min",
    category: "Frontend",
    tags: ["React", "Performance", "Optimization"],
    image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&h=500&fit=crop",
    featured: false
  },
  {
    id: 6,
    slug: "devops-ci-cd-pipelines",
    title: "Building Robust CI/CD Pipelines with GitHub Actions",
    excerpt: "A step-by-step guide to setting up continuous integration and deployment for your projects.",
    author: "Ernesto Yoofi",
    date: "2023-12-10",
    readTime: "11 min",
    category: "DevOps",
    tags: ["DevOps", "CI/CD", "GitHub Actions", "Automation"],
    image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&h=500&fit=crop",
    featured: false
  }
];

const categories = [
  "All Posts",
  "Web Development",
  "Frontend",
  "Backend",
  "DevOps",
  "Open Source",
  "Security",
  "Tutorials"
];

export default function BlogPage() {
  const [selectedCategory, setSelectedCategory] = useState("All Posts");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredPosts = blogPosts.filter(post => {
    const matchesCategory = selectedCategory === "All Posts" || post.category === selectedCategory;
    const matchesSearch = searchQuery === "" || 
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    
    return matchesCategory && matchesSearch;
  });

  const featuredPosts = blogPosts.filter(post => post.featured);

  return (
    <div className="py-20">
      <div className="max-w-7xl mx-auto px-6">
        {/* Hero Section */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center px-3 py-1 rounded-full bg-blue-100 text-blue-600 text-sm font-medium mb-4">
            <BookOpenIcon className="w-4 h-4 mr-1" />
            From Our Blog
          </div>
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
            Insights & <span className="bg-linear-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Tutorials</span>
          </h1>
          <p className="text-xl text-gray-600">
            Technical articles, tutorials, and insights from the Untrustnova team.
          </p>
        </div>

        {/* Search Bar */}
        <div className="max-w-2xl mx-auto mb-12">
          <div className="relative">
            <SearchIcon className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search articles..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3.5 border border-gray-200 rounded-full focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
            />
          </div>
        </div>

        {/* Categories */}
        <div className="flex flex-wrap gap-2 justify-center mb-16">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-5 py-2.5 rounded-full font-medium transition-all duration-300 ${
                selectedCategory === category
                  ? "bg-linear-to-r from-blue-600 to-purple-600 text-white"
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Featured Posts */}
        {selectedCategory === "All Posts" && featuredPosts.length > 0 && (
          <div className="mb-20">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">Featured Articles</h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {featuredPosts.map((post) => (
                <Link key={post.id} href={`/blog/${post.slug}`}>
                  <div className="group bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300">
                    <div className="relative h-64 overflow-hidden">
                      <Image
                        src={post.image}
                        alt={post.title}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute top-4 left-4">
                        <span className="px-3 py-1 bg-white/90 backdrop-blur-sm text-gray-700 rounded-full text-xs font-medium">
                          {post.category}
                        </span>
                      </div>
                    </div>
                    <div className="p-8">
                      <h3 className="text-2xl font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors">
                        {post.title}
                      </h3>
                      <p className="text-gray-600 mb-6">{post.excerpt}</p>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center text-sm text-gray-500">
                          <UserIcon className="w-4 h-4 mr-2" />
                          {post.author}
                          <CalendarIcon className="w-4 h-4 ml-4 mr-2" />
                          {post.date}
                        </div>
                        <div className="flex items-center text-blue-600 font-medium group-hover:translate-x-2 transition-transform">
                          <span>Read article</span>
                          <ArrowRightIcon className="w-4 h-4 ml-2" />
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
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredPosts.map((post) => (
            <Link key={post.id} href={`/blog/${post.slug}`}>
              <div className="group bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
                <div className="relative h-48 overflow-hidden">
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 bg-white/90 backdrop-blur-sm text-gray-700 rounded-full text-xs font-medium">
                      {post.category}
                    </span>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors">
                    {post.title}
                  </h3>
                  <p className="text-gray-600 mb-4 line-clamp-2">{post.excerpt}</p>
                  
                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {post.tags.slice(0, 2).map((tag, idx) => (
                      <span
                        key={idx}
                        className="px-2 py-1 bg-blue-50 text-blue-600 text-xs font-medium rounded"
                      >
                        {tag}
                      </span>
                    ))}
                    {post.tags.length > 2 && (
                      <span className="px-2 py-1 bg-gray-100 text-gray-600 text-xs font-medium rounded">
                        +{post.tags.length - 2}
                      </span>
                    )}
                  </div>
                  
                  {/* Meta Info */}
                  <div className="flex items-center justify-between text-sm text-gray-500 pt-4 border-t border-gray-100">
                    <div className="flex items-center">
                      <UserIcon className="w-4 h-4 mr-1" />
                      {post.author}
                    </div>
                    <div className="flex items-center space-x-4">
                      <div className="flex items-center">
                        <CalendarIcon className="w-4 h-4 mr-1" />
                        {post.date}
                      </div>
                      <div className="flex items-center">
                        <ClockIcon className="w-4 h-4 mr-1" />
                        {post.readTime}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* No Results */}
        {filteredPosts.length === 0 && (
          <div className="text-center py-20">
            <div className="text-6xl mb-6">🔍</div>
            <h3 className="text-2xl font-bold text-gray-900 mb-4">No articles found</h3>
            <p className="text-gray-600 mb-8">
              Try adjusting your search or filter to find what you're looking for.
            </p>
            <button
              onClick={() => {
                setSelectedCategory("All Posts");
                setSearchQuery("");
              }}
              className="px-6 py-3 bg-linear-to-r from-blue-600 to-purple-600 text-white rounded-full font-medium hover:shadow-lg transition-all"
            >
              View All Articles
            </button>
          </div>
        )}

        <div className="mt-20 bg-linear-to-r from-blue-600 to-purple-600 rounded-3xl p-12 text-center">
          <h2 className="text-4xl font-bold text-white mb-6">
            Never Miss an Update
          </h2>
          <p className="text-xl text-blue-100 mb-10 max-w-2xl mx-auto">
            Subscribe to our newsletter and get the latest articles, tutorials, and news delivered to your inbox.
          </p>
          <form className="max-w-md mx-auto flex gap-4">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-6 py-3 rounded-full border-2 border-white/30 bg-white/10 text-white placeholder-white/60 focus:outline-none focus:border-white"
            />
            <button
              type="submit"
              className="px-8 py-3 bg-white text-blue-600 rounded-full font-semibold hover:shadow-2xl transition-all duration-300"
            >
              Subscribe
            </button>
          </form>
          <p className="text-blue-200/80 text-sm mt-4">
            No spam, ever. Unsubscribe anytime.
          </p>
        </div>
      </div>
    </div>
  );
}