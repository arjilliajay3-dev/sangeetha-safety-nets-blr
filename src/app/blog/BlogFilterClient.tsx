"use client";

import Link from "next/link";
import { Clock, ArrowRight } from "lucide-react";
import { BlogArticle } from "@/utils/blogData";

interface BlogFilterClientProps {
  initialPosts: BlogArticle[];
}

export default function BlogFilterClient({ initialPosts }: BlogFilterClientProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {initialPosts.map((post) => (
        <article
          key={post.slug}
          className="bg-white rounded-2xl border border-[#E5E3DC] p-6 sm:p-7 flex flex-col justify-between hover:border-[#0F3D3E] transition-colors"
        >
          <div>
            <div className="flex items-center justify-between text-xs font-semibold text-[#5C6668] mb-3">
              <span className="text-[#0F3D3E] font-bold">{post.categoryLabel}</span>
              <span className="inline-flex items-center gap-1">
                <Clock className="w-3.5 h-3.5" />
                <span>{post.readingTime}</span>
              </span>
            </div>
            <h2 className="text-xl font-bold text-[#182022] mb-2">{post.title}</h2>
            <p className="text-sm text-[#3D4648] leading-relaxed mb-5">{post.summary}</p>
          </div>

          <Link
            href={`/blog/${post.slug}`}
            className="inline-flex items-center justify-between text-sm font-bold text-[#0F3D3E] hover:underline pt-4 border-t border-[#E5E3DC]"
          >
            <span>Read article</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </article>
      ))}
    </div>
  );
}
