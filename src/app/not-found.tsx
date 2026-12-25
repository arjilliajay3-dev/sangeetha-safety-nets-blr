import Link from "next/link";
import { ArrowLeft, Phone } from "lucide-react";
import { siteConfig } from "@/data/site";

export default function NotFound() {
  return (
    <div className="min-h-[70vh] bg-[#FAF9F6] flex items-center justify-center p-6 text-center">
      <div className="max-w-md w-full bg-white rounded-2xl p-8 sm:p-10 border border-[#E5E3DC] shadow-sm space-y-5">
        <p className="text-4xl font-extrabold text-[#0F3D3E]">404</p>
        <h1 className="text-2xl font-bold text-[#182022]">Page Not Found</h1>
        <p className="text-sm text-[#3D4648] leading-relaxed">
          The page you requested could not be found. Browse our services or return to the home page.
        </p>

        <div className="flex flex-col gap-3 pt-2">
          <Link
            href="/"
            className="w-full inline-flex items-center justify-center gap-2 bg-[#0F3D3E] hover:bg-[#092A2B] text-white font-bold py-3 px-4 rounded-xl text-sm transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Home</span>
          </Link>
          <Link
            href="/services"
            className="w-full inline-flex items-center justify-center bg-[#FAF9F6] hover:bg-slate-100 text-[#182022] border border-[#E5E3DC] font-semibold py-3 px-4 rounded-xl text-sm transition-colors"
          >
            View All Services
          </Link>
          <a
            href={siteConfig.phoneTel}
            className="inline-flex items-center justify-center gap-1.5 text-sm font-semibold text-[#0F3D3E] hover:underline pt-1"
          >
            <Phone className="w-4 h-4" />
            <span>Call {siteConfig.phoneDisplay}</span>
          </a>
        </div>
      </div>
    </div>
  );
}
