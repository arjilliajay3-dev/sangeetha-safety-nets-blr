import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { Home, Clock, ArrowLeft, ArrowRight } from "lucide-react";
import { blogData } from "@/utils/blogData";
import { generateBreadcrumbSchema, generateArticleSchema } from "@/utils/schema";
import ContactForm from "@/components/forms/ContactForm";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = blogData[slug];

  if (!post) {
    return { title: "Article Not Found | Sangeetha Safety Nets" };
  }

  return {
    title: `${post.title} | Sangeetha Safety Nets`,
    description: post.summary,
    alternates: {
      canonical: `https://sangeethasafetynets.in/blog/${slug}`,
    },
    openGraph: {
      title: post.title,
      description: post.summary,
      images: [{ url: post.image, width: 1200, height: 630, alt: post.imageAlt }],
      type: "article",
    },
  };
}

export async function generateStaticParams() {
  return Object.keys(blogData).map((slug) => ({ slug }));
}

export default async function BlogDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const post = blogData[slug];

  if (!post) {
    notFound();
  }

  const breadcrumbLinks = [
    { name: "Home", item: "/" },
    { name: "Blog", item: "/blog" },
    { name: post.title, item: `/blog/${post.slug}` },
  ];

  return (
    <div className="bg-[#FAF9F6] min-h-screen py-12">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(generateBreadcrumbSchema(breadcrumbLinks)) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            generateArticleSchema(post.title, post.summary, post.publishedAt, post.slug)
          ),
        }}
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <nav className="flex items-center gap-2 text-xs font-semibold text-[#5C6668]" aria-label="Breadcrumb">
          <Link href="/" className="hover:text-[#0F3D3E] inline-flex items-center gap-1">
            <Home className="w-3.5 h-3.5" />
            <span>Home</span>
          </Link>
          <span>/</span>
          <Link href="/blog" className="hover:text-[#0F3D3E]">
            Blog
          </Link>
          <span>/</span>
          <span className="text-[#182022] font-bold truncate max-w-[200px]">{post.categoryLabel}</span>
        </nav>

        <article className="bg-white rounded-2xl border border-[#E5E3DC] overflow-hidden">
          <div className="relative aspect-[16/9] w-full bg-[#FAF9F6] border-b border-[#E5E3DC]">
            <Image
              src={post.image}
              alt={post.imageAlt}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 896px"
              className="object-cover"
            />
          </div>

          <div className="p-6 sm:p-10 space-y-8">
            <header className="space-y-3 border-b border-[#E5E3DC] pb-6">
              <div className="flex items-center gap-4 text-xs font-semibold text-[#5C6668]">
                <span className="text-[#0F3D3E] font-bold">{post.categoryLabel}</span>
                <span className="inline-flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" />
                  <span>{post.readingTime}</span>
                </span>
                <span>Published: {post.publishedAt}</span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-[#182022] leading-snug">
                {post.title}
              </h1>
              <p className="text-base text-[#3D4648] leading-relaxed">{post.introduction}</p>
            </header>

            <div className="space-y-7">
              {post.sections.map((section, idx) => (
                <section key={idx} className="space-y-2.5">
                  <h2 className="text-xl font-bold text-[#182022]">{section.heading}</h2>
                  {section.paragraphs.map((p, pIdx) => (
                    <p key={pIdx} className="text-sm sm:text-base text-[#3D4648] leading-relaxed">
                      {p}
                    </p>
                  ))}
                </section>
              ))}
            </div>

            <footer className="pt-6 border-t border-[#E5E3DC] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <Link
                href="/blog"
                className="inline-flex items-center gap-2 text-sm font-bold text-[#5C6668] hover:text-[#182022]"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Back to all guides</span>
              </Link>
              <Link
                href={`/services/${post.relatedServiceSlug}`}
                className="inline-flex items-center gap-2 text-sm font-bold text-[#0F3D3E] hover:underline"
              >
                <span>Explore {post.relatedServiceName}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </footer>
          </div>
        </article>

        <ContactForm defaultService={post.relatedServiceSlug} />
      </div>
    </div>
  );
}
