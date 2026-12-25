"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { MapPin, Maximize2, X, ChevronLeft, ChevronRight } from "lucide-react";
import { sangeethaPhotos } from "@/data/photos";

const filters = [
  { value: "all", label: `All Photos (${sangeethaPhotos.length})` },
  { value: "safety-nets", label: "Safety Nets" },
  { value: "invisible-grills", label: "Invisible Grills" },
  { value: "cloth-hangers", label: "Ceiling Cloth Hangers" },
  { value: "materials", label: "Materials & Workshop" },
];

export default function GalleryFilterClient() {
  const [activeFilter, setActiveFilter] = useState("all");
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const visiblePhotos = sangeethaPhotos.filter(
    (item) => activeFilter === "all" || item.category === activeFilter
  );

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (selectedIndex === null) return;
      if (e.key === "Escape") {
        setSelectedIndex(null);
      } else if (e.key === "ArrowRight") {
        setSelectedIndex((prev) => (prev === null ? null : (prev + 1) % visiblePhotos.length));
      } else if (e.key === "ArrowLeft") {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev - 1 + visiblePhotos.length) % visiblePhotos.length
        );
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedIndex, visiblePhotos.length]);

  const activePhoto = selectedIndex !== null ? visiblePhotos[selectedIndex] : null;

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap gap-2">
        {filters.map((filter) => (
          <button
            key={filter.value}
            type="button"
            onClick={() => {
              setActiveFilter(filter.value);
              setSelectedIndex(null);
            }}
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

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {visiblePhotos.map((photo, index) => (
          <article
            key={photo.id}
            className="bg-white rounded-2xl border border-[#E5E3DC] overflow-hidden flex flex-col justify-between group hover:border-[#0F3D3E] transition-colors"
          >
            <button
              type="button"
              onClick={() => setSelectedIndex(index)}
              className="relative aspect-[4/3] w-full bg-[#FAF9F6] overflow-hidden cursor-pointer block text-left"
              aria-label={`View larger photo of ${photo.title}`}
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover transition-transform duration-500 group-hover:scale-103"
              />
              <span className="absolute right-3 bottom-3 bg-white/90 text-[#182022] p-2 rounded-lg shadow-sm opacity-90 group-hover:opacity-100">
                <Maximize2 className="w-4 h-4" />
              </span>
            </button>

            <div className="p-4 space-y-1.5">
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-[#0F3D3E]">{photo.categoryLabel}</span>
                <span className="inline-flex items-center gap-1 text-[#5C6668]">
                  <MapPin className="w-3 h-3" />
                  <span>{photo.locationLabel}</span>
                </span>
              </div>
              <h2 className="text-base font-bold text-[#182022]">{photo.title}</h2>
            </div>
          </article>
        ))}
      </div>

      {/* Lightbox Modal */}
      {activePhoto && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.title}
          className="fixed inset-0 z-50 bg-black/85 flex items-center justify-center p-4"
          onClick={() => setSelectedIndex(null)}
        >
          <div
            className="relative max-w-4xl w-full bg-white rounded-2xl overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 py-3 border-b border-[#E5E3DC]">
              <div>
                <p className="text-sm font-bold text-[#182022]">{activePhoto.title}</p>
                <p className="text-xs text-[#5C6668]">{activePhoto.locationLabel}</p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedIndex(null)}
                aria-label="Close full view"
                className="p-2 rounded-lg hover:bg-slate-100 text-[#182022] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="relative h-[65vh] w-full bg-[#182022]">
              <Image
                src={activePhoto.src}
                alt={activePhoto.alt}
                fill
                sizes="100vw"
                className="object-contain"
              />
              {visiblePhotos.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setSelectedIndex((prev) =>
                        prev === null ? 0 : (prev - 1 + visiblePhotos.length) % visiblePhotos.length
                      )
                    }
                    aria-label="Previous photo"
                    className="absolute left-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-white/90 text-[#182022] hover:bg-white shadow-md cursor-pointer"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setSelectedIndex((prev) =>
                        prev === null ? 0 : (prev + 1) % visiblePhotos.length
                      )
                    }
                    aria-label="Next photo"
                    className="absolute right-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-white/90 text-[#182022] hover:bg-white shadow-md cursor-pointer"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
