"use client";

import { useState } from "react";
import { ImageIcon } from "lucide-react";

interface PhotoSlot {
  id: string;
  category: "safety-nets" | "invisible-grills" | "cloth-hangers";
  categoryLabel: string;
  placeholderLabel: string;
  description: string;
}

const photoPlaceholders: PhotoSlot[] = [
  {
    id: "slot-1",
    category: "safety-nets",
    categoryLabel: "Balcony Safety Nets",
    placeholderLabel: "[REAL PHOTO: area, month — Balcony Safety Net]",
    description: "Replace with an owner-supplied photo showing completed balcony perimeter netting.",
  },
  {
    id: "slot-2",
    category: "safety-nets",
    categoryLabel: "Child & Pet Safety Nets",
    placeholderLabel: "[REAL PHOTO: area, month — Child / Pet Safety Net]",
    description: "Replace with an owner-supplied photo showing bottom railing and ceiling tie-offs.",
  },
  {
    id: "slot-3",
    category: "safety-nets",
    categoryLabel: "Pigeon Nets",
    placeholderLabel: "[REAL PHOTO: area, month — Pigeon Net]",
    description: "Replace with an owner-supplied photo of a utility balcony or AC niche pigeon net.",
  },
  {
    id: "slot-4",
    category: "invisible-grills",
    categoryLabel: "Invisible Grills",
    placeholderLabel: "[REAL PHOTO: area, month — Balcony Invisible Grill]",
    description: "Replace with an owner-supplied photo showing aluminium tracks and tensioned cables.",
  },
  {
    id: "slot-5",
    category: "invisible-grills",
    categoryLabel: "Window & Staircase Grills",
    placeholderLabel: "[REAL PHOTO: area, month — Window or Staircase Invisible Grill]",
    description: "Replace with an owner-supplied photo of a window or duplex staircase installation.",
  },
  {
    id: "slot-6",
    category: "cloth-hangers",
    categoryLabel: "Ceiling Cloth Hangers",
    placeholderLabel: "[REAL PHOTO: area, month — Ceiling Cloth Drying Hanger]",
    description: "Replace with an owner-supplied photo showing installed stainless rods and wall pulley cleat.",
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

  const visibleSlots = photoPlaceholders.filter(
    (slot) => activeFilter === "all" || slot.category === activeFilter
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
        {visibleSlots.map((slot) => (
          <div
            key={slot.id}
            className="bg-white rounded-2xl border-2 border-dashed border-[#E5E3DC] p-6 flex flex-col justify-between space-y-4"
          >
            <div className="bg-[#FAF9F6] rounded-xl py-12 px-4 text-center space-y-2 border border-[#E5E3DC]">
              <ImageIcon className="w-8 h-8 text-[#5C6668] mx-auto" />
              <p className="text-xs font-bold text-[#182022]">{slot.placeholderLabel}</p>
            </div>
            <div>
              <span className="text-xs font-bold text-[#0F3D3E]">{slot.categoryLabel}</span>
              <p className="text-xs text-[#3D4648] mt-1 leading-relaxed">{slot.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
