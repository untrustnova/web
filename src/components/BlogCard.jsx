import { CalendarIcon, ClockIcon, UserIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function BlogCard({ post, variant = "default" }) {
  if (variant === "compact") {
    return (
      <Link href={`/blog/${post.slug}`} className="group block">
        <div className="flex gap-4 p-4 rounded-xl hover:bg-gray-50 dark:hover:bg-brand-gray/40 transition-colors">
          <div className="shrink-0 w-20 h-20 relative rounded-lg overflow-hidden">
            <Image
              src={post.image}
              alt={post.title}
              fill
              className="object-cover group-hover:scale-105 transition-transform"
              sizes="80px"
            />
          </div>
          <div>
            <h3 className="font-semibold text-gray-900 dark:text-white group-hover:text-blue-600 transition-colors line-clamp-2">
              {post.title}
            </h3>
            <div className="flex items-center text-sm text-gray-500 dark:text-gray-400 mt-2">
              <CalendarIcon className="w-3 h-3 mr-1" />
              {post.date}
            </div>
          </div>
        </div>
      </Link>
    );
  }

  return (
    <Link href={`/blog/${post.slug}`} className="group block">
      <div className="bg-white dark:bg-brand-gray/40 rounded-xl border border-gray-100 dark:border-brand-border overflow-hidden shadow-sm hover:border-[var(--color-accent)] transition-[border-color] duration-[180ms]">
        <div className="relative h-48 overflow-hidden">
          <Image
            src={post.image}
            alt={post.title}
            fill
            className="object-cover transition-transform duration-500"
            sizes="(max-width: 768px) 100vw, 33vw"
          />
          <div className="absolute top-4 left-4">
            <span className="px-2 py-1 bg-white/90 dark:bg-[#111622]/90 text-gray-700 dark:text-white rounded text-xs font-medium">
              {post.category}
            </span>
          </div>
        </div>
        <div className="p-6">
          <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-3 group-hover:text-blue-600 transition-colors line-clamp-2">
            {post.title}
          </h3>
          <p className="text-gray-600 dark:text-gray-300 text-sm mb-4 line-clamp-2">
            {post.excerpt}
          </p>
          <div className="flex items-center justify-between text-sm text-gray-500 dark:text-gray-400">
            <div className="flex items-center">
              <UserIcon className="w-3 h-3 mr-1" />
              {post.author}
            </div>
            <div className="flex items-center">
              <ClockIcon className="w-3 h-3 mr-1" />
              {post.readTime}
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}
