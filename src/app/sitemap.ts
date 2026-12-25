import { MetadataRoute } from "next";
import { servicesData } from "@/utils/servicesData";
import { blogData } from "@/utils/blogData";
import { siteConfig } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = siteConfig.siteUrl;
  const now = new Date();

  const staticRoutes = [
    { path: "", priority: 1.0 },
    { path: "/about", priority: 0.8 },
    { path: "/services", priority: 0.9 },
    { path: "/how-we-work", priority: 0.85 },
    { path: "/warranty", priority: 0.7 },
    { path: "/refund-policy", priority: 0.6 },
    { path: "/gallery", priority: 0.7 },
    { path: "/service-areas", priority: 0.8 },
    { path: "/contact", priority: 0.9 },
    { path: "/blog", priority: 0.8 },
    { path: "/privacy-policy", priority: 0.5 },
    { path: "/terms-and-conditions", priority: 0.5 },
  ].map((item) => ({
    url: `${baseUrl}${item.path}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: item.priority,
  }));

  const serviceRoutes = Object.keys(servicesData).map((slug) => ({
    url: `${baseUrl}/services/${slug}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: 0.9,
  }));

  const blogRoutes = Object.keys(blogData).map((slug) => ({
    url: `${baseUrl}/blog/${slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.75,
  }));

  return [...staticRoutes, ...serviceRoutes, ...blogRoutes];
}
