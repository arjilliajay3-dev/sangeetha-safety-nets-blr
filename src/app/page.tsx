import Link from "next/link";
import Image from "next/image";
import {
  Phone,
  MessageSquare,
  ArrowRight,
  CheckCircle2,
  Ruler,
  FileText,
  Wrench,
  MapPin,
  ShieldCheck,
} from "lucide-react";
import ContactForm from "@/components/forms/ContactForm";
import { siteConfig } from "@/data/site";
import { servicesList } from "@/utils/servicesData";
import { blogList } from "@/utils/blogData";
import { verifiedReviews } from "@/data/reviews";
import { generateFAQSchema } from "@/utils/schema";

const homeFaqs = [
  {
    question: "How do I book a site measurement with Sangeetha Safety Nets?",
    answer:
      "Call +91 99720 55520, send a WhatsApp message, or submit the enquiry form on this page. We are open 24/7 to take enquiries and arrange a free visit to inspect your balcony, windows, or utility space before any work begins.",
  },
  {
    question: "Is there a charge for the site visit or measurement?",
    answer:
      "No. The site visit, opening inspection, and written quote are free in our Bengaluru service areas, with no obligation to proceed.",
  },
  {
    question: "Do installations carry a warranty?",
    answer:
      "Yes. Eligible installations include a 10-year warranty covering material defects and workmanship as specified on your warranty sheet and invoice. Full inclusions and exclusions are listed on our Warranty & Service Terms page.",
  },
  {
    question: "Which services do you install?",
    answer:
      "We install balcony safety nets, child safety nets, pet safety nets, pigeon nets, invisible grills (for balconies, windows, and staircases), and ceiling cloth drying hangers.",
  },
  {
    question: "Where is your office located?",
    answer: `Our business, ${siteConfig.legalEntity} (${siteConfig.name}), owned by ${siteConfig.ownerName}, is located at ${siteConfig.fullAddress}.`,
  },
];

export default function HomePage() {
  return (
    <div className="bg-[#FAF9F6]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(generateFAQSchema(homeFaqs)) }}
      />

      {/* Editorial Split Hero with Real Installation Photography */}
      <section className="border-b border-[#E5E3DC] bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-16 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#EBF3F3] text-[#0F3D3E] text-xs font-bold">
              <MapPin className="w-3.5 h-3.5 shrink-0" />
              <span>Marathahalli, Bengaluru &bull; Open 24/7 &bull; {siteConfig.yearsInBusiness} Experience</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#182022] tracking-tight leading-[1.15]">
              Safety Nets &amp; Invisible Grills Measured and Installed at Your Home in Bengaluru
            </h1>

            <p className="text-base sm:text-lg text-[#3D4648] leading-relaxed">
              {siteConfig.name} provides practical balcony safety nets, child and pet safety barriers, pigeon nets, invisible grills, and ceiling cloth drying hangers. Owned and managed by{" "}
              <strong className="text-[#182022]">{siteConfig.ownerName}</strong> ({siteConfig.legalEntity}).
            </p>

            <ul className="space-y-2.5 text-sm text-[#3D4648]">
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#0F3D3E] shrink-0 mt-1" />
                <span>Free on-site visit and opening measurement before you decide</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#0F3D3E] shrink-0 mt-1" />
                <span>Written quote provided after inspection — no work begins without approval</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#0F3D3E] shrink-0 mt-1" />
                <span>10+ years of hands-on installation experience backed by our 10-year warranty terms</span>
              </li>
            </ul>

            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href="#enquiry-form"
                className="inline-flex items-center justify-center gap-2 bg-[#0F3D3E] hover:bg-[#092A2B] text-white font-bold text-sm px-6 py-3.5 rounded-xl transition-colors min-h-[48px]"
              >
                <span>Request Free Site Visit</span>
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href={siteConfig.phoneTel}
                className="inline-flex items-center justify-center gap-2 border border-[#E5E3DC] bg-[#FAF9F6] hover:bg-slate-100 text-[#182022] font-bold text-sm px-6 py-3.5 rounded-xl transition-colors min-h-[48px]"
              >
                <Phone className="w-4 h-4 text-[#0F3D3E]" />
                <span>{siteConfig.phoneDisplay}</span>
              </a>
              <a
                href={`${siteConfig.whatsappUrl}?text=${encodeURIComponent(
                  "Hello Sangeetha Safety Nets, I would like to book a free site measurement."
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-[#15803D] hover:bg-[#166534] text-white font-bold text-sm px-6 py-3.5 rounded-xl transition-colors min-h-[48px]"
              >
                <MessageSquare className="w-4 h-4" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Right Column: Dual Real Installation Photo Showcase + Business Quick Card */}
          <div className="lg:col-span-6 space-y-4">
            <div className="grid grid-cols-2 gap-3.5">
              <div className="relative aspect-[4/5] rounded-2xl overflow-hidden border border-[#E5E3DC] bg-[#FAF9F6]">
                <Image
                  src="/images/sangeetha/sangeetha-balcony-safety-nets-marathahalli-bengaluru.webp"
                  alt="Translucent balcony safety net installed across a multi-storey apartment balcony in Bengaluru"
                  fill
                  priority
                  sizes="(max-width: 1024px) 50vw, 25vw"
                  className="object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/35 to-transparent p-3">
                  <p className="text-xs font-bold text-white">Balcony Safety Nets</p>
                </div>
              </div>

              <div className="relative aspect-[4/5] rounded-2xl overflow-hidden border border-[#E5E3DC] bg-[#FAF9F6]">
                <Image
                  src="/images/sangeetha/sangeetha-balcony-invisible-grills-skyline-bengaluru.webp"
                  alt="Vertical stainless steel wire invisible grills installed on high-rise Bengaluru apartment balcony"
                  fill
                  priority
                  sizes="(max-width: 1024px) 50vw, 25vw"
                  className="object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/35 to-transparent p-3">
                  <p className="text-xs font-bold text-white">Invisible Grills</p>
                </div>
              </div>
            </div>

            <div className="bg-[#FAF9F6] rounded-2xl border border-[#E5E3DC] p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
              <div>
                <p className="font-bold text-[#182022]">
                  {siteConfig.legalEntity} &bull; Owner: {siteConfig.ownerName}
                </p>
                <p className="text-[#3D4648] mt-0.5">{siteConfig.fullAddress}</p>
              </div>
              <Link
                href="/gallery"
                className="inline-flex items-center gap-1 font-bold text-[#0F3D3E] hover:underline shrink-0"
              >
                <span>View all 18 photos</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section with Real Installation Photos */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 gap-4">
          <div className="max-w-2xl">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#182022]">
              What We Install
            </h2>
            <p className="text-sm sm:text-base text-[#3D4648] mt-2 leading-relaxed">
              Each service page shows real installations alongside materials used, installation steps, and practical limitations to keep in mind.
            </p>
          </div>
          <Link href="/services" className="text-sm font-bold text-[#0F3D3E] hover:underline shrink-0">
            All services →
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {servicesList.map((service) => (
            <article
              key={service.slug}
              className="bg-white rounded-2xl border border-[#E5E3DC] overflow-hidden flex flex-col justify-between hover:border-[#0F3D3E] transition-colors group"
            >
              <div>
                <div className="relative aspect-[4/3] w-full bg-[#FAF9F6] overflow-hidden border-b border-[#E5E3DC]">
                  <Image
                    src={service.image}
                    alt={service.imageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-103"
                  />
                </div>
                <div className="p-6 pb-3">
                  <span className="inline-block text-xs font-bold text-[#A9442B] bg-[#FBF4F1] px-2.5 py-1 rounded-md mb-2.5">
                    {service.shortTag}
                  </span>
                  <h3 className="text-xl font-bold text-[#182022] mb-2">{service.name}</h3>
                  <p className="text-sm text-[#3D4648] leading-relaxed">{service.summary}</p>
                </div>
              </div>
              <div className="px-6 pb-6 pt-3">
                <Link
                  href={`/services/${service.slug}`}
                  className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0F3D3E] hover:underline pt-3 border-t border-[#E5E3DC] w-full justify-between"
                >
                  <span>Read specifications &amp; FAQs</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Materials & Workshop Showcase */}
      <section className="py-16 bg-white border-y border-[#E5E3DC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="max-w-2xl">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#182022]">
                In-House Workshop, Tracks &amp; Cable Stock
              </h2>
              <p className="text-sm sm:text-base text-[#3D4648] mt-2">
                We carry UV-stabilized HDPE mesh, stainless steel invisible grill cable spools, and extruded aluminium track hardware for direct on-site inspection.
              </p>
            </div>
            <Link
              href="/blog/popular-safety-net-and-invisible-grill-materials-grades"
              className="text-sm font-bold text-[#0F3D3E] hover:underline shrink-0"
            >
              Read material grades guide →
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="rounded-2xl border border-[#E5E3DC] overflow-hidden bg-[#FAF9F6]">
              <div className="relative aspect-[16/10] w-full">
                <Image
                  src="/images/sangeetha/sangeetha-aluminium-tracks-workshop-marathahalli.webp"
                  alt="Workshop staff preparing extruded aluminium invisible grill tracks and cable lock grommets"
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
              <div className="p-5">
                <h3 className="text-base font-bold text-[#182022]">Aluminium Track &amp; Lock Grommet Assembly</h3>
                <p className="text-xs text-[#3D4648] mt-1 leading-relaxed">
                  Custom-cut extruded aluminium channels prepared with nylon spacing grommets before installation.
                </p>
              </div>
            </div>

            <div className="rounded-2xl border border-[#E5E3DC] overflow-hidden bg-[#FAF9F6]">
              <div className="relative aspect-[16/10] w-full">
                <Image
                  src="/images/sangeetha/sangeetha-invisible-grill-cable-spools-warehouse.webp"
                  alt="Stacked reels of nylon-coated stainless steel invisible grill cable stored at Sangeetha Safety Nets workshop"
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
              <div className="p-5">
                <h3 className="text-base font-bold text-[#182022]">Stainless Steel Cable Spools in Stock</h3>
                <p className="text-xs text-[#3D4648] mt-1 leading-relaxed">
                  Nylon-coated multi-strand stainless steel cable reels ready for balcony, window, and staircase spans.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
          <div className="max-w-2xl">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#182022]">How Our Process Works</h2>
            <p className="text-sm sm:text-base text-[#3D4648] mt-2">
              Clear steps from free measurement to written approval and handover.
            </p>
          </div>
          <Link href="/how-we-work" className="text-sm font-bold text-[#0F3D3E] hover:underline">
            See detailed workflow →
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-5">
          {[
            {
              step: "1",
              icon: <Phone className="w-5 h-5 text-[#0F3D3E]" />,
              title: "Free Site Visit",
              desc: "Book a visit to inspect your balcony, window, or ceiling surface.",
            },
            {
              step: "2",
              icon: <Ruler className="w-5 h-5 text-[#0F3D3E]" />,
              title: "Measurement",
              desc: "We measure height, width, and check wall/concrete condition.",
            },
            {
              step: "3",
              icon: <FileText className="w-5 h-5 text-[#0F3D3E]" />,
              title: "Written Quote",
              desc: "You receive an itemized written quote before work begins.",
            },
            {
              step: "4",
              icon: <Wrench className="w-5 h-5 text-[#0F3D3E]" />,
              title: "Installation",
              desc: "Anchors, tracks, and nets or cables are fitted as quoted.",
            },
            {
              step: "5",
              icon: <ShieldCheck className="w-5 h-5 text-[#0F3D3E]" />,
              title: "Handover",
              desc: "Joint check of tension and edges along with 10-year warranty details.",
            },
          ].map((item) => (
            <div key={item.step} className="bg-white rounded-2xl border border-[#E5E3DC] p-5 space-y-3">
              <div className="flex items-center justify-between">
                <div className="p-2 bg-[#FAF9F6] rounded-lg border border-[#E5E3DC]">{item.icon}</div>
                <span className="text-xs font-bold text-[#5C6668]">Step {item.step}</span>
              </div>
              <h3 className="text-base font-bold text-[#182022]">{item.title}</h3>
              <p className="text-xs text-[#3D4648] leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Reviews section intentionally hidden when no verified reviews exist */}
      {verifiedReviews.length > 0 && (
        <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-extrabold text-[#182022] mb-6">Customer Feedback</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {verifiedReviews.map((review, idx) => (
              <div key={idx} className="bg-white rounded-2xl border border-[#E5E3DC] p-6 space-y-3">
                <p className="text-sm text-[#3D4648] leading-relaxed">&ldquo;{review.text}&rdquo;</p>
                <div className="text-xs font-bold text-[#182022]">
                  {review.name} &bull; {review.area} ({review.date})
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Helpful Guides & Materials Preview */}
      <section className="py-16 bg-white border-t border-[#E5E3DC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-3">
            <div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#182022]">
                Materials, Grades &amp; Homeowner Guides
              </h2>
              <p className="text-sm text-[#3D4648] mt-1">
                Clear guides covering HDPE vs Nylon netting, SS316 vs SS304 stainless cables, and site preparation.
              </p>
            </div>
            <Link href="/blog" className="text-sm font-bold text-[#0F3D3E] hover:underline">
              Read all guides →
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {blogList.map((article) => (
              <article
                key={article.slug}
                className="bg-[#FAF9F6] rounded-2xl border border-[#E5E3DC] overflow-hidden flex flex-col sm:flex-row"
              >
                <div className="relative w-full sm:w-44 aspect-[4/3] sm:aspect-auto shrink-0 bg-white">
                  <Image
                    src={article.image}
                    alt={article.imageAlt}
                    fill
                    sizes="(max-width: 640px) 100vw, 176px"
                    className="object-cover"
                  />
                </div>
                <div className="p-5 flex flex-col justify-between flex-grow">
                  <div>
                    <span className="text-xs font-bold text-[#0F3D3E]">{article.categoryLabel}</span>
                    <h3 className="text-base font-bold text-[#182022] mt-1 mb-2">{article.title}</h3>
                    <p className="text-xs text-[#3D4648] leading-relaxed mb-3 line-clamp-3">{article.summary}</p>
                  </div>
                  <Link
                    href={`/blog/${article.slug}`}
                    className="text-xs font-bold text-[#0F3D3E] hover:underline inline-flex items-center gap-1"
                  >
                    <span>Read guide</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Honest FAQ */}
      <section className="py-16 border-t border-[#E5E3DC]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#182022] mb-8">Frequently Asked Questions</h2>
          <div className="space-y-4">
            {homeFaqs.map((faq, idx) => (
              <div key={idx} className="bg-white rounded-2xl border border-[#E5E3DC] p-6">
                <h3 className="text-base font-bold text-[#182022] mb-2">{faq.question}</h3>
                <p className="text-sm text-[#3D4648] leading-relaxed">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Enquiry Form */}
      <section id="enquiry-form" className="py-16 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 scroll-mt-24">
        <ContactForm />
      </section>
    </div>
  );
}
