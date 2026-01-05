"use client";

import { CalendarIcon, UserIcon, ClockIcon, TagIcon, ArrowLeftIcon, Share2Icon, BookmarkIcon, MessageSquareIcon, Facebook, Twitter, Linkedin, Copy } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useState, Suspense, lazy } from "react";
import ErrorBoundary from "./ErrorBoundary";

// Lazy load MDX components
const MDXContent = lazy(() => import('./MDXContent'));

// Mock blog data fetch from API or CMS
const blogPosts = [
  {
    id: 1,
    slug: "getting-started-with-nextjs-14",
    title: "Getting Started with Next.js 14: A Comprehensive Guide",
    excerpt: "Learn the new features and best practices for building modern web applications with Next.js 14.",
    mdxContent: `
## Introduction to Next.js 14

Next.js 14 introduces several groundbreaking features that revolutionize how we build web applications. The most notable addition is the stable release of Server Actions, which allows you to execute server-side code directly from your React components.

## Key Features

### 1. Server Actions

Server Actions are asynchronous functions that run on the server. They can be called from Client Components, enabling you to perform server-side operations without creating API routes.

\`\`\`ts
// app/actions.ts
'use server'

export async function createPost(formData) {
  const title = formData.get('title')
  // Database operations here
}
\`\`\`

### 2. Improved Performance

Next.js 14 brings significant performance improvements, including faster builds and better optimization for both development and production environments.

## Getting Started

To create a new Next.js 14 project, run:

\`\`\`bash
npx create-next-app@latest my-app
\`\`\`

\`\`\`bash
cd my-app
\`\`\`

\`\`\`bash
npm run dev
\`\`\`

\`\`\`bash
bun dev / bun dev -- --host
\`\`\`

Follow the interactive setup to configure your project with TypeScript, Tailwind CSS, and ESLint.

## Best Practices

1. Use the App Router for new projects
2. Implement proper error boundaries
3. Optimize images with next/image
4. Utilize React Server Components when possible
5. Leverage Incremental Static Regeneration for dynamic content

## Conclusion

Next.js 14 marks a significant step forward in full-stack React development. With features like Server Actions and improved performance, it's never been easier to build scalable, performant web applications.
    `,
    author: "Aris Noer Cahya",
    authorRole: "Frontend Developer",
    authorBio: "Frontend specialist with 5+ years of experience building scalable web applications using React and Next.js.",
    date: "January 15, 2024",
    readTime: "8 min",
    category: "Web Development",
    tags: ["Next.js", "React", "TypeScript", "Tutorial", "Web Development"],
    image: "https://i.pinimg.com/736x/93/b0/15/93b01518f07351cf1efaa2f4cf26eaa1.jpg",
    relatedPosts: [2, 3]
  }
];

// Loading fallback component
function LoadingFallback() {
  return (
    <div className="animate-pulse space-y-4">
      <div className="h-4 bg-gray-200 rounded w-3/4"></div>
      <div className="h-4 bg-gray-200 rounded"></div>
      <div className="h-4 bg-gray-200 rounded w-5/6"></div>
    </div>
  );
}

// Error fallback component
function ErrorFallback({ error, resetErrorBoundary }) {
  return (
    <div className="p-4 border border-red-200 rounded-lg bg-red-50">
      <h3 className="text-lg font-semibold text-red-800 mb-2">Error Loading Content</h3>
      <p className="text-red-600 mb-4">{error.message}</p>
      <button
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
  
  const post = blogPosts.find(p => p.slug === params.slug);
  
  // internal 
  if (!post) {
    return (
 <div className="w-full h-[calc(100dvh-160px)] min-h-96 flex flex-col items-center justify-center p-4 py-3.5 (myFont.variable) font-sans text-center relative">
    <h2 className="text-3xl font-bold">Page Not Found!</h2>
    <p className="mt-3.5 max-w-lg text-center w-full">This page cannot be found, it may have been deleted or it no longer exists, try checking the url you visited again.</p>
    <div className="max-w-sm text-center">
      <div className="absolute pointer-events-none mt-[37px] -ml-[29px]">
        <img
          className="w-[150px] h-[150px]"
          src="/shiroko-up-lift.png"
          alt="Shiroko Lift Up"
        />
      </div>
      <Link className="bg-sky-600 text-white p-2 px-5.5 mt-4.5 inline-block z-10 rounded-md shadow-md" href="/blog">
        <p className="font-semibold px-3 text-white">Back To Home</p>
      </Link>
    </div>
  </div>
    );
  }

  const shareUrl = typeof window !== 'undefined' ? window.location.href : '';
  
  const handleShare = async (platform) => {
    const text = `${post.title} - Untrustnova`;
    const url = shareUrl;
    
    switch(platform) {
      case 'twitter':
        window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}`, '_blank');
        break;
      case 'facebook':
        window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`, '_blank');
        break;
      case 'linkedin':
        window.open(`https://www.linkedin.com/shareArticle?mini=true&url=${encodeURIComponent(url)}&title=${encodeURIComponent(text)}`, '_blank');
        break;
      case 'copy':
        try {
          await navigator.clipboard.writeText(url);
          setCopied(true);
          setTimeout(() => setCopied(false), 2000);
        } catch (err) {
          console.error('Failed to copy:', err);
        }
        break;
    }
  };

  const relatedPosts = blogPosts.filter(p => post.relatedPosts?.includes(p.id));

  return (
    <ErrorBoundary FallbackComponent={ErrorFallback}>
      <div className="py-20">
        <div className="max-w-4xl mx-auto px-6">
          {/* Back Button */}
          <div className="mb-8">
            <Link
              href="/blog"
              className="inline-flex items-center text-blue-600 hover:text-blue-700 font-medium"
            >
              <ArrowLeftIcon className="w-4 h-4 mr-2" />
              Back to Blog
            </Link>
          </div>

          {/* Article Header */}
          <div className="mb-12">
            <div className="inline-flex items-center px-3 py-1 rounded-full bg-blue-100 text-blue-600 text-sm font-medium mb-4">
              <TagIcon className="w-4 h-4 mr-1" />
              {post.category}
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              {post.title}
            </h1>
            <p className="text-xl text-gray-600 mb-8">{post.excerpt}</p>
            
            {/* Author and Meta Info */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 py-6 border-y border-gray-200">
              <div className="flex items-center">
                <div className="w-12 h-12 rounded-full mr-4">
                  <Image
                    src={`https://i.pinimg.com/736x/93/b0/15/93b01518f07351cf1efaa2f4cf26eaa1.jpg`}
                    alt={post.author}
                    width={48}
                    height={48}
                    className="rounded-full object-cover"
                  />
                </div>
                <div>
                  <div className="font-semibold text-gray-900">{post.author}</div>
                  <div className="text-sm text-gray-500">{post.authorRole}</div>
                </div>
              </div>
              
              <div className="flex items-center space-x-6 text-sm text-gray-500">
                <div className="flex items-center">
                  <CalendarIcon className="w-4 h-4 mr-2" />
                  {post.date}
                </div>
                <div className="flex items-center">
                  <ClockIcon className="w-4 h-4 mr-2" />
                  {post.readTime} read
                </div>
                <button className="flex items-center text-blue-600 hover:text-blue-700">
                  <BookmarkIcon className="w-4 h-4 mr-2" />
                  Save
                </button>
              </div>
            </div>
          </div>

          {/* Featured Image */}
          <div className="relative h-96 rounded-2xl overflow-hidden mb-12">
            <Image
              src={post.image}
              alt={post.title}
              fill
              className="object-cover"
              priority
            />
          </div>

          {/* Article Content with MDX */}
          <article className="prose prose-lg max-w-none mb-12">
            <MDXContentWrapper content={post.mdxContent} />
          </article>

          {/* Tags */}
          <div className="mb-12">
            <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-4">Tags</h3>
            <div className="flex flex-wrap gap-2">
              {post.tags.map((tag, idx) => (
                <Link
                  key={idx}
                  href={`/blog?tag=${tag.toLowerCase()}`}
                  className="px-3 py-1.5 bg-gray-100 text-gray-600 rounded-full text-sm hover:bg-gray-200 transition-colors"
                >
                  #{tag}
                </Link>
              ))}
            </div>
          </div>

          {/* Share Section */}
          <div className="mb-12 p-6 bg-gray-50 rounded-2xl">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  <Share2Icon className="w-5 h-5 inline mr-2" />
                  Share this article
                </h3>
                <p className="text-sm text-gray-600">
                  Help others discover this content
                </p>
              </div>
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => handleShare('twitter')}
                  className="p-2.5 bg-sky-100 text-sky-600 rounded-lg hover:bg-sky-200 transition-colors"
                  aria-label="Share on Twitter"
                >
                  <Twitter className="w-5 h-5" />
                </button>
                <button
                  onClick={() => handleShare('facebook')}
                  className="p-2.5 bg-blue-100 text-blue-600 rounded-lg hover:bg-blue-200 transition-colors"
                  aria-label="Share on Facebook"
                >
                  <Facebook className="w-5 h-5" />
                </button>
                <button
                  onClick={() => handleShare('linkedin')}
                  className="p-2.5 bg-blue-700/10 text-blue-700 rounded-lg hover:bg-blue-700/20 transition-colors"
                  aria-label="Share on LinkedIn"
                >
                  <Linkedin className="w-5 h-5" />
                </button>
                <button
                  onClick={() => handleShare('copy')}
                  className="p-2.5 bg-gray-100 text-gray-600 rounded-lg hover:bg-gray-200 transition-colors relative"
                  aria-label="Copy link"
                >
                  <Copy className="w-5 h-5" />
                  {copied && (
                    <span className="absolute -top-8 left-1/2 transform -translate-x-1/2 px-2 py-1 bg-gray-800 text-white text-xs rounded">
                      Copied!
                    </span>
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Author Bio */}
          <div className="mb-12 bg-linear-to-r from-blue-50 to-purple-50 rounded-2xl p-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">About the Author</h3>
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
              <div className="w-20 h-20 rounded-full bg-linear-to-r from-blue-500 to-purple-500 shrink-0"></div>
              <div>
                <h4 className="text-xl font-bold text-gray-900 mb-2">{post.author}</h4>
                <p className="text-gray-600 mb-4">{post.authorBio}</p>
                <div className="flex space-x-4">
                  <Link href="#" className="text-blue-600 hover:text-blue-700 text-sm font-medium">
                    View all articles →
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* Related Articles */}
          {relatedPosts.length > 0 && (
            <Suspense fallback={<LoadingFallback />}>
              <div className="mb-12">
                <h3 className="text-2xl font-bold text-gray-900 mb-8">Related Articles</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {relatedPosts.map((relatedPost) => (
                    <Link key={relatedPost.id} href={`/blog/${relatedPost.slug}`}>
                      <div className="group bg-white rounded-xl border border-gray-100 p-6 hover:shadow-lg transition-all duration-300">
                        <h4 className="text-lg font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors">
                          {relatedPost.title}
                        </h4>
                        <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                          {relatedPost.excerpt}
                        </p>
                        <div className="flex items-center text-sm text-gray-500">
                          <span className="px-2 py-1 bg-gray-100 rounded text-xs mr-3">
                            {relatedPost.category}
                          </span>
                          <ClockIcon className="w-3 h-3 mr-1" />
                          {relatedPost.readTime}
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </Suspense>
          )}

          <div className="mb-12">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-2xl font-bold text-gray-900">
                <MessageSquareIcon className="w-6 h-6 inline mr-2" />
                Discussion
              </h3>
              <button className="px-4 py-2 bg-linear-to-r from-blue-600 to-purple-600 text-white rounded-full text-sm font-medium hover:shadow-lg transition-all">
                Add Comment
              </button>
            </div>
            <div className="space-y-6">
              <div className="text-center py-12 border-2 border-dashed border-gray-200 rounded-2xl">
                <MessageSquareIcon className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <h4 className="text-lg font-semibold text-gray-900 mb-2">Start the conversation</h4>
                <p className="text-gray-600 mb-4">
                  Be the first to comment on this article
                </p>
                <button className="px-6 py-2.5 bg-linear-to-r from-blue-600 to-purple-600 text-white rounded-full font-medium hover:shadow-lg transition-all">
                  Leave a comment
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </ErrorBoundary>
  );
}