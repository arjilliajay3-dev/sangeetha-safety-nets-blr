import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2, ArrowRight, Phone, MessageSquare } from "lucide-react";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "Enquiry Received | Sangeetha Safety Nets",
  description: "Your enquiry has been received by Sangeetha Safety Nets, Marathahalli, Bengaluru.",
  robots: { index: false, follow: true },
  alternates: { canonical: "/thank-you" },
};

export default function ThankYouPage() {
  return (
    <div className="min-h-[70vh] bg-[#FAF9F6] flex items-center justify-center p-6 text-center">
      <div className="max-w-md w-full bg-white rounded-2xl p-8 border border-[#E5E3DC] shadow-sm space-y-5">
        <div className="w-14 h-14 bg-[#EBF3F3] text-[#0F3D3E] rounded-full flex items-center justify-center mx-auto">
          <CheckCircle2 className="w-8 h-8" />
        </div>
        <h1 className="text-2xl font-extrabold text-[#182022]">Enquiry Received</h1>
        <p className="text-sm text-[#3D4648] leading-relaxed">
          Thank you for contacting {siteConfig.name} ({siteConfig.legalEntity}). We will reach out to coordinate your site measurement.
        </p>

        <div className="grid grid-cols-2 gap-3 pt-2">
          <a
            href={siteConfig.phoneTel}
            className="flex items-center justify-center gap-2 border border-[#E5E3DC] bg-[#FAF9F6] text-[#182022] py-3 rounded-xl text-xs font-bold"
          >
            <Phone className="w-4 h-4 text-[#0F3D3E]" />
            <span>Call Now</span>
          </a>
          <a
            href={siteConfig.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 bg-[#15803D] text-white py-3 rounded-xl text-xs font-bold"
          >
            <MessageSquare className="w-4 h-4" />
            <span>WhatsApp</span>
          </a>
        </div>

        <Link
          href="/"
          className="w-full inline-flex items-center justify-center gap-2 bg-[#0F3D3E] hover:bg-[#092A2B] text-white font-bold py-3 rounded-xl text-sm transition-colors"
        >
          <span>Return to Home</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </div>
  );
}
