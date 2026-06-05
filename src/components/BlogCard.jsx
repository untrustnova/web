import { CalendarIcon, ClockIcon, UserIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function BlogCard({ post, variant = "default" }) {
  if (variant === "compact") {
    return (
      <Link href={`/blog/${post.slug}`} className="group block">
        <div className="flex gap-4 p-4 rounded-xl hover:bg-gray-50 transition-colors">
          <div className="shrink-0 w-20 h-20 relative rounded-lg overflow-hidden">
            <Image
              src={post.image}
              alt={post.title}
              fill
              className="object-cover group-hover:scale-105 transition-transform"
            />
          </div>
          <div>
            <h3 className="font-semibold text-gray-900 group-hover:text-blue-600 transition-colors line-clamp-2">
              {post.title}
            </h3>
            <div className="flex items-center text-sm text-gray-500 mt-2">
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
      <div className="bg-white rounded-xl border border-gray-100 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300">
        <div className="relative h-48 overflow-hidden">
          <Image
            src={post.image}
            alt={post.title}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute top-4 left-4">
            <span className="px-2 py-1 bg-white/90 backdrop-blur-sm text-gray-700 rounded text-xs font-medium">
              {post.category}
            </span>
          </div>
        </div>
        <div className="p-6">
          <h3 className="text-lg font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors line-clamp-2">
            {post.title}
          </h3>
          <p className="text-gray-600 text-sm mb-4 line-clamp-2">
            {post.excerpt}
          </p>
          <div className="flex items-center justify-between text-sm text-gray-500">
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
