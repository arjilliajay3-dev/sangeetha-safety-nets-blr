import { Metadata } from "next";
import Link from "next/link";
import { Home, ShieldCheck, AlertTriangle, Phone, Mail } from "lucide-react";
import { generateBreadcrumbSchema } from "@/utils/schema";
import { siteConfig } from "@/data/site";
import { claimsConfig } from "@/data/claims";

export const metadata: Metadata = {
  title: "10 Years Warranty & Service Terms | Sangeetha Safety Nets",
  description:
    "10 Years Warranty terms, covered items, exclusions, and claim procedure for Sangeetha Safety Nets (Sangeetha Enterprises), Bengaluru.",
  alternates: {
    canonical: "https://sangeethasafetynets.in/warranty",
  },
};

export default function WarrantyPage() {
  const breadcrumbLinks = [
    { name: "Home", item: "/" },
    { name: "Warranty & Service Terms", item: "/warranty" },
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
          <span className="text-[#182022] font-bold">Warranty &amp; Service Terms</span>
        </nav>

        <div className="bg-white rounded-2xl border border-[#E5E3DC] p-6 sm:p-10 space-y-8">
          <header className="border-b border-[#E5E3DC] pb-6 space-y-2">
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#182022]">
              10 Years Warranty &amp; Service Terms
            </h1>
            <p className="text-sm text-[#3D4648]">
              Issued by {siteConfig.legalEntity} ({siteConfig.name}), owned by {siteConfig.ownerName}.
            </p>
          </header>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-[#182022]">1. Warranty Period</h2>
            <p className="text-sm text-[#3D4648] leading-relaxed">
              Qualifying residential safety net, invisible grill, and ceiling cloth drying hanger installations by {siteConfig.legalEntity} carry a{" "}
              <strong className="text-[#182022]">{claimsConfig.warrantyDisplay}</strong> from the installation date shown on your invoice or work slip.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-bold text-[#182022] flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-[#0F3D3E]" />
              <span>2. What Is Covered</span>
            </h2>
            <ul className="bg-[#FAF9F6] rounded-xl border border-[#E5E3DC] p-5 text-sm text-[#3D4648] list-disc pl-9 space-y-2">
              {claimsConfig.warrantyCovered.map((item, idx) => (
                <li key={idx} className="leading-relaxed">
                  {item}
                </li>
              ))}
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-bold text-[#182022] flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-[#A9442B]" />
              <span>3. What Is Excluded</span>
            </h2>
            <div className="bg-[#FBF4F1] rounded-xl border border-[#E5E3DC] p-5 text-sm text-[#3D4648] space-y-2">
              <p>Warranty coverage does not apply to damage or changes resulting from:</p>
              <ul className="list-disc pl-5 space-y-1.5">
                {claimsConfig.warrantyExclusions.map((item, idx) => (
                  <li key={idx} className="leading-relaxed">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-bold text-[#182022]">4. How to Claim Warranty Support</h2>
            <p className="text-sm text-[#3D4648] leading-relaxed">{claimsConfig.warrantyClaimProcess}</p>
            <div className="flex flex-wrap gap-5 pt-2 text-sm">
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
