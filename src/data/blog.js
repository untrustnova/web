const authorImages = {
  "Muhammad Harris Maulana Saputra": "https://github.com/rhazelina.png",
  "Diandra Anursa": "https://github.com/AndraZero121.png",
  "Ernesto Yoofi": "https://github.com/ernestoyoofi.png",
};

const rawBlogPosts = [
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
    featured: true,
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
    featured: true,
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
    featured: false,
    relatedPosts: [1, 2],
  },
];

export const blogPosts = rawBlogPosts.map((post) => ({
  ...post,
  authorImage:
    authorImages[post.author] || "https://github.com/witthayanuraks.png",
}));

export const latestBlogs = blogPosts.slice(0, 3);
