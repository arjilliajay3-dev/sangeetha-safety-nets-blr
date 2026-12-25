import { Metadata } from "next";
import Link from "next/link";
import { Home, MapPin, Phone, Mail, User, FileText, Clock, ShieldCheck, CheckCircle2 } from "lucide-react";
import { generateBreadcrumbSchema } from "@/utils/schema";
import ContactForm from "@/components/forms/ContactForm";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "About Sangeetha Safety Nets | Marathahalli, Bengaluru",
  description:
    "About Sangeetha Safety Nets (Sangeetha Enterprises), owned by Rajababu Garikina in Marathahalli, Bengaluru. 10+ years experience, open 24/7, 10 years warranty.",
  alternates: {
    canonical: "https://sangeethasafetynets.in/about",
  },
};

export default function AboutPage() {
  const breadcrumbLinks = [
    { name: "Home", item: "/" },
    { name: "About", item: "/about" },
  ];

  return (
    <div className="bg-[#FAF9F6] min-h-screen py-12">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(generateBreadcrumbSchema(breadcrumbLinks)) }}
      />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <nav className="flex items-center gap-2 text-xs font-semibold text-[#5C6668]" aria-label="Breadcrumb">
          <Link href="/" className="hover:text-[#0F3D3E] inline-flex items-center gap-1">
            <Home className="w-3.5 h-3.5" />
            <span>Home</span>
          </Link>
          <span>/</span>
          <span className="text-[#182022] font-bold">About</span>
        </nav>

        <header className="space-y-4">
          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#182022] tracking-tight">
            About {siteConfig.name}
          </h1>
          <p className="text-base text-[#3D4648] leading-relaxed max-w-3xl">
            {siteConfig.name} operates under {siteConfig.legalEntity} in Marathahalli, Bengaluru. Owned and managed by{" "}
            <strong className="text-[#182022]">{siteConfig.ownerName}</strong>, our team brings {siteConfig.yearsInBusiness} of practical field experience installing balcony safety nets, child safety nets, pet safety nets, pigeon nets, invisible grills, and ceiling cloth drying hangers.
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7 bg-white rounded-2xl border border-[#E5E3DC] p-6 sm:p-8 space-y-5">
            <h2 className="text-xl font-bold text-[#182022]">Our Approach</h2>
            <p className="text-sm text-[#3D4648] leading-relaxed">
              Apartment balconies and utility ledges in Bengaluru vary widely in height, parapet shape, and wall construction. Rather than guessing dimensions remotely or making promises before seeing a flat, we begin every job with a free in-person inspection and opening measurement.
            </p>
            <p className="text-sm text-[#3D4648] leading-relaxed">
              Homeowners inspect physical material samples directly and receive a written quote before any drilling or cutting starts. We explain clearly what each netting or invisible grill material can and cannot do so you choose the right fit for your home.
            </p>

            {/* Clear Operational Commitments */}
            <div className="rounded-2xl border border-[#E5E3DC] bg-[#FAF9F6] p-6 space-y-3">
              <h3 className="text-base font-bold text-[#182022]">Key Commitments to Homeowners</h3>
              <ul className="space-y-2.5 text-sm text-[#3D4648]">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#0F3D3E] shrink-0 mt-1" />
                  <span>Direct proprietor supervision by {siteConfig.ownerName} ({siteConfig.legalEntity}).</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#0F3D3E] shrink-0 mt-1" />
                  <span>On-site material samples (HDPE netting, nylon cords, SS316/SS304 wire, aluminium tracks) brought for hands-on inspection.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#0F3D3E] shrink-0 mt-1" />
                  <span>Free measurement visit and written quote before work begins, backed by our {siteConfig.warrantyYears}.</span>
                </li>
              </ul>
            </div>
          </div>

          <aside className="lg:col-span-5 bg-white rounded-2xl border border-[#E5E3DC] p-6 sm:p-8 space-y-4">
            <h2 className="text-lg font-bold text-[#182022] border-b border-[#E5E3DC] pb-3">
              Business Information
            </h2>

            <dl className="space-y-4 text-sm">
              <div className="flex items-start gap-3">
                <User className="w-4 h-4 text-[#0F3D3E] shrink-0 mt-1" />
                <div>
                  <dt className="text-xs font-bold uppercase text-[#5C6668]">Owner / Proprietor</dt>
                  <dd className="font-semibold text-[#182022]">{siteConfig.ownerName}</dd>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <FileText className="w-4 h-4 text-[#0F3D3E] shrink-0 mt-1" />
                <div>
                  <dt className="text-xs font-bold uppercase text-[#5C6668]">Legal Name</dt>
                  <dd className="font-semibold text-[#182022]">{siteConfig.legalEntity}</dd>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#0F3D3E] shrink-0 mt-1" />
                <div>
                  <dt className="text-xs font-bold uppercase text-[#5C6668]">Address</dt>
                  <dd className="text-[#3D4648]">{siteConfig.fullAddress}</dd>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-[#0F3D3E] shrink-0 mt-1" />
                <div>
                  <dt className="text-xs font-bold uppercase text-[#5C6668]">Phone / WhatsApp</dt>
                  <dd>
                    <a href={siteConfig.phoneTel} className="font-semibold text-[#0F3D3E] hover:underline">
                      {siteConfig.phoneDisplay}
                    </a>
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-[#0F3D3E] shrink-0 mt-1" />
                <div>
                  <dt className="text-xs font-bold uppercase text-[#5C6668]">Email</dt>
                  <dd>
                    <a href={`mailto:${siteConfig.email}`} className="text-[#0F3D3E] hover:underline break-all">
                      {siteConfig.email}
                    </a>
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="w-4 h-4 text-[#0F3D3E] shrink-0 mt-1" />
                <div>
                  <dt className="text-xs font-bold uppercase text-[#5C6668]">Working Hours &amp; Experience</dt>
                  <dd className="text-[#3D4648]">
                    {siteConfig.workingHours} &bull; {siteConfig.yearsInBusiness} in business
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <ShieldCheck className="w-4 h-4 text-[#0F3D3E] shrink-0 mt-1" />
                <div>
                  <dt className="text-xs font-bold uppercase text-[#5C6668]">Warranty</dt>
                  <dd className="text-[#3D4648]">
                    {siteConfig.warrantyYears} (
                    <Link href="/warranty" className="text-[#0F3D3E] underline font-semibold">
                      read terms
                    </Link>
                    )
                  </dd>
                </div>
              </div>
            </dl>
          </aside>
        </div>

        <ContactForm />
      </div>
    </div>
  );
}
