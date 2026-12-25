import type { Metadata } from "next";
import Link from "next/link";
import { Home, MapPin, Phone, Mail, Clock, MessageSquare, User } from "lucide-react";
import { generateBreadcrumbSchema } from "@/utils/schema";
import MapFrame from "@/components/ui/map-frame";
import ContactForm from "@/components/forms/ContactForm";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact Us | Sangeetha Safety Nets, Marathahalli, Bengaluru",
  description:
    "Contact Sangeetha Safety Nets (Sangeetha Enterprises, owned by Rajababu Garikina) at Karthik Nagar, Doddanekundi, Marathahalli, Bengaluru 560037. Open 24/7: +91 99720 55520.",
  alternates: {
    canonical: "https://sangeethasafetynets.in/contact",
  },
};

export default function ContactPage() {
  const breadcrumbLinks = [
    { name: "Home", item: "/" },
    { name: "Contact", item: "/contact" },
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
          <span className="text-[#182022] font-bold">Contact</span>
        </nav>

        <header className="space-y-3 max-w-3xl">
          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#182022]">
            Contact {siteConfig.name}
          </h1>
          <p className="text-base text-[#3D4648] leading-relaxed">
            Reach out to request a free site measurement or ask a question about balcony safety nets, invisible grills, or ceiling cloth hangers. Site visits and written quotes are free.
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 bg-white rounded-2xl border border-[#E5E3DC] p-6 sm:p-8 space-y-5">
            <h2 className="text-lg font-bold text-[#182022] border-b border-[#E5E3DC] pb-3">
              Office &amp; Direct Contact Details
            </h2>

            <dl className="space-y-4 text-sm">
              <div className="flex items-start gap-3">
                <User className="w-4 h-4 text-[#0F3D3E] shrink-0 mt-1" />
                <div>
                  <dt className="text-xs font-bold uppercase text-[#5C6668]">Business &amp; Owner</dt>
                  <dd className="text-[#182022] font-semibold">
                    {siteConfig.legalEntity} &bull; Owner: {siteConfig.ownerName}
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#0F3D3E] shrink-0 mt-1" />
                <div>
                  <dt className="text-xs font-bold uppercase text-[#5C6668]">Full Address</dt>
                  <dd className="text-[#3D4648] mt-0.5">{siteConfig.fullAddress}</dd>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-[#0F3D3E] shrink-0 mt-1" />
                <div>
                  <dt className="text-xs font-bold uppercase text-[#5C6668]">Phone</dt>
                  <dd className="mt-0.5">
                    <a href={siteConfig.phoneTel} className="font-bold text-[#0F3D3E] hover:underline">
                      {siteConfig.phoneDisplay}
                    </a>
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MessageSquare className="w-4 h-4 text-[#15803D] shrink-0 mt-1" />
                <div>
                  <dt className="text-xs font-bold uppercase text-[#5C6668]">WhatsApp</dt>
                  <dd className="mt-0.5">
                    <a
                      href={siteConfig.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-bold text-[#15803D] hover:underline"
                    >
                      Chat on WhatsApp ({siteConfig.phoneDisplay})
                    </a>
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-[#0F3D3E] shrink-0 mt-1" />
                <div>
                  <dt className="text-xs font-bold uppercase text-[#5C6668]">Email</dt>
                  <dd className="mt-0.5">
                    <a href={`mailto:${siteConfig.email}`} className="text-[#0F3D3E] font-semibold hover:underline break-all">
                      {siteConfig.email}
                    </a>
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="w-4 h-4 text-[#0F3D3E] shrink-0 mt-1" />
                <div>
                  <dt className="text-xs font-bold uppercase text-[#5C6668]">Working Hours</dt>
                  <dd className="text-[#3D4648] mt-0.5">{siteConfig.workingHours}</dd>
                </div>
              </div>
            </dl>
          </div>

          <div className="lg:col-span-7 space-y-3">
            <h2 className="text-sm font-bold uppercase tracking-wider text-[#5C6668]">
              Location Map — Karthik Nagar, Doddanekundi, Marathahalli
            </h2>
            <MapFrame query={siteConfig.fullAddress} className="h-[380px]" />
          </div>
        </div>

        <ContactForm />
      </div>
    </div>
  );
}
