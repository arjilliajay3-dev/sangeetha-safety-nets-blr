import Link from "next/link";
import { Phone, MessageSquare, ArrowRight, CheckCircle2, Ruler, FileText, Wrench, MapPin, ShieldCheck } from "lucide-react";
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

      {/* Editorial Split Hero */}
      <section className="border-b border-[#E5E3DC] bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#EBF3F3] text-[#0F3D3E] text-xs font-bold">
              <MapPin className="w-3.5 h-3.5" />
              <span>Marathahalli, Bengaluru &bull; Open 24/7 &bull; {siteConfig.yearsInBusiness} Experience</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#182022] tracking-tight leading-[1.15]">
              Safety Nets &amp; Invisible Grills Measured and Installed at Your Home in Bengaluru
            </h1>

            <p className="text-base sm:text-lg text-[#3D4648] leading-relaxed max-w-2xl">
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

          {/* Right Column: Business Summary Card */}
          <div className="lg:col-span-5">
            <div className="bg-[#FAF9F6] rounded-2xl border border-[#E5E3DC] p-6 sm:p-8 space-y-5">
              <h2 className="text-lg font-bold text-[#182022] border-b border-[#E5E3DC] pb-3">
                Business Details at a Glance
              </h2>
              <dl className="space-y-3 text-sm">
                <div>
                  <dt className="text-xs font-bold uppercase tracking-wider text-[#5C6668]">Business &amp; Legal Name</dt>
                  <dd className="text-[#182022] font-semibold mt-0.5">
                    {siteConfig.name} ({siteConfig.legalEntity})
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-bold uppercase tracking-wider text-[#5C6668]">Owner</dt>
                  <dd className="text-[#182022] font-semibold mt-0.5">{siteConfig.ownerName}</dd>
                </div>
                <div>
                  <dt className="text-xs font-bold uppercase tracking-wider text-[#5C6668]">Shop / Office Address</dt>
                  <dd className="text-[#3D4648] mt-0.5">{siteConfig.fullAddress}</dd>
                </div>
                <div>
                  <dt className="text-xs font-bold uppercase tracking-wider text-[#5C6668]">Phone &amp; WhatsApp</dt>
                  <dd className="mt-0.5">
                    <a href={siteConfig.phoneTel} className="text-[#0F3D3E] font-bold hover:underline">
                      {siteConfig.phoneDisplay}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-bold uppercase tracking-wider text-[#5C6668]">Working Hours &amp; Experience</dt>
                  <dd className="text-[#3D4648] mt-0.5">
                    {siteConfig.workingHours} &bull; {siteConfig.yearsInBusiness} Experience &bull; {siteConfig.warrantyYears}
                  </dd>
                </div>
              </dl>
              <div className="pt-2 border-t border-[#E5E3DC] flex flex-wrap gap-4 text-xs font-semibold text-[#0F3D3E]">
                <Link href="/how-we-work" className="hover:underline">
                  How Our Process Works →
                </Link>
                <Link href="/warranty" className="hover:underline">
                  Warranty Terms →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#182022]">
            What We Install
          </h2>
          <p className="text-sm sm:text-base text-[#3D4648] mt-2 leading-relaxed">
            Each service page explains the materials used, where the product fits best, how installation works, and practical limitations to keep in mind.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {servicesList.map((service) => (
            <article
              key={service.slug}
              className="bg-white rounded-2xl border border-[#E5E3DC] p-6 flex flex-col justify-between hover:border-[#0F3D3E] transition-colors"
            >
              <div>
                <span className="inline-block text-xs font-bold text-[#A9442B] bg-[#FBF4F1] px-2.5 py-1 rounded-md mb-3">
                  {service.shortTag}
                </span>
                <h3 className="text-xl font-bold text-[#182022] mb-2">{service.name}</h3>
                <p className="text-sm text-[#3D4648] leading-relaxed mb-5">{service.summary}</p>
              </div>
              <Link
                href={`/services/${service.slug}`}
                className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0F3D3E] hover:underline pt-4 border-t border-[#E5E3DC]"
              >
                <span>Read specifications &amp; FAQs</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </article>
          ))}
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 bg-white border-y border-[#E5E3DC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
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
              <div key={item.step} className="bg-[#FAF9F6] rounded-2xl border border-[#E5E3DC] p-5 space-y-3">
                <div className="flex items-center justify-between">
                  <div className="p-2 bg-white rounded-lg border border-[#E5E3DC]">{item.icon}</div>
                  <span className="text-xs font-bold text-[#5C6668]">Step {item.step}</span>
                </div>
                <h3 className="text-base font-bold text-[#182022]">{item.title}</h3>
                <p className="text-xs text-[#3D4648] leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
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
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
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
            <article key={article.slug} className="bg-white rounded-2xl border border-[#E5E3DC] p-6 flex flex-col justify-between">
              <div>
                <span className="text-xs font-bold text-[#0F3D3E]">{article.categoryLabel}</span>
                <h3 className="text-lg font-bold text-[#182022] mt-1.5 mb-2">{article.title}</h3>
                <p className="text-sm text-[#3D4648] leading-relaxed mb-4">{article.summary}</p>
              </div>
              <Link
                href={`/blog/${article.slug}`}
                className="text-sm font-bold text-[#0F3D3E] hover:underline inline-flex items-center gap-1"
              >
                <span>Read guide</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </article>
          ))}
        </div>
      </section>

      {/* Honest FAQ */}
      <section className="py-16 bg-white border-t border-[#E5E3DC]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#182022] mb-8">Frequently Asked Questions</h2>
          <div className="space-y-4">
            {homeFaqs.map((faq, idx) => (
              <div key={idx} className="bg-[#FAF9F6] rounded-2xl border border-[#E5E3DC] p-6">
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
