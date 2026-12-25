import { siteConfig } from "@/data/site";
import { verifiedReviews } from "@/data/reviews";

export interface SchemaBreadcrumb {
  name: string;
  item: string;
}

export function generateLocalBusinessSchema() {
  const schema: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "HomeAndConstructionBusiness",
    "@id": `${siteConfig.siteUrl}/#localbusiness`,
    "name": siteConfig.name,
    "legalName": siteConfig.legalEntity,
    "founder": {
      "@type": "Person",
      "name": siteConfig.ownerName,
    },
    "url": siteConfig.siteUrl,
    "telephone": siteConfig.phoneDisplay,
    "email": siteConfig.email,
    "address": {
      "@type": "PostalAddress",
      "streetAddress": `${siteConfig.addressLine1}, ${siteConfig.addressLine2}`,
      "addressLocality": siteConfig.city,
      "addressRegion": siteConfig.state,
      "postalCode": siteConfig.postalCode,
      "addressCountry": "IN",
    },
    "openingHoursSpecification": {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday",
      ],
      "opens": "00:00",
      "closes": "23:59",
    },
    "areaServed": {
      "@type": "City",
      "name": "Bengaluru",
    },
    "sameAs": [siteConfig.whatsappUrl],
  };

  if (verifiedReviews.length > 0) {
    schema.review = verifiedReviews.map((r) => ({
      "@type": "Review",
      "author": { "@type": "Person", "name": r.name },
      "datePublished": r.date,
      "reviewBody": r.text,
    }));
  }

  return schema;
}

export function generateBreadcrumbSchema(items: SchemaBreadcrumb[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": items.map((crumb, idx) => ({
      "@type": "ListItem",
      "position": idx + 1,
      "name": crumb.name,
      "item": crumb.item.startsWith("http")
        ? crumb.item
        : `${siteConfig.siteUrl}${crumb.item.startsWith("/") ? "" : "/"}${crumb.item}`,
    })),
  };
}

export function generateServiceSchema(serviceName: string, description: string, slug: string) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${siteConfig.siteUrl}/services/${slug}#service`,
    "name": serviceName,
    "serviceType": serviceName,
    "description": description,
    "provider": {
      "@type": "HomeAndConstructionBusiness",
      "@id": `${siteConfig.siteUrl}/#localbusiness`,
      "name": siteConfig.name,
      "legalName": siteConfig.legalEntity,
      "telephone": siteConfig.phoneDisplay,
      "email": siteConfig.email,
      "address": {
        "@type": "PostalAddress",
        "streetAddress": `${siteConfig.addressLine1}, ${siteConfig.addressLine2}`,
        "addressLocality": siteConfig.city,
        "addressRegion": siteConfig.state,
        "postalCode": siteConfig.postalCode,
        "addressCountry": "IN",
      },
    },
    "areaServed": {
      "@type": "City",
      "name": "Bengaluru",
    },
  };
}

export function generateFAQSchema(faqs: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqs.map((faq) => ({
      "@type": "Question",
      "name": faq.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": faq.answer,
      },
    })),
  };
}

export function generateArticleSchema(
  title: string,
  description: string,
  datePublished: string,
  slug: string
) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": title,
    "description": description,
    "datePublished": datePublished,
    "author": {
      "@type": "Person",
      "name": siteConfig.ownerName,
    },
    "publisher": {
      "@type": "Organization",
      "name": siteConfig.legalEntity,
    },
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": `${siteConfig.siteUrl}/blog/${slug}`,
    },
  };
}
