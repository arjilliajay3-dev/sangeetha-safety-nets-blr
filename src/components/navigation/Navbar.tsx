"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Phone, Mail, ChevronDown, MapPin, Clock } from "lucide-react";
import Logo from "../ui/Logo";
import { trackPhoneClick, trackWhatsAppClick } from "@/utils/analytics";
import { siteConfig } from "@/data/site";

const serviceNavItems = [
  { name: "Balcony Safety Nets", href: "/services/balcony-safety-nets" },
  { name: "Child Safety Nets", href: "/services/children-safety-nets" },
  { name: "Pet Safety Nets", href: "/services/pet-safety-nets" },
  { name: "Pigeon Nets", href: "/services/pigeon-safety-nets" },
  { name: "Invisible Grills", href: "/services/balcony-invisible-grills" },
  { name: "Ceiling Cloth Drying Hangers", href: "/services/ceiling-cloth-hangers" },
];

const mainNavLinks = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services", hasDropdown: true },
  { label: "How We Work", href: "/how-we-work" },
  { label: "Warranty", href: "/warranty" },
  { label: "Service Areas", href: "/service-areas" },
  { label: "Gallery", href: "/gallery" },
  { label: "About", href: "/about" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesDropdownOpen, setServicesDropdownOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setServicesDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const closeAll = () => {
    setMobileMenuOpen(false);
    setServicesDropdownOpen(false);
    setMobileServicesOpen(false);
  };

  const whatsappHref = `${siteConfig.whatsappUrl}?text=${encodeURIComponent(
    "Hello Sangeetha Safety Nets, I would like to ask about a free site measurement and quote."
  )}`;

  return (
    <header className="sticky top-0 z-50 w-full bg-white border-b border-[#E5E3DC]">
      {/* Top Utility Bar */}
      <div className="bg-[#0F3D3E] text-white text-xs py-2 px-4">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-4">
            <a
              href={siteConfig.phoneTel}
              onClick={() => trackPhoneClick("header_top")}
              className="inline-flex items-center gap-1.5 font-semibold hover:text-slate-200 transition-colors"
            >
              <Phone className="w-3.5 h-3.5 shrink-0" />
              <span>{siteConfig.phoneDisplay}</span>
            </a>
            <span className="hidden lg:inline-flex items-center gap-1.5 text-slate-200">
              <MapPin className="w-3.5 h-3.5 shrink-0" />
              <span>Karthik Nagar, Doddanekundi, Marathahalli, Bengaluru 560037</span>
            </span>
          </div>

          <div className="flex items-center gap-4">
            <span className="hidden sm:inline-flex items-center gap-1 text-slate-200 font-medium">
              <Clock className="w-3.5 h-3.5 shrink-0" />
              <span>{siteConfig.workingHours}</span>
            </span>
            <a
              href={`mailto:${siteConfig.email}`}
              className="hidden sm:inline-flex items-center gap-1.5 text-slate-200 hover:text-white transition-colors"
            >
              <Mail className="w-3.5 h-3.5 shrink-0" />
              <span>{siteConfig.email}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Primary Navigation Row */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        <Logo variant="dark" />

        {/* Desktop Nav */}
        <nav className="hidden xl:flex items-center gap-5" aria-label="Main navigation">
          {mainNavLinks.map((link) => {
            const isActive = pathname === link.href || (link.href !== "/" && pathname?.startsWith(link.href));

            if (link.hasDropdown) {
              return (
                <div key={link.label} className="relative" ref={dropdownRef}>
                  <button
                    type="button"
                    onClick={() => setServicesDropdownOpen((prev) => !prev)}
                    aria-expanded={servicesDropdownOpen}
                    className={`inline-flex items-center gap-1 text-sm font-semibold py-2 transition-colors cursor-pointer ${
                      isActive ? "text-[#0F3D3E]" : "text-[#3D4648] hover:text-[#0F3D3E]"
                    }`}
                  >
                    <span>{link.label}</span>
                    <ChevronDown
                      className={`w-4 h-4 transition-transform ${servicesDropdownOpen ? "rotate-180" : ""}`}
                    />
                  </button>

                  {servicesDropdownOpen && (
                    <div className="absolute left-0 top-full mt-2 w-72 bg-white rounded-2xl border border-[#E5E3DC] shadow-xl p-2 z-50">
                      <Link
                        href="/services"
                        onClick={closeAll}
                        className="block px-3.5 py-2.5 rounded-xl text-xs font-bold text-[#0F3D3E] hover:bg-[#EBF3F3] transition-colors"
                      >
                        All Services Overview
                      </Link>
                      <div className="my-1 border-t border-[#E5E3DC]" />
                      {serviceNavItems.map((item) => (
                        <Link
                          key={item.href}
                          href={item.href}
                          onClick={closeAll}
                          className="block px-3.5 py-2.5 rounded-xl text-sm font-medium text-[#182022] hover:bg-[#FAF9F6] hover:text-[#0F3D3E] transition-colors"
                        >
                          {item.name}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              );
            }

            return (
              <Link
                key={link.href}
                href={link.href}
                className={`text-sm font-semibold py-2 transition-colors ${
                  isActive
                    ? "text-[#0F3D3E] border-b-2 border-[#A9442B]"
                    : "text-[#3D4648] hover:text-[#0F3D3E]"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Desktop CTA Buttons */}
        <div className="hidden lg:flex items-center gap-2.5 shrink-0">
          <a
            href={siteConfig.phoneTel}
            onClick={() => trackPhoneClick("header_cta")}
            className="inline-flex items-center gap-1.5 bg-[#0F3D3E] hover:bg-[#092A2B] text-white text-xs font-bold px-4 py-2.5 rounded-xl transition-colors"
          >
            <Phone className="w-3.5 h-3.5" />
            <span>Call</span>
          </a>
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackWhatsAppClick("header_cta")}
            className="inline-flex items-center gap-1.5 bg-[#15803D] hover:bg-[#166534] text-white text-xs font-bold px-4 py-2.5 rounded-xl transition-colors"
          >
            <span>WhatsApp</span>
          </a>
        </div>

        {/* Mobile Hamburger */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          className="xl:hidden p-2.5 rounded-xl text-[#0F3D3E] hover:bg-[#FAF9F6] cursor-pointer min-h-[44px] min-w-[44px] flex items-center justify-center"
          aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={mobileMenuOpen}
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="xl:hidden bg-white border-t border-[#E5E3DC] px-4 py-5 space-y-2 max-h-[80vh] overflow-y-auto">
          {mainNavLinks.map((link) => {
            if (link.hasDropdown) {
              return (
                <div key={link.label} className="border-b border-[#E5E3DC]/60 pb-2">
                  <button
                    type="button"
                    onClick={() => setMobileServicesOpen((prev) => !prev)}
                    className="w-full flex items-center justify-between py-2.5 text-base font-semibold text-[#182022] cursor-pointer"
                  >
                    <span>Services</span>
                    <ChevronDown
                      className={`w-5 h-5 transition-transform ${mobileServicesOpen ? "rotate-180" : ""}`}
                    />
                  </button>
                  {mobileServicesOpen && (
                    <div className="pl-3 space-y-1 pb-2">
                      <Link
                        href="/services"
                        onClick={closeAll}
                        className="block py-2 text-sm font-bold text-[#0F3D3E]"
                      >
                        All Services Overview
                      </Link>
                      {serviceNavItems.map((item) => (
                        <Link
                          key={item.href}
                          href={item.href}
                          onClick={closeAll}
                          className="block py-2 text-sm text-[#3D4648]"
                        >
                          {item.name}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              );
            }

            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={closeAll}
                className="block py-2.5 text-base font-semibold text-[#182022] border-b border-[#E5E3DC]/60"
              >
                {link.label}
              </Link>
            );
          })}

          <div className="pt-3 grid grid-cols-2 gap-2.5">
            <a
              href={siteConfig.phoneTel}
              onClick={() => trackPhoneClick("mobile_drawer")}
              className="flex items-center justify-center gap-2 bg-[#0F3D3E] text-white font-bold text-sm py-3 rounded-xl"
            >
              <Phone className="w-4 h-4" />
              <span>Call Now</span>
            </a>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackWhatsAppClick("mobile_drawer")}
              className="flex items-center justify-center gap-2 bg-[#15803D] text-white font-bold text-sm py-3 rounded-xl"
            >
              <span>WhatsApp</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
