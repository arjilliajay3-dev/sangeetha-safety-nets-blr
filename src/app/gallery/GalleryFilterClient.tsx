"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import ServiceSchematic from "@/components/ui/ServiceSchematic";

interface GalleryItem {
  id: string;
  serviceSlug: string;
  category: "safety-nets" | "invisible-grills" | "cloth-hangers";
  categoryLabel: string;
  title: string;
  description: string;
}

const galleryItems: GalleryItem[] = [
  {
    id: "balcony-nets",
    serviceSlug: "balcony-safety-nets",
    category: "safety-nets",
    categoryLabel: "Safety Nets",
    title: "Balcony Safety Nets",
    description:
      "Full ceiling-to-parapet UV-stabilized HDPE mesh enclosed along concrete anchor hooks to bridge open balcony spaces.",
  },
  {
    id: "child-nets",
    serviceSlug: "children-safety-nets",
    category: "safety-nets",
    categoryLabel: "Safety Nets",
    title: "Child Safety Nets",
    description:
      "Thicker-gauge twisted HDPE cord with close anchor spacing fixed across balcony railings and open window voids.",
  },
  {
    id: "pet-nets",
    serviceSlug: "pet-safety-nets",
    category: "safety-nets",
    categoryLabel: "Safety Nets",
    title: "Pet Safety Nets",
    description:
      "Floor-to-ceiling enclosed mesh sealed behind bottom railings to keep cats and small dogs safely inside balcony boundaries.",
  },
  {
    id: "pigeon-nets",
    serviceSlug: "pigeon-safety-nets",
    category: "safety-nets",
    categoryLabel: "Safety Nets",
    title: "Pigeon Nets",
    description:
      "Fine-aperture UV-stabilized bird exclusion mesh fitted across balconies, utility passages, and AC outdoor unit niches.",
  },
  {
    id: "invisible-grills",
    serviceSlug: "balcony-invisible-grills",
    category: "invisible-grills",
    categoryLabel: "Invisible Grills",
    title: "Invisible Grills (Balcony, Window & Staircase)",
    description:
      "Nylon-coated 7x7 stainless steel cables (SS316 / SS304) tensioned inside extruded aluminium mounting channels at 2-inch or 3-inch spacing.",
  },
  {
    id: "cloth-hangers",
    serviceSlug: "ceiling-cloth-hangers",
    category: "cloth-hangers",
    categoryLabel: "Ceiling Cloth Hangers",
    title: "Ceiling Cloth Drying Hangers",
    description:
      "Independent pulley-operated SS304 stainless steel overhead rods mounted to concrete ceiling slabs with a wall rope cleat.",
  },
];

const filters = [
  { value: "all", label: "All Categories" },
  { value: "safety-nets", label: "Safety Nets" },
  { value: "invisible-grills", label: "Invisible Grills" },
  { value: "cloth-hangers", label: "Ceiling Cloth Hangers" },
];

export default function GalleryFilterClient() {
  const [activeFilter, setActiveFilter] = useState("all");

  const visibleItems = galleryItems.filter(
    (item) => activeFilter === "all" || item.category === activeFilter
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-2">
        {filters.map((filter) => (
          <button
            key={filter.value}
            type="button"
            onClick={() => setActiveFilter(filter.value)}
            className={`px-4 py-2 rounded-xl text-sm font-semibold cursor-pointer transition-colors min-h-[44px] ${
              activeFilter === filter.value
                ? "bg-[#0F3D3E] text-white"
                : "bg-white border border-[#E5E3DC] text-[#3D4648] hover:border-[#0F3D3E]"
            }`}
          >
            {filter.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {visibleItems.map((item) => (
          <article
            key={item.id}
            className="bg-white rounded-2xl border border-[#E5E3DC] p-5 flex flex-col justify-between space-y-4"
          >
            <ServiceSchematic serviceSlug={item.serviceSlug} title={item.title} />

            <div className="space-y-2">
              <span className="text-xs font-bold text-[#0F3D3E]">{item.categoryLabel}</span>
              <h2 className="text-lg font-bold text-[#182022]">{item.title}</h2>
              <p className="text-xs text-[#3D4648] leading-relaxed">{item.description}</p>
            </div>

            <Link
              href={`/services/${item.serviceSlug}`}
              className="inline-flex items-center justify-between text-xs font-bold text-[#0F3D3E] hover:underline pt-3 border-t border-[#E5E3DC]"
            >
              <span>View specifications</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </article>
        ))}
      </div>
    </div>
  );
}
