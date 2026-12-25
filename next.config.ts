import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  trailingSlash: false,
  images: {
    deviceSizes: [375, 640, 750, 828, 1080, 1200, 1920],
    imageSizes: [16, 32, 64, 96, 128, 256, 384, 512],
    formats: ["image/avif", "image/webp"],
    minimumCacheTTL: 31536000,
    qualities: [60, 70, 75, 85],
  },
  async redirects() {
    return [
      // Removed pricing page -> How We Work / Site Measurement
      {
        source: "/pricing",
        destination: "/how-we-work",
        statusCode: 301,
      },
      // Consolidate service category hubs
      {
        source: "/services/safety-nets",
        destination: "/services",
        statusCode: 301,
      },
      {
        source: "/services/cloth-hangers",
        destination: "/services/ceiling-cloth-hangers",
        statusCode: 301,
      },
      {
        source: "/services/invisible-grills",
        destination: "/services/balcony-invisible-grills",
        statusCode: 301,
      },
      // Service slug aliases & consolidated variants
      {
        source: "/services/child-safety-nets",
        destination: "/services/children-safety-nets",
        statusCode: 301,
      },
      {
        source: "/services/pigeon-nets",
        destination: "/services/pigeon-safety-nets",
        statusCode: 301,
      },
      {
        source: "/services/window-invisible-grills",
        destination: "/services/balcony-invisible-grills",
        statusCode: 301,
      },
      {
        source: "/services/staircase-invisible-grills",
        destination: "/services/balcony-invisible-grills",
        statusCode: 301,
      },
      {
        source: "/services/children-invisible-grills",
        destination: "/services/balcony-invisible-grills",
        statusCode: 301,
      },
      {
        source: "/services/pet-invisible-grills",
        destination: "/services/balcony-invisible-grills",
        statusCode: 301,
      },
      {
        source: "/services/balcony-cloth-hangers",
        destination: "/services/ceiling-cloth-hangers",
        statusCode: 301,
      },
      {
        source: "/services/wall-mounted-cloth-hangers",
        destination: "/services/ceiling-cloth-hangers",
        statusCode: 301,
      },
      // Removed services not offered
      {
        source: "/services/construction-safety-nets",
        destination: "/services",
        statusCode: 301,
      },
      {
        source: "/services/cricket-nets",
        destination: "/services",
        statusCode: 301,
      },
      {
        source: "/services/sports-nets",
        destination: "/services",
        statusCode: 301,
      },
      {
        source: "/services/monkey-safety-nets",
        destination: "/services/balcony-safety-nets",
        statusCode: 301,
      },
      {
        source: "/services/duct-area-safety-nets",
        destination: "/services/balcony-safety-nets",
        statusCode: 301,
      },
      {
        source: "/services/anti-bird-spikes",
        destination: "/services/pigeon-safety-nets",
        statusCode: 301,
      },
      {
        source: "/services/mosquito-nets",
        destination: "/services",
        statusCode: 301,
      },
      // Old nested service + area programmatic pages
      {
        source: "/services/balcony-safety-nets/:area",
        destination: "/services/balcony-safety-nets",
        statusCode: 301,
      },
      {
        source: "/services/children-safety-nets/:area",
        destination: "/services/children-safety-nets",
        statusCode: 301,
      },
      {
        source: "/services/pet-safety-nets/:area",
        destination: "/services/pet-safety-nets",
        statusCode: 301,
      },
      {
        source: "/services/pigeon-safety-nets/:area",
        destination: "/services/pigeon-safety-nets",
        statusCode: 301,
      },
      {
        source: "/services/balcony-invisible-grills/:area",
        destination: "/services/balcony-invisible-grills",
        statusCode: 301,
      },
      {
        source: "/services/ceiling-cloth-hangers/:area",
        destination: "/services/ceiling-cloth-hangers",
        statusCode: 301,
      },
      {
        source: "/services/:service/:area",
        destination: "/services",
        statusCode: 301,
      },
      // Removed 110+ locality doorway pages -> single Service Areas page
      {
        source: "/areas",
        destination: "/service-areas",
        statusCode: 301,
      },
      {
        source: "/areas/:path*",
        destination: "/service-areas",
        statusCode: 301,
      },
      // Removed unverified testimonials, case studies, projects & search pages
      {
        source: "/testimonials",
        destination: "/about",
        statusCode: 301,
      },
      {
        source: "/case-studies",
        destination: "/gallery",
        statusCode: 301,
      },
      {
        source: "/projects",
        destination: "/gallery",
        statusCode: 301,
      },
      {
        source: "/projects/:path*",
        destination: "/gallery",
        statusCode: 301,
      },
      {
        source: "/search",
        destination: "/services",
        statusCode: 301,
      },
      // Old blog slugs -> clean helpful guides
      {
        source: "/blog/balcony-safety-net-price-guide",
        destination: "/blog/how-to-choose-balcony-safety-nets-for-apartments",
        statusCode: 301,
      },
      {
        source: "/blog/invisible-grills-vs-traditional-safety-nets",
        destination: "/blog/safety-nets-vs-invisible-grills-comparison",
        statusCode: 301,
      },
      {
        source: "/blog/invisible-grill-cost-bangalore",
        destination: "/blog/popular-safety-net-and-invisible-grill-materials-grades",
        statusCode: 301,
      },
      {
        source: "/blog/child-safety-for-apartments",
        destination: "/blog/how-to-choose-balcony-safety-nets-for-apartments",
        statusCode: 301,
      },
      {
        source: "/blog/pigeon-control-apartment-balcony-bangalore",
        destination: "/services/pigeon-safety-nets",
        statusCode: 301,
      },
      {
        source: "/blog/pet-safety-nets-for-cats-dogs",
        destination: "/services/pet-safety-nets",
        statusCode: 301,
      },
      {
        source: "/blog/space-saving-ceiling-cloth-drying-hangers",
        destination: "/services/ceiling-cloth-hangers",
        statusCode: 301,
      },
    ];
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          {
            key: "X-Frame-Options",
            value: "SAMEORIGIN",
          },
          {
            key: "X-Content-Type-Options",
            value: "nosniff",
          },
          {
            key: "Referrer-Policy",
            value: "strict-origin-when-cross-origin",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
