"use client";

import { IconBrandLinkedin, IconBrandTwitter } from "@tabler/icons-react";
import {
  ArrowLeftIcon,
  CalendarIcon,
  ClockIcon,
  Copy,
  MessageSquareIcon,
  Share2Icon,
  TagIcon,
} from "lucide-react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { lazy, Suspense, useState } from "react";
import ErrorBoundary from "./ErrorBoundary";

// Lazy load MDX components
const MDXContent = lazy(() => import("./MDXContent"));

// Mock blog data
const blogPosts = [
  {
    id: 1,
    slug: "getting-started-with-nextjs-14",
    title: "Getting Started with Next.js: Core Optimization Patterns",
    excerpt:
      "Learn how to structure codebases and manage server-side components using modern web framework parameters.",
    mdxContent: `
## Introduction to Next.js Optimization

Next.js introduces powerful server-side paradigms that revolutionize how we build web applications. By separating Server and Client Components, developers can achieve high-performance applications with minimal initial JavaScript bundles.

## Key Performance Techniques

### 1. Server Actions

Server Actions are asynchronous functions executed on the server. They enable secure mutations and data fetches directly inside form submissions without the need to define API endpoints.

\`\`\`ts
// app/actions.ts
'use server'

export async function createPost(formData) {
  const title = formData.get('title')
  // Secure database insert here
}
\`\`\`

### 2. Built-in Optimizations

Next.js handles automatic image optimization, layout shift prevention, and font self-hosting natively, ensuring that core web vitals remain stable.

## Getting Started

To initialize a Next.js environment:

\`\`\`bash
bun create next-app --typescript
cd my-app
bun dev
\`\`\`

Follow the command line settings to configure routing, styles, and linter settings.

## Best Practices

1. Keep database queries inside Server Components.
2. Minimize client wrappers to keep JS bundles small.
3. Utilize responsive images with next/image.
4. Implement error boundaries and Suspense fallbacks.
    `,
    author: "Muhammad Harris Maulana Saputra",
    authorRole: "Frontend Project Manager & Developer",
    authorBio:
      "Frontend developer specializing in building optimized interfaces with React and Next.js.",
    date: "May 15, 2026",
    readTime: "8 min",
    category: "Web Development",
    tags: ["Next.js", "React", "TypeScript", "Performance"],
    image:
      "https://images.unsplash.com/photo-1551650975-87deedd944c3?w=800&h=500&fit=crop",
    relatedPosts: [2, 3],
  },
  {
    id: 2,
    slug: "golang-microservices-architecture",
    title: "Building Reliable Microservices and Server Routing",
    excerpt:
      "A technical walkthrough on designing backend architectures with Go and secure server configurations.",
    mdxContent: `
## Backend Architectures in Go

Go is an excellent choice for microservices due to its speed, lightweight runtime, and concurrency primitives (goroutines).

## Implementing REST Handlers

A minimal HTTP server in Go:

\`\`\`go
package main

import (
    "fmt"
    "net/http"
)

func main() {
    http.HandleFunc("/api/v1", func(w http.ResponseWriter, r *http.Request) {
        fmt.Fprintf(w, "Novarsity API Endpoint Active")
    })
    http.ListenAndServe(":8080", nil)
}
\`\`\`
    `,
    author: "Diandra Anursa",
    authorRole: "Backend & Systems Developer",
    authorBio:
      "Backend developer specialized in writing high-concurrency services and database structures.",
    date: "May 10, 2026",
    readTime: "10 min",
    category: "Backend",
    tags: ["Golang", "Microservices", "API", "Architecture"],
    image:
      "https://images.unsplash.com/photo-1627398242454-45a1465c2479?w=800&h=500&fit=crop",
    relatedPosts: [1, 3],
  },
  {
    id: 3,
    slug: "modern-web-security-practices",
    title: "Essential Security Protocols for Client-Server Integrity",
    excerpt:
      "Critical security layers and encryption audits to safeguard user data and database transactions.",
    mdxContent: `
## Web Security Operations

Web applications must be hardened against standard vulnerability vectors. Ensure correct header security settings and audit network requests frequently.
    `,
    author: "Ernesto Yoofi",
    authorRole: "Fullstack Developer & Network Architect",
    authorBio:
      "Fullstack engineer handling routing configurations and security audits.",
    date: "April 20, 2026",
    readTime: "7 min",
    category: "Security",
    tags: ["Security", "SSL", "System Admin"],
    image:
      "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=800&h=500&fit=crop",
    relatedPosts: [1, 2],
  },
];

// Loading fallback component
function LoadingFallback() {
  return (
    <div className="animate-pulse space-y-4 font-sans">
      <div className="h-4 bg-gray-200 rounded w-3/4"></div>
      <div className="h-4 bg-gray-200 rounded"></div>
      <div className="h-4 bg-gray-200 rounded w-5/6"></div>
    </div>
  );
}

// Error fallback component
function ErrorFallback({ error, resetErrorBoundary }) {
  return (
    <div className="p-4 border border-red-200 rounded-lg bg-red-50 font-sans">
      <h3 className="text-lg font-semibold text-red-800 mb-2">
        Error Loading Content
      </h3>
      <p className="text-red-600 mb-4">{error.message}</p>
      <button
        type="button"
        onClick={resetErrorBoundary}
        className="px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700"
      >
        Try Again
      </button>
    </div>
  );
}

// MDX content wrapper component
function MDXContentWrapper({ content }) {
  return (
    <ErrorBoundary FallbackComponent={ErrorFallback}>
      <Suspense fallback={<LoadingFallback />}>
        <MDXContent content={content} />
      </Suspense>
    </ErrorBoundary>
  );
}

export default function BlogPostPage() {
  const params = useParams();
  const [copied, setCopied] = useState(false);

  const post = blogPosts.find((p) => p.slug === params.slug);

  if (!post) {
    return (
      <div className="w-full h-[60vh] flex flex-col items-center justify-center p-6 text-center font-sans">
        <h2 className="text-2xl font-bold text-brand-black">
          Article Not Found
        </h2>
        <p className="mt-2 text-sm text-gray-500 max-w-sm">
          The article you are trying to view does not exist or has been removed.
        </p>
        <Link
          className="mt-6 px-6 py-2.5 bg-primary text-white text-xs font-semibold rounded-full hover:bg-primary-hover transition-colors shadow-sm"
          href="/blog"
        >
          Back to Blog
        </Link>
      </div>
    );
  }

  const shareUrl = typeof window !== "undefined" ? window.location.href : "";

  const handleShare = async (platform) => {
    const text = `${post.title} - Novarsity`;
    const url = shareUrl;

    switch (platform) {
      case "twitter":
        window.open(
          `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}`,
          "_blank",
        );
        break;
      case "facebook":
        window.open(
          `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`,
          "_blank",
        );
        break;
      case "linkedin":
        window.open(
          `https://www.linkedin.com/shareArticle?mini=true&url=${encodeURIComponent(url)}&title=${encodeURIComponent(text)}`,
          "_blank",
        );
        break;
      case "copy":
        try {
          await navigator.clipboard.writeText(url);
          setCopied(true);
          setTimeout(() => setCopied(false), 2000);
        } catch (err) {
          console.error("Failed to copy:", err);
        }
        break;
    }
  };

  const relatedPosts = blogPosts.filter((p) =>
    post.relatedPosts?.includes(p.id),
  );

  return (
    <ErrorBoundary FallbackComponent={ErrorFallback}>
      <div className="py-20 bg-background relative">
        <div className="absolute inset-0 image-dot opacity-[0.12] -z-10"></div>

        <div className="max-w-4xl mx-auto px-6">
          {/* Back Button */}
          <div className="mb-8">
            <Link
              href="/blog"
              className="inline-flex items-center text-xs font-semibold text-primary hover:text-primary-hover"
            >
              <ArrowLeftIcon className="w-3.5 h-3.5 mr-1.5" />
              <span>Back to Blog</span>
            </Link>
          </div>

          {/* Article Header */}
          <div className="mb-12 space-y-6">
            <div className="inline-flex items-center px-2.5 py-0.5 bg-primary/5 border border-primary/10 text-primary text-[10px] font-bold uppercase tracking-wider rounded">
              <TagIcon className="w-3 h-3 mr-1" />
              <span>{post.category}</span>
            </div>
            <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-brand-black leading-tight">
              {post.title}
            </h1>
            <p className="text-base sm:text-lg text-gray-500 font-sans leading-relaxed">
              {post.excerpt}
            </p>

            {/* Author and Meta Info */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 py-5 border-y border-brand-border/60">
              <div className="flex items-center">
                <div className="w-10 h-10 rounded-full bg-brand-gray border border-brand-border/60 overflow-hidden shrink-0 mr-3">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="https://github.com/witthayanuraks.png"
                    alt={post.author}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <div className="text-sm font-bold text-brand-black">
                    {post.author}
                  </div>
                  <div className="text-[11px] text-gray-400 font-sans">
                    {post.authorRole}
                  </div>
                </div>
              </div>

              <div className="flex items-center space-x-5 text-xs text-gray-400 font-sans">
                <div className="flex items-center">
                  <CalendarIcon className="w-3.5 h-3.5 mr-1" />
                  <span>{post.date}</span>
                </div>
                <div className="flex items-center">
                  <ClockIcon className="w-3.5 h-3.5 mr-1" />
                  <span>{post.readTime} read</span>
                </div>
              </div>
            </div>
          </div>

          {/* Featured Image */}
          <div className="relative h-64 sm:h-96 rounded-xl overflow-hidden mb-12 border border-brand-border/60 bg-brand-gray">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={post.image}
              alt={post.title}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Article Content with MDX */}
          <article className="prose prose-blue max-w-none mb-12 font-sans text-gray-600 prose-sm sm:prose-base leading-relaxed">
            <MDXContentWrapper content={post.mdxContent} />
          </article>

          {/* Share Section */}
          <div className="mb-12 p-6 bg-brand-gray/40 border border-brand-border/60 rounded-xl">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h3 className="text-sm font-bold text-brand-black font-heading flex items-center">
                  <Share2Icon className="w-4 h-4 mr-2 text-gray-400" />
                  <span>Share this article</span>
                </h3>
                <p className="text-xs text-gray-400 font-sans mt-0.5">
                  Recommend these technical insights to your network
                </p>
              </div>
              <div className="flex items-center space-x-2">
                <button
                  type="button"
                  onClick={() => handleShare("twitter")}
                  className="p-2 bg-brand-gray border border-brand-border/60 text-gray-600 rounded-full hover:bg-primary hover:text-white hover:border-primary transition-colors duration-150"
                  aria-label="Share on Twitter"
                >
                  <IconBrandTwitter className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => handleShare("linkedin")}
                  className="p-2 bg-brand-gray border border-brand-border/60 text-gray-600 rounded-full hover:bg-primary hover:text-white hover:border-primary transition-colors duration-150"
                  aria-label="Share on LinkedIn"
                >
                  <IconBrandLinkedin className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => handleShare("copy")}
                  className="p-2 bg-brand-gray border border-brand-border/60 text-gray-600 rounded-full hover:bg-brand-black hover:text-white hover:border-brand-black transition-colors duration-150 relative"
                  aria-label="Copy link"
                >
                  <Copy className="w-4 h-4" />
                  {copied && (
                    <span className="absolute -top-8 left-1/2 transform -translate-x-1/2 px-2 py-1 bg-brand-black text-white text-[10px] rounded">
                      Copied!
                    </span>
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Author Bio */}
          <div className="mb-12 bg-brand-gray border border-brand-border/80 rounded-xl p-6 sm:p-8">
            <h3 className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-4 font-heading">
              About the Author
            </h3>
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
              <div className="w-12 h-12 rounded-full overflow-hidden bg-white border border-brand-border shrink-0">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="https://github.com/witthayanuraks.png"
                  alt={post.author}
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <h4 className="text-base font-bold text-brand-black">
                  {post.author}
                </h4>
                <p className="text-sm text-gray-500 font-sans mt-1">
                  {post.authorBio}
                </p>
              </div>
            </div>
          </div>

          {/* Related Articles */}
          {post.tags && post.tags.length > 0 && (
            <div className="mb-12">
              <h3 className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-6 font-heading">
                Tags
              </h3>
              <div className="flex flex-wrap gap-2">
                {post.tags.map((tag) => (
                  <Link
                    key={tag}
                    href={`/blog?tag=${tag.toLowerCase()}`}
                    className="px-3 py-1.5 bg-brand-gray dark:bg-brand-gray/60 border border-brand-border text-foreground/70 rounded-full text-xs font-semibold hover:bg-primary/10 hover:text-primary hover:border-primary/30 transition-colors"
                  >
                    {tag}
                  </Link>
                ))}
              </div>
            </div>
          )}

          {relatedPosts.length > 0 && (
            <div className="mb-12">
              <h3 className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-6 font-heading">
                Related Articles
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {relatedPosts.map((relatedPost) => (
                  <Link
                    key={relatedPost.id}
                    href={`/blog/${relatedPost.slug}`}
                    className="group block"
                  >
                    <div className="bg-white rounded-xl border border-brand-border p-5 hover:border-primary/50 hover:shadow-xl transition-all duration-300 h-full flex flex-col justify-between">
                      <div className="space-y-2">
                        <h4 className="text-sm font-bold text-brand-black group-hover:text-primary transition-colors line-clamp-2">
                          {relatedPost.title}
                        </h4>
                        <p className="text-xs text-gray-500 font-sans line-clamp-2 leading-relaxed">
                          {relatedPost.excerpt}
                        </p>
                      </div>
                      <div className="flex items-center text-[10px] text-gray-400 font-sans pt-4 mt-4 border-t border-brand-border/60">
                        <span className="px-2 py-0.5 bg-brand-gray border border-brand-border/60 rounded text-[9px] font-bold uppercase tracking-wider mr-3">
                          {relatedPost.category}
                        </span>
                        <ClockIcon className="w-3 h-3 mr-1" />
                        <span>{relatedPost.readTime}</span>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}

          {/* Discussion */}
          <div>
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-bold text-brand-black font-heading flex items-center">
                <MessageSquareIcon className="w-4 h-4 mr-2 text-gray-400" />
                <span>Discussion</span>
              </h3>
            </div>
            <div className="text-center py-10 border border-dashed border-brand-border rounded-xl">
              <MessageSquareIcon className="w-8 h-8 text-gray-300 mx-auto mb-3" />
              <h4 className="text-sm font-bold text-brand-black">
                Start the conversation
              </h4>
              <p className="text-xs text-gray-400 font-sans mt-1">
                Be the first to comment on this article.
              </p>
            </div>
          </div>
        </div>
      </div>
    </ErrorBoundary>
  );
}
