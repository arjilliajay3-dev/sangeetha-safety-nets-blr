import type { Metadata } from "next";
import Link from "next/link";
import { Home, Phone, Mail } from "lucide-react";
import { generateBreadcrumbSchema } from "@/utils/schema";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "Terms & Conditions | Sangeetha Safety Nets",
  description:
    "Terms and Conditions governing site visits, written quotations, 10-year warranty, and installations of Sangeetha Enterprises, Bengaluru.",
  alternates: {
    canonical: "https://sangeethasafetynets.in/terms-and-conditions",
  },
};

export default function TermsAndConditionsPage() {
  const breadcrumbLinks = [
    { name: "Home", item: "/" },
    { name: "Terms & Conditions", item: "/terms-and-conditions" },
  ];

  return (
    <div className="bg-[#FAF9F6] min-h-screen py-12">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(generateBreadcrumbSchema(breadcrumbLinks)) }}
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <nav className="flex items-center gap-2 text-xs font-semibold text-[#5C6668]" aria-label="Breadcrumb">
          <Link href="/" className="hover:text-[#0F3D3E] inline-flex items-center gap-1">
            <Home className="w-3.5 h-3.5" />
            <span>Home</span>
          </Link>
          <span>/</span>
          <span className="text-[#182022] font-bold">Terms &amp; Conditions</span>
        </nav>

        <div className="bg-white rounded-2xl border border-[#E5E3DC] p-6 sm:p-10 space-y-7 text-sm text-[#3D4648] leading-relaxed">
          <header className="border-b border-[#E5E3DC] pb-6 space-y-2">
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#182022]">
              Terms &amp; Conditions
            </h1>
            <p className="text-xs text-[#5C6668]">
              {siteConfig.legalEntity} ({siteConfig.name}), owned by {siteConfig.ownerName} &bull; {siteConfig.fullAddress}
            </p>
          </header>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-[#182022]">1. Site Inspection &amp; Written Quote</h2>
            <p>
              Site measurement visits and initial material sample inspections in our Bengaluru service areas are provided free of charge. Work begins only after you review and approve the written quote shared on site.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-[#182022]">2. Building Access &amp; Society Permissions</h2>
            <p>
              Customers are responsible for arranging apartment association / RWA permissions where required, confirming facade colour preferences if applicable, and providing safe access to the balcony, window, or ceiling areas during installation.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-[#182022]">3. Safety &amp; Product Use Limits</h2>
            <p>
              Safety nets and invisible grills act as supplementary physical barriers and do not replace adult supervision of young children or pets. Please review the limitations stated on each service page before ordering.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-[#182022]">4. Related Policies</h2>
            <p>
              Please also review our{" "}
              <Link href="/warranty" className="text-[#0F3D3E] font-semibold underline">
                10 Years Warranty &amp; Service Terms
              </Link>
              ,{" "}
              <Link href="/refund-policy" className="text-[#0F3D3E] font-semibold underline">
                Cancellation &amp; Refund Policy
              </Link>
              , and{" "}
              <Link href="/privacy-policy" className="text-[#0F3D3E] font-semibold underline">
                Privacy Policy
              </Link>
              .
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-[#182022]">5. Jurisdiction &amp; Contact</h2>
            <p>
              These terms are governed by the laws of India and subject to courts having jurisdiction in Bengaluru, Karnataka.
            </p>
            <div className="flex flex-wrap gap-5 pt-2">
              <a href={siteConfig.phoneTel} className="inline-flex items-center gap-2 font-bold text-[#0F3D3E] hover:underline">
                <Phone className="w-4 h-4" />
                <span>{siteConfig.phoneDisplay}</span>
              </a>
              <a href={`mailto:${siteConfig.email}`} className="inline-flex items-center gap-2 font-bold text-[#0F3D3E] hover:underline">
                <Mail className="w-4 h-4" />
                <span>{siteConfig.email}</span>
              </a>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
