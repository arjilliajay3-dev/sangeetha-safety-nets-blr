import type { Metadata } from "next";
import Link from "next/link";
import { Home, ArrowRight } from "lucide-react";
import { servicesList } from "@/utils/servicesData";
import { generateBreadcrumbSchema } from "@/utils/schema";
import ContactForm from "@/components/forms/ContactForm";

export const metadata: Metadata = {
  title: "Services in Bengaluru | Sangeetha Safety Nets",
  description:
    "Safety nets (balcony, child, pet, pigeon), invisible grills, and ceiling cloth drying hangers installed by Sangeetha Enterprises in Bengaluru. Call +91 99720 55520.",
  alternates: {
    canonical: "https://sangeethasafetynets.in/services",
  },
};

export default function ServicesPage() {
  const breadcrumbLinks = [
    { name: "Home", item: "/" },
    { name: "Services", item: "/services" },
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
          <span className="text-[#182022] font-bold">Services</span>
        </nav>

        <header className="max-w-3xl space-y-3">
          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#182022]">
            Safety Nets, Invisible Grills &amp; Cloth Hangers
          </h1>
          <p className="text-base text-[#3D4648] leading-relaxed">
            Explore the six core installations offered by Sangeetha Safety Nets (Sangeetha Enterprises). Every job starts with a free site inspection, exact opening measurement, and a written quote.
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {servicesList.map((service) => (
            <article
              key={service.slug}
              className="bg-white rounded-2xl border border-[#E5E3DC] p-6 sm:p-7 flex flex-col justify-between hover:border-[#0F3D3E] transition-colors"
            >
              <div>
                <span className="inline-block text-xs font-bold text-[#A9442B] bg-[#FBF4F1] px-2.5 py-1 rounded-md mb-3">
                  {service.shortTag}
                </span>
                <h2 className="text-xl font-bold text-[#182022] mb-2">{service.name}</h2>
                <p className="text-sm text-[#3D4648] leading-relaxed mb-5">{service.summary}</p>
              </div>
              <Link
                href={`/services/${service.slug}`}
                className="inline-flex items-center justify-between text-sm font-bold text-[#0F3D3E] hover:underline pt-4 border-t border-[#E5E3DC]"
              >
                <span>View material details &amp; limitations</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </article>
          ))}
        </div>

        <ContactForm />
      </div>
    </div>
  );
}
