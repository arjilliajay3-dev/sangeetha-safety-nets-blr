import { Metadata } from "next";
import Link from "next/link";
import { Home, CheckCircle2, Phone } from "lucide-react";
import { generateBreadcrumbSchema } from "@/utils/schema";
import ContactForm from "@/components/forms/ContactForm";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "How We Work | Free Site Measurement & Installation Process",
  description:
    "Step-by-step installation workflow at Sangeetha Safety Nets: free site visit, opening measurement, written quote, installation, and handover in Bengaluru.",
  alternates: {
    canonical: "https://sangeethasafetynets.in/how-we-work",
  },
};

const steps = [
  {
    number: "01",
    title: "Free Site Visit",
    detail:
      "Call +91 99720 55520 (available 24/7) or send an enquiry to arrange a convenient time for a technician to visit your apartment or house. The site visit carries no inspection fee.",
  },
  {
    number: "02",
    title: "Measurement & Surface Check",
    detail:
      "We measure the height and width of every balcony, window, staircase void, or ceiling span. We also check masonry condition, railing structure, AC piping, and society facade rules if applicable.",
  },
  {
    number: "03",
    title: "Material Sample Review & Written Quote",
    detail:
      "You inspect netting or stainless wire samples directly and receive a written quote showing the measured dimensions and selected material grade. Work never begins until you accept the written quote.",
  },
  {
    number: "04",
    title: "Scheduled Installation",
    detail:
      "At the agreed time, anchors, hooks, or aluminium track channels are mounted and the safety net, invisible grill cables, or ceiling hanger rods are tensioned and fastened neatly.",
  },
  {
    number: "05",
    title: "Handover & Walkthrough",
    detail:
      "We walk through the finished openings with you to check anchor tightness, edge coverage, and pulley operation (for hangers), and share your invoice and 10-year warranty details.",
  },
];

export default function HowWeWorkPage() {
  const breadcrumbLinks = [
    { name: "Home", item: "/" },
    { name: "How We Work", item: "/how-we-work" },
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
          <span className="text-[#182022] font-bold">How We Work</span>
        </nav>

        <header className="space-y-3 max-w-3xl">
          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#182022]">
            How We Work: From Measurement to Handover
          </h1>
          <p className="text-base text-[#3D4648] leading-relaxed">
            Every home layout is different. Our five-step process ensures you inspect actual material grades and receive a written quote before work begins.
          </p>
        </header>

        <div className="space-y-4">
          {steps.map((s) => (
            <div key={s.number} className="bg-white rounded-2xl border border-[#E5E3DC] p-6 sm:p-8 flex flex-col sm:flex-row gap-5 items-start">
              <div className="text-2xl font-extrabold text-[#0F3D3E] bg-[#EBF3F3] px-4 py-2 rounded-xl shrink-0">
                {s.number}
              </div>
              <div className="space-y-2">
                <h2 className="text-xl font-bold text-[#182022]">{s.title}</h2>
                <p className="text-sm text-[#3D4648] leading-relaxed">{s.detail}</p>
              </div>
            </div>
          ))}
        </div>

        <section className="bg-white rounded-2xl border border-[#E5E3DC] p-6 sm:p-8 space-y-4">
          <h2 className="text-xl font-bold text-[#182022]">Quotation Clarity</h2>
          <ul className="space-y-2.5 text-sm text-[#3D4648]">
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-[#0F3D3E] shrink-0 mt-1" />
              <span>Site visit and opening measurement are free in our Bengaluru service areas.</span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-[#0F3D3E] shrink-0 mt-1" />
              <span>A written quote is provided after on-site inspection, before any drilling or cutting begins.</span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-[#0F3D3E] shrink-0 mt-1" />
              <span>Covered under our 10 Years Warranty terms as recorded on your invoice.</span>
            </li>
          </ul>
          <div className="pt-2">
            <a
              href={siteConfig.phoneTel}
              className="inline-flex items-center gap-2 text-sm font-bold text-[#0F3D3E] hover:underline"
            >
              <Phone className="w-4 h-4" />
              <span>Questions? Call {siteConfig.phoneDisplay} ({siteConfig.workingHours})</span>
            </a>
          </div>
        </section>

        <ContactForm />
      </div>
    </div>
  );
}
