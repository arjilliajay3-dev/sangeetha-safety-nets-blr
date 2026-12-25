import type { Metadata } from "next";
import Link from "next/link";
import { Home } from "lucide-react";
import BlogFilterClient from "./BlogFilterClient";
import { generateBreadcrumbSchema } from "@/utils/schema";
import { blogList } from "@/utils/blogData";

export const metadata: Metadata = {
  title: "Homeowner Guides & Blog | Sangeetha Safety Nets",
  description:
    "Plain-English guides on choosing balcony safety nets, comparing nets vs invisible grills, and preparing for measurement in Bengaluru.",
  alternates: {
    canonical: "https://sangeethasafetynets.in/blog",
  },
};

export default function BlogPage() {
  const breadcrumbLinks = [
    { name: "Home", item: "/" },
    { name: "Blog", item: "/blog" },
  ];

  return (
    <div className="bg-[#FAF9F6] min-h-screen py-12">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(generateBreadcrumbSchema(breadcrumbLinks)) }}
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <nav className="flex items-center gap-2 text-xs font-semibold text-[#5C6668]" aria-label="Breadcrumb">
          <Link href="/" className="hover:text-[#0F3D3E] inline-flex items-center gap-1">
            <Home className="w-3.5 h-3.5" />
            <span>Home</span>
          </Link>
          <span>/</span>
          <span className="text-[#182022] font-bold">Blog</span>
        </nav>

        <header className="space-y-3 max-w-3xl">
          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#182022]">
            Practical Homeowner Guides
          </h1>
          <p className="text-base text-[#3D4648] leading-relaxed">
            Clear articles to help Bengaluru apartment residents compare options, check society requirements, and prepare balconies before installation.
          </p>
        </header>

        <BlogFilterClient initialPosts={blogList} />
      </div>
    </div>
  );
}
