"use client";

import Link from "next/link";
import Image from "next/image";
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
          className="bg-white rounded-2xl border border-[#E5E3DC] overflow-hidden flex flex-col justify-between hover:border-[#0F3D3E] transition-colors group"
        >
          <div>
            <div className="relative aspect-[16/9] w-full bg-[#FAF9F6] border-b border-[#E5E3DC] overflow-hidden">
              <Image
                src={post.image}
                alt={post.imageAlt}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover transition-transform duration-500 group-hover:scale-103"
              />
            </div>
            <div className="p-6 sm:p-7 pb-3">
              <div className="flex items-center justify-between text-xs font-semibold text-[#5C6668] mb-3">
                <span className="text-[#0F3D3E] font-bold">{post.categoryLabel}</span>
                <span className="inline-flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" />
                  <span>{post.readingTime}</span>
                </span>
              </div>
              <h2 className="text-xl font-bold text-[#182022] mb-2">{post.title}</h2>
              <p className="text-sm text-[#3D4648] leading-relaxed">{post.summary}</p>
            </div>
          </div>

          <div className="px-6 sm:px-7 pb-6 pt-3">
            <Link
              href={`/blog/${post.slug}`}
              className="inline-flex items-center justify-between text-sm font-bold text-[#0F3D3E] hover:underline pt-3 border-t border-[#E5E3DC] w-full"
            >
              <span>Read article</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </article>
      ))}
    </div>
  );
}
