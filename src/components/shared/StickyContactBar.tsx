"use client";

import { useEffect, useState } from "react";
import { Phone, MessageSquare } from "lucide-react";
import { siteConfig } from "@/data/site";
import { trackPhoneClick, trackWhatsAppClick } from "@/utils/analytics";

export default function StickyContactBar() {
  const [isVisible, setIsVisible] = useState(false);
  const [isKeyboardOpen, setIsKeyboardOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsVisible(window.scrollY > 140);
    };

    const handleFocusIn = (e: FocusEvent) => {
      const target = e.target as HTMLElement;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.tagName === "SELECT" ||
          target.isContentEditable)
      ) {
        setIsKeyboardOpen(true);
      }
    };

    const handleFocusOut = () => {
      setIsKeyboardOpen(false);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("focusin", handleFocusIn);
    window.addEventListener("focusout", handleFocusOut);

    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("focusin", handleFocusIn);
      window.removeEventListener("focusout", handleFocusOut);
    };
  }, []);

  if (!isVisible || isKeyboardOpen) {
    return null;
  }

  const whatsappUrl = `${siteConfig.whatsappUrl}?text=${encodeURIComponent(
    "Hello Sangeetha Safety Nets, I would like to request a free site measurement in Bengaluru."
  )}`;

  return (
    <aside
      aria-label="Mobile quick contact bar"
      className="fixed bottom-0 left-0 right-0 z-40 md:hidden bg-white border-t border-[#E5E3DC] shadow-[0_-4px_16px_rgba(0,0,0,0.08)] px-3 pt-2 pb-[max(0.5rem,env(safe-area-inset-bottom))]"
    >
      <div className="grid grid-cols-2 gap-2.5 max-w-lg mx-auto">
        <a
          href={siteConfig.phoneTel}
          data-track-cta="phone"
          onClick={() => trackPhoneClick("sticky_bar")}
          aria-label={`Call ${siteConfig.name} at ${siteConfig.phoneDisplay}`}
          className="flex items-center justify-center gap-2 bg-[#0F3D3E] hover:bg-[#092A2B] text-white font-bold text-sm h-12 rounded-xl transition-colors"
        >
          <Phone className="w-4 h-4 shrink-0" />
          <span>Call Now</span>
        </a>

        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          data-track-cta="whatsapp"
          onClick={() => trackWhatsAppClick("sticky_bar")}
          aria-label="Chat on WhatsApp with Sangeetha Safety Nets"
          className="flex items-center justify-center gap-2 bg-[#15803D] hover:bg-[#166534] text-white font-bold text-sm h-12 rounded-xl transition-colors"
        >
          <MessageSquare className="w-4 h-4 shrink-0" />
          <span>WhatsApp</span>
        </a>
      </div>
    </aside>
  );
}
