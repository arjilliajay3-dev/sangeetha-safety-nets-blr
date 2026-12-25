"use client";

import { useState } from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Send, CheckCircle2, AlertCircle, Loader2, Phone, MessageSquare } from "lucide-react";
import { trackFormSubmit, trackPhoneClick, trackWhatsAppClick } from "@/utils/analytics";
import { siteConfig } from "@/data/site";

const enquirySchema = z.object({
  name: z.string().trim().min(2, "Please enter your name (at least 2 characters)."),
  phone: z
    .string()
    .transform((val) => val.replace(/[\s\-()]/g, "").replace(/^(\+91|91|0)/, ""))
    .pipe(
      z.string().regex(/^[6-9]\d{9}$/, "Please enter a valid 10-digit Indian mobile number.")
    ),
  locality: z.string().trim().min(2, "Please enter your area or locality in Bengaluru."),
  service: z.string().min(1, "Please choose a service."),
  message: z.string().max(1000).optional(),
  website_url: z.string().optional(), // Honeypot
});

type EnquiryInputs = z.infer<typeof enquirySchema>;

const allowedServices = [
  { value: "balcony-safety-nets", label: "Balcony Safety Nets" },
  { value: "children-safety-nets", label: "Child Safety Nets" },
  { value: "pet-safety-nets", label: "Pet Safety Nets" },
  { value: "pigeon-safety-nets", label: "Pigeon Nets" },
  { value: "balcony-invisible-grills", label: "Invisible Grills (Balcony, Window, Staircase)" },
  { value: "ceiling-cloth-hangers", label: "Ceiling Cloth Drying Hangers" },
];

interface ContactFormProps {
  defaultService?: string;
}

export default function ContactForm({ defaultService = "" }: ContactFormProps) {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<EnquiryInputs>({
    resolver: zodResolver(enquirySchema),
    defaultValues: {
      name: "",
      phone: "",
      locality: "",
      service: defaultService,
      message: "",
      website_url: "",
    },
  });

  const onSubmit = async (data: EnquiryInputs) => {
    if (data.website_url) {
      setStatus("success");
      return;
    }

    setStatus("loading");

    const params =
      typeof window !== "undefined" ? new URLSearchParams(window.location.search) : null;
    const utmData = {
      utm_source: params?.get("utm_source") || "",
      utm_medium: params?.get("utm_medium") || "",
      utm_campaign: params?.get("utm_campaign") || "",
      gclid: params?.get("gclid") || "",
    };

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: data.name,
          phone: data.phone,
          locality: data.locality,
          service: data.service,
          message: data.message || "",
          ...utmData,
        }),
      });

      if (response.ok) {
        trackFormSubmit(data.service, data.locality);
        setStatus("success");
        reset();
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  return (
    <div className="bg-white rounded-2xl border border-[#E5E3DC] p-6 sm:p-8 shadow-sm">
      {status === "success" ? (
        <div className="py-8 text-center space-y-4">
          <div className="w-14 h-14 bg-[#EBF3F3] text-[#0F3D3E] rounded-full flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-8 h-8" />
          </div>
          <h3 className="text-xl font-bold text-[#182022]">Enquiry Submitted</h3>
          <p className="text-sm text-[#3D4648] max-w-md mx-auto leading-relaxed">
            Thank you for contacting {siteConfig.name}. Our team will get back to you to arrange a free site visit and measurement.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
            <a
              href={`${siteConfig.whatsappUrl}?text=${encodeURIComponent(
                "Hello Sangeetha Safety Nets, I just submitted an enquiry on your website."
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackWhatsAppClick("form_success")}
              className="inline-flex items-center gap-2 px-5 py-3 bg-[#15803D] hover:bg-[#166534] text-white text-sm font-bold rounded-xl transition-colors"
            >
              <MessageSquare className="w-4 h-4" />
              <span>Message on WhatsApp</span>
            </a>
            <button
              type="button"
              onClick={() => setStatus("idle")}
              className="px-5 py-3 bg-[#FAF9F6] border border-[#E5E3DC] text-[#182022] text-sm font-semibold rounded-xl hover:bg-slate-100 cursor-pointer"
            >
              Send Another Enquiry
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
          <div>
            <h3 className="text-xl font-bold text-[#182022]">Request a Free Site Visit &amp; Written Quote</h3>
            <p className="text-sm text-[#3D4648] mt-1">
              Site measurement and quotation are free. Work begins only after you review and accept the written quote.
            </p>
          </div>

          {status === "error" && (
            <div
              className="p-3.5 bg-red-50 border border-red-200 text-red-800 rounded-xl text-xs flex items-center gap-2.5"
              role="alert"
            >
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>
                Unable to submit right now. Please call{" "}
                <a href={siteConfig.phoneTel} className="underline font-bold">
                  {siteConfig.phoneDisplay}
                </a>{" "}
                directly.
              </span>
            </div>
          )}

          {/* Honeypot */}
          <input
            type="text"
            autoComplete="off"
            {...register("website_url")}
            className="hidden"
            tabIndex={-1}
            aria-hidden="true"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="enquiry-name" className="block text-xs font-bold text-[#182022] mb-1.5">
                Name *
              </label>
              <input
                id="enquiry-name"
                type="text"
                placeholder="Your full name"
                aria-required="true"
                aria-invalid={errors.name ? "true" : "false"}
                {...register("name")}
                className="w-full px-3.5 py-2.5 text-sm bg-[#FAF9F6] border border-[#E5E3DC] rounded-xl text-[#182022] focus:outline-none focus:ring-2 focus:ring-[#0F3D3E]/30 focus:border-[#0F3D3E]"
              />
              {errors.name && (
                <p className="text-xs text-red-700 mt-1" role="alert">
                  {errors.name.message}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="enquiry-phone" className="block text-xs font-bold text-[#182022] mb-1.5">
                Phone Number *
              </label>
              <input
                id="enquiry-phone"
                type="tel"
                placeholder="10-digit mobile number"
                aria-required="true"
                aria-invalid={errors.phone ? "true" : "false"}
                {...register("phone")}
                className="w-full px-3.5 py-2.5 text-sm bg-[#FAF9F6] border border-[#E5E3DC] rounded-xl text-[#182022] focus:outline-none focus:ring-2 focus:ring-[#0F3D3E]/30 focus:border-[#0F3D3E]"
              />
              {errors.phone && (
                <p className="text-xs text-red-700 mt-1" role="alert">
                  {errors.phone.message}
                </p>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="enquiry-locality" className="block text-xs font-bold text-[#182022] mb-1.5">
                Locality / Area in Bengaluru *
              </label>
              <input
                id="enquiry-locality"
                type="text"
                placeholder="e.g. Marathahalli, Doddanekundi"
                aria-required="true"
                aria-invalid={errors.locality ? "true" : "false"}
                {...register("locality")}
                className="w-full px-3.5 py-2.5 text-sm bg-[#FAF9F6] border border-[#E5E3DC] rounded-xl text-[#182022] focus:outline-none focus:ring-2 focus:ring-[#0F3D3E]/30 focus:border-[#0F3D3E]"
              />
              {errors.locality && (
                <p className="text-xs text-red-700 mt-1" role="alert">
                  {errors.locality.message}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="enquiry-service" className="block text-xs font-bold text-[#182022] mb-1.5">
                Service *
              </label>
              <select
                id="enquiry-service"
                aria-required="true"
                aria-invalid={errors.service ? "true" : "false"}
                {...register("service")}
                className="w-full px-3.5 py-2.5 text-sm bg-[#FAF9F6] border border-[#E5E3DC] rounded-xl text-[#182022] focus:outline-none focus:ring-2 focus:ring-[#0F3D3E]/30 focus:border-[#0F3D3E]"
              >
                <option value="">-- Select Service --</option>
                {allowedServices.map((item) => (
                  <option key={item.value} value={item.value}>
                    {item.label}
                  </option>
                ))}
              </select>
              {errors.service && (
                <p className="text-xs text-red-700 mt-1" role="alert">
                  {errors.service.message}
                </p>
              )}
            </div>
          </div>

          <div>
            <label htmlFor="enquiry-message" className="block text-xs font-bold text-[#182022] mb-1.5">
              Message (Optional)
            </label>
            <textarea
              id="enquiry-message"
              rows={3}
              placeholder="Share balcony count, approximate size, or preferred time to visit."
              {...register("message")}
              className="w-full px-3.5 py-2.5 text-sm bg-[#FAF9F6] border border-[#E5E3DC] rounded-xl text-[#182022] focus:outline-none focus:ring-2 focus:ring-[#0F3D3E]/30 focus:border-[#0F3D3E]"
            />
          </div>

          <p className="text-xs text-[#5C6668] leading-relaxed">
            Your contact details are used solely to arrange your site measurement and quote. Read our{" "}
            <Link href="/privacy-policy" className="text-[#0F3D3E] font-semibold underline hover:text-[#092A2B]">
              Privacy Policy
            </Link>
            .
          </p>

          <div className="flex flex-col sm:flex-row gap-3">
            <button
              type="submit"
              disabled={status === "loading"}
              className="flex-1 bg-[#0F3D3E] hover:bg-[#092A2B] text-white font-bold text-sm py-3.5 px-5 rounded-xl transition-colors flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60 min-h-[48px]"
            >
              {status === "loading" ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Submitting...</span>
                </>
              ) : (
                <>
                  <Send className="w-4 h-4" />
                  <span>Request Free Site Visit</span>
                </>
              )}
            </button>

            <a
              href={siteConfig.phoneTel}
              onClick={() => trackPhoneClick("contact_form_alt")}
              className="inline-flex items-center justify-center gap-2 border border-[#E5E3DC] bg-[#FAF9F6] hover:bg-slate-100 text-[#182022] font-bold text-sm py-3.5 px-5 rounded-xl transition-colors min-h-[48px]"
            >
              <Phone className="w-4 h-4 text-[#0F3D3E]" />
              <span>{siteConfig.phoneDisplay}</span>
            </a>
          </div>
        </form>
      )}
    </div>
  );
}
