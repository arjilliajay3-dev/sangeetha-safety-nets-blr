import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { Home, Phone, MessageSquare, CheckCircle2, AlertCircle, Wrench, ArrowRight } from "lucide-react";
import { servicesData, servicesList } from "@/utils/servicesData";
import { generateBreadcrumbSchema, generateServiceSchema, generateFAQSchema } from "@/utils/schema";
import ContactForm from "@/components/forms/ContactForm";
import ServiceSchematic from "@/components/ui/ServiceSchematic";
import { siteConfig } from "@/data/site";

interface PageProps {
  params: Promise<{ service: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { service } = await params;
  const serviceDetail = servicesData[service];

  if (!serviceDetail) {
    return { title: "Service Not Found | Sangeetha Safety Nets" };
  }

  return {
    title: serviceDetail.metaTitle,
    description: serviceDetail.metaDescription,
    alternates: {
      canonical: `https://sangeethasafetynets.in/services/${service}`,
    },
    openGraph: {
      title: serviceDetail.metaTitle,
      description: serviceDetail.metaDescription,
      url: `https://sangeethasafetynets.in/services/${service}`,
      images: [
        {
          url: serviceDetail.image,
          width: 1200,
          height: 630,
          alt: serviceDetail.imageAlt,
        },
      ],
      type: "website",
    },
  };
}

export async function generateStaticParams() {
  return Object.keys(servicesData).map((slug) => ({ service: slug }));
}

export default async function ServiceDetailPage({ params }: PageProps) {
  const { service } = await params;
  const serviceDetail = servicesData[service];

  if (!serviceDetail) {
    notFound();
  }

  const otherServices = servicesList.filter((s) => s.slug !== serviceDetail.slug);

  const breadcrumbLinks = [
    { name: "Home", item: "/" },
    { name: "Services", item: "/services" },
    { name: serviceDetail.name, item: `/services/${serviceDetail.slug}` },
  ];

  const whatsappHref = `${siteConfig.whatsappUrl}?text=${encodeURIComponent(
    `Hello Sangeetha Safety Nets, I would like a free site measurement for ${serviceDetail.name} in Bengaluru.`
  )}`;

  return (
    <div className="bg-[#FAF9F6] min-h-screen py-12">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(generateBreadcrumbSchema(breadcrumbLinks)) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            generateServiceSchema(serviceDetail.name, serviceDetail.summary, serviceDetail.slug)
          ),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(generateFAQSchema(serviceDetail.faqs)) }}
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <nav className="flex items-center gap-2 text-xs font-semibold text-[#5C6668]" aria-label="Breadcrumb">
          <Link href="/" className="hover:text-[#0F3D3E] inline-flex items-center gap-1">
            <Home className="w-3.5 h-3.5" />
            <span>Home</span>
          </Link>
          <span>/</span>
          <Link href="/services" className="hover:text-[#0F3D3E]">
            Services
          </Link>
          <span>/</span>
          <span className="text-[#182022] font-bold">{serviceDetail.name}</span>
        </nav>

        {/* Service Hero with Real Photo */}
        <header className="bg-white rounded-2xl border border-[#E5E3DC] p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-5">
            <span className="inline-block text-xs font-bold text-[#A9442B] bg-[#FBF4F1] px-3 py-1 rounded-md">
              {serviceDetail.shortTag}
            </span>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-[#182022] tracking-tight">
              {serviceDetail.headline}
            </h1>
            <p className="text-base text-[#3D4648] leading-relaxed">
              {serviceDetail.summary}
            </p>
            <p className="text-xs text-[#5C6668]">
              Free site visit and opening measurement by {siteConfig.legalEntity} (Marathahalli, Bengaluru) &bull; {siteConfig.workingHours} &bull; {siteConfig.warrantyYears}.
            </p>

            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href={siteConfig.phoneTel}
                className="inline-flex items-center justify-center gap-2 bg-[#0F3D3E] hover:bg-[#092A2B] text-white font-bold text-sm px-6 py-3.5 rounded-xl transition-colors min-h-[48px]"
              >
                <Phone className="w-4 h-4" />
                <span>Call {siteConfig.phoneDisplay}</span>
              </a>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-[#15803D] hover:bg-[#166534] text-white font-bold text-sm px-6 py-3.5 rounded-xl transition-colors min-h-[48px]"
              >
                <MessageSquare className="w-4 h-4" />
                <span>WhatsApp for Free Visit</span>
              </a>
              <Link
                href="/how-we-work"
                className="inline-flex items-center justify-center gap-2 border border-[#E5E3DC] bg-[#FAF9F6] hover:bg-slate-100 text-[#182022] font-bold text-sm px-5 py-3.5 rounded-xl transition-colors min-h-[48px]"
              >
                <span>How Our Process Works</span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative aspect-[4/3] w-full rounded-2xl overflow-hidden border border-[#E5E3DC] bg-[#FAF9F6]">
              <Image
                src={serviceDetail.image}
                alt={serviceDetail.imageAlt}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
              />
            </div>
          </div>
        </header>

        {/* Real Site Photos Strip */}
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-[#182022]">Installation Photos</h2>
            <Link href="/gallery" className="text-xs font-bold text-[#0F3D3E] hover:underline">
              Open full gallery →
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {serviceDetail.galleryImages.map((img, idx) => (
              <figure key={idx} className="bg-white rounded-2xl border border-[#E5E3DC] overflow-hidden">
                <div className="relative aspect-[4/3] w-full bg-[#FAF9F6]">
                  <Image
                    src={img.src}
                    alt={img.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover"
                  />
                </div>
                <figcaption className="p-3.5 text-xs text-[#3D4648] font-medium">
                  {img.caption}
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        {/* 1. What It Is & 2. Materials Used */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <section className="bg-white rounded-2xl border border-[#E5E3DC] p-6 sm:p-8 space-y-3">
            <h2 className="text-xl font-bold text-[#182022]">What It Is</h2>
            <p className="text-sm text-[#3D4648] leading-relaxed">{serviceDetail.whatItIs}</p>
          </section>

          <section className="bg-white rounded-2xl border border-[#E5E3DC] p-6 sm:p-8 space-y-3">
            <h2 className="text-xl font-bold text-[#182022]">Materials Used</h2>
            <ul className="space-y-2.5 text-sm text-[#3D4648]">
              {serviceDetail.materialsUsed.map((mat, i) => (
                <li key={i} className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#0F3D3E] shrink-0 mt-1" />
                  <span>{mat}</span>
                </li>
              ))}
            </ul>
            <Link
              href="/blog/popular-safety-net-and-invisible-grill-materials-grades"
              className="inline-block text-xs font-bold text-[#0F3D3E] hover:underline pt-1"
            >
              Read our guide on material types &amp; steel grades →
            </Link>
          </section>
        </div>

        {/* 3. Who It Suits & 4. How Installation Works */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <section className="bg-white rounded-2xl border border-[#E5E3DC] p-6 sm:p-8 space-y-3">
            <h2 className="text-xl font-bold text-[#182022]">Who It Suits</h2>
            <ul className="space-y-2.5 text-sm text-[#3D4648]">
              {serviceDetail.whoItSuits.map((item, i) => (
                <li key={i} className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#0F3D3E] shrink-0 mt-1" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="bg-white rounded-2xl border border-[#E5E3DC] p-6 sm:p-8 space-y-3">
            <h2 className="text-xl font-bold text-[#182022] flex items-center gap-2">
              <Wrench className="w-5 h-5 text-[#0F3D3E]" />
              <span>How Installation Works</span>
            </h2>
            <ol className="space-y-2.5 text-sm text-[#3D4648] list-decimal pl-5">
              {serviceDetail.howInstallationWorks.map((step, i) => (
                <li key={i} className="leading-relaxed">
                  {step}
                </li>
              ))}
            </ol>
          </section>
        </div>

        {/* Installation Layout Diagram & On-Site Sample Note */}
        <section className="bg-white rounded-2xl border border-[#E5E3DC] p-6 sm:p-8 space-y-3">
          <h2 className="text-lg font-bold text-[#182022]">Structural Fitting Layout &amp; On-Site Samples</h2>
          <ServiceSchematic serviceSlug={serviceDetail.slug} title={serviceDetail.name} />
          <p className="text-xs text-[#3D4648]">{serviceDetail.sampleNote}</p>
        </section>

        {/* 5. What It Does NOT Do & 6. Maintenance Notes */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <section className="bg-[#FBF4F1] rounded-2xl border border-[#E5E3DC] p-6 sm:p-8 space-y-3">
            <h2 className="text-xl font-bold text-[#182022] flex items-center gap-2">
              <AlertCircle className="w-5 h-5 text-[#A9442B]" />
              <span>What It Does NOT Do (Important Limits)</span>
            </h2>
            <ul className="space-y-2.5 text-sm text-[#3D4648] list-disc pl-5">
              {serviceDetail.whatItDoesNotDo.map((lim, i) => (
                <li key={i} className="leading-relaxed">
                  {lim}
                </li>
              ))}
            </ul>
          </section>

          <section className="bg-white rounded-2xl border border-[#E5E3DC] p-6 sm:p-8 space-y-3">
            <h2 className="text-xl font-bold text-[#182022]">Maintenance Notes</h2>
            <ul className="space-y-2.5 text-sm text-[#3D4648] list-disc pl-5">
              {serviceDetail.maintenanceNotes.map((note, i) => (
                <li key={i} className="leading-relaxed">
                  {note}
                </li>
              ))}
            </ul>
          </section>
        </div>

        {/* Service FAQs */}
        <section className="bg-white rounded-2xl border border-[#E5E3DC] p-6 sm:p-8 space-y-5">
          <h2 className="text-2xl font-bold text-[#182022]">
            Common Questions About {serviceDetail.name}
          </h2>
          <div className="space-y-4">
            {serviceDetail.faqs.map((faq, idx) => (
              <div key={idx} className="border-b border-[#E5E3DC] last:border-b-0 pb-4 last:pb-0">
                <h3 className="text-base font-bold text-[#182022] mb-1.5">{faq.question}</h3>
                <p className="text-sm text-[#3D4648] leading-relaxed">{faq.answer}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Other Services */}
        <section className="space-y-4">
          <h2 className="text-xl font-bold text-[#182022]">Other Services We Install</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {otherServices.map((srv) => (
              <Link
                key={srv.slug}
                href={`/services/${srv.slug}`}
                className="bg-white rounded-xl border border-[#E5E3DC] p-4 hover:border-[#0F3D3E] transition-colors flex items-center justify-between"
              >
                <span className="text-sm font-bold text-[#182022]">{srv.name}</span>
                <ArrowRight className="w-4 h-4 text-[#0F3D3E]" />
              </Link>
            ))}
          </div>
        </section>

        <ContactForm defaultService={serviceDetail.slug} />
      </div>
    </div>
  );
}
