"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { ShieldCheck } from "lucide-react";

export default function CookieConsent() {
  const [showBanner, setShowBanner] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem("sangeetha_cookie_consent");
    if (!consent) {
      const timer = setTimeout(() => setShowBanner(true), 1200);
      return () => clearTimeout(timer);
    }
  }, []);

  const acceptCookies = () => {
    localStorage.setItem("sangeetha_cookie_consent", "accepted");
    setShowBanner(false);
  };

  const declineCookies = () => {
    localStorage.setItem("sangeetha_cookie_consent", "declined");
    setShowBanner(false);
  };

  if (!showBanner) return null;

  return (
    <aside
      aria-label="Cookie notice"
      className="fixed bottom-20 left-4 right-4 md:bottom-6 md:left-6 md:right-auto md:max-w-md z-30 bg-[#0F3D3E] text-white p-5 rounded-2xl shadow-xl border border-white/15"
    >
      <div className="flex items-start gap-3">
        <ShieldCheck className="w-5 h-5 text-white shrink-0 mt-0.5" />
        <div className="text-xs text-slate-200 leading-relaxed">
          <p className="font-bold text-white mb-1">Cookie &amp; Privacy Notice</p>
          <p>
            We use standard cookies and analytics to understand website traffic. Read our{" "}
            <Link href="/privacy-policy" className="text-white underline font-semibold hover:text-slate-200">
              Privacy Policy
            </Link>
            .
          </p>
        </div>
      </div>
      <div className="flex items-center justify-end gap-2.5 mt-4 pt-3 border-t border-white/15">
        <button
          type="button"
          onClick={declineCookies}
          className="px-3.5 py-2 rounded-lg text-xs font-semibold text-slate-200 hover:text-white hover:bg-white/10 transition-colors cursor-pointer min-h-[40px]"
        >
          Decline
        </button>
        <button
          type="button"
          onClick={acceptCookies}
          className="px-4 py-2 rounded-lg text-xs font-bold bg-white text-[#0F3D3E] hover:bg-[#FAF9F6] transition-colors cursor-pointer min-h-[40px]"
        >
          Accept
        </button>
      </div>
    </aside>
  );
}
