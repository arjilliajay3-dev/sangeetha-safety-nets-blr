import type { Metadata } from "next";
import Link from "next/link";
import { Home, Phone, Mail } from "lucide-react";
import { generateBreadcrumbSchema } from "@/utils/schema";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "Privacy Policy | Sangeetha Safety Nets",
  description:
    "Privacy Policy for Sangeetha Safety Nets (Sangeetha Enterprises), Karthik Nagar, Marathahalli, Bengaluru. How we handle website enquiry details.",
  alternates: {
    canonical: "https://sangeethasafetynets.in/privacy-policy",
  },
};

export default function PrivacyPolicyPage() {
  const breadcrumbLinks = [
    { name: "Home", item: "/" },
    { name: "Privacy Policy", item: "/privacy-policy" },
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
          <span className="text-[#182022] font-bold">Privacy Policy</span>
        </nav>

        <div className="bg-white rounded-2xl border border-[#E5E3DC] p-6 sm:p-10 space-y-7 text-sm text-[#3D4648] leading-relaxed">
          <header className="border-b border-[#E5E3DC] pb-6 space-y-2">
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#182022]">Privacy Policy</h1>
            <p className="text-xs text-[#5C6668]">
              {siteConfig.legalEntity} (operating as {siteConfig.name}) &bull; Owner: {siteConfig.ownerName}
            </p>
          </header>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-[#182022]">1. Who We Are</h2>
            <p>
              This website (<strong>{siteConfig.siteUrl}</strong>) is operated by{" "}
              <strong>{siteConfig.legalEntity}</strong> (trade name: <strong>{siteConfig.name}</strong>), owned by{" "}
              <strong>{siteConfig.ownerName}</strong>, located at {siteConfig.fullAddress}.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-[#182022]">2. Information You Provide</h2>
            <p>When you submit our website enquiry form, we collect only the details you enter:</p>
            <ul className="list-disc pl-5 space-y-1">
              <li>Your name</li>
              <li>Your phone number</li>
              <li>Your locality or area in Bengaluru</li>
              <li>The service you are asking about</li>
              <li>Any optional message you include</li>
            </ul>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-[#182022]">3. How We Use Your Information</h2>
            <p>Your contact details are used solely to:</p>
            <ul className="list-disc pl-5 space-y-1">
              <li>Contact you by phone or WhatsApp regarding your enquiry</li>
              <li>Schedule a site visit and opening measurement if you request one</li>
              <li>Prepare and send your written quotation and service follow-up</li>
            </ul>
            <p className="pt-1">
              We do not sell, rent, or trade your personal contact information to third-party lead brokers or marketing lists.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-[#182022]">4. Cookies &amp; Analytics</h2>
            <p>
              This website may use Google Tag Manager, Google Analytics, and Google Ads conversion tracking to understand aggregate website visits, call clicks, WhatsApp clicks, and form submissions. You can decline optional cookie consent via the cookie notice or adjust your browser cookie settings at any time.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-[#182022]">5. Access, Correction, or Deletion Requests</h2>
            <p>
              To update or delete contact details submitted through our enquiry form, please contact us directly:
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
