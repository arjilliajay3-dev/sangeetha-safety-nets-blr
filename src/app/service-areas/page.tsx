import type { Metadata } from "next";
import Link from "next/link";
import { Home, MapPin, Phone } from "lucide-react";
import { generateBreadcrumbSchema } from "@/utils/schema";
import ContactForm from "@/components/forms/ContactForm";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "Service Areas in Bengaluru | Sangeetha Safety Nets",
  description:
    "Residential apartments and homes served by Sangeetha Safety Nets from Karthik Nagar, Doddanekundi, Marathahalli, Bengaluru. Call 24/7: +91 99720 55520.",
  alternates: {
    canonical: "https://sangeethasafetynets.in/service-areas",
  },
};

export default function ServiceAreasPage() {
  const breadcrumbLinks = [
    { name: "Home", item: "/" },
    { name: "Service Areas", item: "/service-areas" },
  ];

  return (
    <div className="bg-[#FAF9F6] min-h-screen py-12">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(generateBreadcrumbSchema(breadcrumbLinks)) }}
      />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <nav className="flex items-center gap-2 text-xs font-semibold text-[#5C6668]" aria-label="Breadcrumb">
          <Link href="/" className="hover:text-[#0F3D3E] inline-flex items-center gap-1">
            <Home className="w-3.5 h-3.5" />
            <span>Home</span>
          </Link>
          <span>/</span>
          <span className="text-[#182022] font-bold">Service Areas</span>
        </nav>

        <header className="space-y-3 max-w-3xl">
          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#182022]">
            Service Areas in Bengaluru
          </h1>
          <p className="text-base text-[#3D4648] leading-relaxed">
            {siteConfig.name} ({siteConfig.legalEntity}) operates from {siteConfig.fullAddress} and visits residential apartments and houses across Bengaluru by appointment ({siteConfig.workingHours}).
          </p>
        </header>

        <section className="bg-white rounded-2xl border border-[#E5E3DC] p-6 sm:p-8 space-y-5">
          <h2 className="text-xl font-bold text-[#182022]">Base Office &amp; Service Coverage</h2>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
            {siteConfig.realAreasServed.map((area, idx) => (
              <li
                key={idx}
                className="flex items-start gap-2.5 bg-[#FAF9F6] border border-[#E5E3DC] rounded-xl px-4 py-3 text-[#182022] font-medium"
              >
                <MapPin className="w-4 h-4 text-[#0F3D3E] shrink-0 mt-0.5" />
                <span>{area}</span>
              </li>
            ))}
          </ul>
          <a
            href={siteConfig.phoneTel}
            className="inline-flex items-center gap-2 bg-[#0F3D3E] hover:bg-[#092A2B] text-white font-bold text-sm px-5 py-3 rounded-xl transition-colors"
          >
            <Phone className="w-4 h-4" />
            <span>Call {siteConfig.phoneDisplay} ({siteConfig.workingHours})</span>
          </a>
        </section>

        <ContactForm />
      </div>
    </div>
  );
}
