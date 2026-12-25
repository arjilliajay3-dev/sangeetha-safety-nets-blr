import type { Metadata, Viewport } from "next";
import Script from "next/script";
import Navbar from "@/components/navigation/Navbar";
import Footer from "@/components/navigation/Footer";
import StickyContactBar from "@/components/shared/StickyContactBar";
import CookieConsent from "@/components/ui/CookieConsent";
import "./globals.css";
import { siteConfig } from "@/data/site";
import { generateLocalBusinessSchema } from "@/utils/schema";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#0F3D3E",
};

export const metadata: Metadata = {
  title: {
    default: "Balcony Safety Nets & Invisible Grills in Bengaluru | Sangeetha Safety Nets",
    template: "%s | Sangeetha Safety Nets",
  },
  description:
    "Safety nets, invisible grills, and ceiling cloth hangers in Bengaluru by Sangeetha Enterprises (Marathahalli). Free site measurement and written quote: +91 99720 55520.",
  metadataBase: new URL(siteConfig.siteUrl),
  alternates: {
    canonical: "/",
  },
  verification: {
    google: process.env.NEXT_PUBLIC_GSC_VERIFICATION || "gbeqREWX5mErl8WrC3m2SZNQOaaKXyqTcZHSmU3Ea9I",
  },
  icons: {
    icon: [{ url: "/icon.svg", type: "image/svg+xml" }],
    shortcut: "/icon.svg",
    apple: [{ url: "/icon.svg", type: "image/svg+xml" }],
  },
  openGraph: {
    title: "Balcony Safety Nets & Invisible Grills in Bengaluru | Sangeetha Safety Nets",
    description:
      "Safety nets, invisible grills, and ceiling cloth hangers in Bengaluru by Sangeetha Enterprises (Marathahalli). Free site measurement and written quote.",
    url: siteConfig.siteUrl,
    siteName: siteConfig.name,
    images: [
      {
        url: "/images/sangeetha/sangeetha-balcony-safety-nets-marathahalli-bengaluru.webp",
        width: 1200,
        height: 630,
        alt: "Balcony safety net installation by Sangeetha Safety Nets in Bengaluru",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Balcony Safety Nets & Invisible Grills | Sangeetha Safety Nets",
    description:
      "Safety nets, invisible grills, and ceiling cloth hangers in Bengaluru. Free site measurement and written quote: +91 99720 55520.",
    images: ["/images/sangeetha/sangeetha-balcony-safety-nets-marathahalli-bengaluru.webp"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const localBusinessSchema = generateLocalBusinessSchema();
  const gtmId = process.env.NEXT_PUBLIC_GTM_ID || "GTM-KCKR8K87";
  const ga4Id = process.env.NEXT_PUBLIC_GA4_ID;
  const adsId = process.env.NEXT_PUBLIC_ADS_ID;

  return (
    <html lang="en-IN" className="scroll-smooth">
      <head>
        <meta
          name="google-site-verification"
          content={process.env.NEXT_PUBLIC_GSC_VERIFICATION || "gbeqREWX5mErl8WrC3m2SZNQOaaKXyqTcZHSmU3Ea9I"}
        />
        <link rel="icon" type="image/svg+xml" href="/icon.svg" />
        <link rel="apple-touch-icon" href="/icon.svg" />
      </head>
      <body className="antialiased bg-[#FAF9F6] text-[#182022] flex flex-col min-h-screen selection:bg-[#0F3D3E] selection:text-white">
        {/* Google Tag Manager (noscript) */}
        <noscript>
          <iframe
            src={`https://www.googletagmanager.com/ns.html?id=${gtmId}`}
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>

        {/* Google Tag Manager */}
        <Script
          strategy="afterInteractive"
          src={`https://www.googletagmanager.com/gtm.js?id=${gtmId}`}
        />
        <Script
          id="google-tag-manager-init"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              ${ga4Id ? `gtag('config', '${ga4Id}', { page_path: window.location.pathname });` : ""}
              ${adsId ? `gtag('config', '${adsId}');` : ""}
            `,
          }}
        />

        {/* LocalBusiness JSON-LD */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
        />

        <Navbar />
        <main className="flex-grow pb-20 md:pb-0">{children}</main>
        <Footer />
        <StickyContactBar />
        <CookieConsent />
      </body>
    </html>
  );
}
