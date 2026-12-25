import Link from "next/link";
import { Phone, Mail, MapPin, User, Clock, ShieldCheck } from "lucide-react";
import Logo from "../ui/Logo";
import { siteConfig } from "@/data/site";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#0F3D3E] text-slate-200 pt-14 pb-8 border-t border-[#092A2B]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-10 border-b border-white/15">
          {/* Column 1: Legal Identity & Owner */}
          <div className="space-y-4">
            <Logo variant="light" />
            <p className="text-sm text-slate-200 leading-relaxed">
              {siteConfig.name} (operated by {siteConfig.legalEntity}) installs balcony safety nets, child safety nets, pet safety nets, pigeon nets, invisible grills, and ceiling cloth drying hangers in Bengaluru.
            </p>
            <div className="text-xs text-slate-300 space-y-1.5 pt-1">
              <p className="flex items-center gap-2">
                <User className="w-3.5 h-3.5 shrink-0" />
                <span>Proprietor: {siteConfig.ownerName}</span>
              </p>
              <p className="flex items-center gap-2">
                <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
                <span>
                  {siteConfig.yearsInBusiness} Experience &bull; {siteConfig.warrantyYears}
                </span>
              </p>
              {siteConfig.gstOrUdyam && (
                <p>Registration: {siteConfig.gstOrUdyam}</p>
              )}
            </div>
          </div>

          {/* Column 2: Services */}
          <div>
            <h3 className="text-white font-bold text-sm uppercase tracking-wider mb-4">
              Services
            </h3>
            <ul className="space-y-2.5 text-sm">
              {[
                { label: "Balcony Safety Nets", href: "/services/balcony-safety-nets" },
                { label: "Child Safety Nets", href: "/services/children-safety-nets" },
                { label: "Pet Safety Nets", href: "/services/pet-safety-nets" },
                { label: "Pigeon Nets", href: "/services/pigeon-safety-nets" },
                { label: "Invisible Grills", href: "/services/balcony-invisible-grills" },
                { label: "Ceiling Cloth Drying Hangers", href: "/services/ceiling-cloth-hangers" },
              ].map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-slate-200 hover:text-white hover:underline transition-colors">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Information & Policies */}
          <div>
            <h3 className="text-white font-bold text-sm uppercase tracking-wider mb-4">
              Information &amp; Policies
            </h3>
            <ul className="space-y-2.5 text-sm">
              {[
                { label: "About Us", href: "/about" },
                { label: "How We Work", href: "/how-we-work" },
                { label: "Service Areas", href: "/service-areas" },
                { label: "Gallery", href: "/gallery" },
                { label: "Materials & Blog Guides", href: "/blog" },
                { label: "Warranty & Service Terms", href: "/warranty" },
                { label: "Cancellation & Refund Policy", href: "/refund-policy" },
              ].map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-slate-200 hover:text-white hover:underline transition-colors">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Verified Contact Details */}
          <div>
            <h3 className="text-white font-bold text-sm uppercase tracking-wider mb-4">
              Business Address &amp; Contact
            </h3>
            <ul className="space-y-3.5 text-sm text-slate-200">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 shrink-0 mt-1 text-white" />
                <span>
                  <strong className="block text-white">{siteConfig.legalEntity}</strong>
                  {siteConfig.fullAddress}
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 shrink-0 text-white" />
                <a
                  href={siteConfig.phoneTel}
                  className="font-semibold text-white hover:underline py-1"
                >
                  {siteConfig.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 shrink-0 text-white" />
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="hover:text-white hover:underline break-all"
                >
                  {siteConfig.email}
                </a>
              </li>
              <li className="flex items-center gap-2.5 text-xs text-slate-200 pt-1">
                <Clock className="w-4 h-4 shrink-0 text-white" />
                <span>Working Hours: {siteConfig.workingHours}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Legal Bottom Row */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-300">
          <p>
            © {currentYear} {siteConfig.legalEntity} ({siteConfig.name}). All rights reserved.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-5">
            <Link href="/privacy-policy" className="hover:text-white hover:underline">
              Privacy Policy
            </Link>
            <Link href="/terms-and-conditions" className="hover:text-white hover:underline">
              Terms &amp; Conditions
            </Link>
            <Link href="/warranty" className="hover:text-white hover:underline">
              Warranty &amp; Service Terms
            </Link>
            <Link href="/refund-policy" className="hover:text-white hover:underline">
              Refund Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
