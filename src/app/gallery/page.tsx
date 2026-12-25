import type { Metadata } from "next";
import Link from "next/link";
import { Home } from "lucide-react";
import GalleryFilterClient from "./GalleryFilterClient";
import { generateBreadcrumbSchema } from "@/utils/schema";
import ContactForm from "@/components/forms/ContactForm";

export const metadata: Metadata = {
  title: "Installation Gallery & Diagrams | Sangeetha Safety Nets",
  description:
    "Installation diagrams and material layout overviews for safety nets, invisible grills, and ceiling cloth hangers by Sangeetha Safety Nets, Bengaluru.",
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

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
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
            Installation Layouts &amp; Visual Guide
          </h1>
          <p className="text-base text-[#3D4648] leading-relaxed">
            Review structural layout diagrams for each installation category below. During your free site measurement visit, our technician brings real physical twine, cable, and rod samples so you can inspect material finish in person.
          </p>
        </header>

        <GalleryFilterClient />

        <ContactForm />
      </div>
    </div>
  );
}
