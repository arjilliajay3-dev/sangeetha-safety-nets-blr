import { Metadata } from "next";
import Link from "next/link";
import { Home, Phone, Mail } from "lucide-react";
import { generateBreadcrumbSchema } from "@/utils/schema";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "Cancellation & Refund Policy | Sangeetha Safety Nets",
  description:
    "Cancellation and service terms for site visits, custom-cut netting orders, and installations by Sangeetha Enterprises, Bengaluru.",
  alternates: {
    canonical: "https://sangeethasafetynets.in/refund-policy",
  },
};

export default function RefundPolicyPage() {
  const breadcrumbLinks = [
    { name: "Home", item: "/" },
    { name: "Cancellation & Refund Policy", item: "/refund-policy" },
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
          <span className="text-[#182022] font-bold">Cancellation &amp; Refund Policy</span>
        </nav>

        <div className="bg-white rounded-2xl border border-[#E5E3DC] p-6 sm:p-10 space-y-8">
          <header className="border-b border-[#E5E3DC] pb-6 space-y-2">
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#182022]">
              Cancellation &amp; Refund Policy
            </h1>
            <p className="text-sm text-[#3D4648]">
              {siteConfig.legalEntity} ({siteConfig.name}) &bull; {siteConfig.fullAddress}
            </p>
          </header>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-[#182022]">1. Cancelling a Site Measurement Visit</h2>
            <p className="text-sm text-[#3D4648] leading-relaxed">
              Site visits and opening measurements are free. You may reschedule or cancel a scheduled measurement visit at any time prior to technician arrival by calling{" "}
              <a href={siteConfig.phoneTel} className="text-[#0F3D3E] font-semibold hover:underline">
                {siteConfig.phoneDisplay}
              </a>
              .
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-[#182022]">2. Before Custom Cutting &amp; Installation</h2>
            <p className="text-sm text-[#3D4648] leading-relaxed">
              No work begins until you approve the written quotation shared after measurement. If you wish to cancel or change your scheduled installation prior to custom cutting of netting or tracks, notify us on{" "}
              <a href={siteConfig.phoneTel} className="text-[#0F3D3E] font-semibold hover:underline">
                {siteConfig.phoneDisplay}
              </a>{" "}
              and any agreed deposit prior to material cutting is returned per the written work sheet.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-[#182022]">3. Completed Installations &amp; Service Support</h2>
            <p className="text-sm text-[#3D4648] leading-relaxed">
              Safety nets, invisible grill cables, and aluminium track lengths are cut specifically to your balcony or window dimensions. Once installation is completed and walked through during handover, corrective adjustments or material issues are handled under our{" "}
              <Link href="/warranty" className="text-[#0F3D3E] font-semibold underline">
                10 Years Warranty &amp; Service Terms
              </Link>
              .
            </p>
          </section>

          <section className="bg-[#FAF9F6] rounded-xl border border-[#E5E3DC] p-5 space-y-2">
            <h2 className="text-base font-bold text-[#182022]">Contact for Cancellations</h2>
            <div className="flex flex-wrap gap-5 text-sm">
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
