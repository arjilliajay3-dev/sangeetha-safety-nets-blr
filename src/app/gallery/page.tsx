import type { Metadata } from "next";
import Link from "next/link";
import { Home } from "lucide-react";
import GalleryFilterClient from "./GalleryFilterClient";
import { generateBreadcrumbSchema } from "@/utils/schema";
import ContactForm from "@/components/forms/ContactForm";

export const metadata: Metadata = {
  title: "Installation Photo Gallery | Sangeetha Safety Nets",
  description:
    "Browse 18 installation & workshop photographs of balcony safety nets, child & pet nets, pigeon nets, invisible grills, and ceiling cloth hangers in Bengaluru.",
  alternates: {
    canonical: "https://sangeethasafetynets.in/gallery",
  },
};

export default function GalleryPage() {
  const breadcrumbLinks = [
    { name: "Home", item: "/" },
    { name: "Gallery", item: "/gallery" },
  ];

  return (
    <div className="bg-[#FAF9F6] min-h-screen py-12">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(generateBreadcrumbSchema(breadcrumbLinks)) }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <nav className="flex items-center gap-2 text-xs font-semibold text-[#5C6668]" aria-label="Breadcrumb">
          <Link href="/" className="hover:text-[#0F3D3E] inline-flex items-center gap-1">
            <Home className="w-3.5 h-3.5" />
            <span>Home</span>
          </Link>
          <span>/</span>
          <span className="text-[#182022] font-bold">Gallery</span>
        </nav>

        <header className="space-y-3 max-w-3xl">
          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#182022]">
            Bengaluru Installation &amp; Workshop Photo Gallery
          </h1>
          <p className="text-base text-[#3D4648] leading-relaxed">
            Inspect completed residential installations of safety nets, invisible grills, overhead cloth hangers, and workshop cable/track stock. Click any photo to view full screen.
          </p>
        </header>

        <GalleryFilterClient />

        <ContactForm />
      </div>
    </div>
  );
}
