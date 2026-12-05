"use client";

import * as React from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, X, ZoomIn } from "lucide-react";
import { GALLERY_PHOTOS, type GalleryPhoto } from "@/data/campus-life";
import { Badge } from "@/components/ui/badge";

const GALLERY_CATEGORIES: Array<"All" | GalleryPhoto["category"]> = [
  "All",
  "Campus & Library",
  "Tech Fest & Labs",
  "Industrial Visits",
  "Sports & Facilities",
  "Events & Celebrations",
];

export function GalleryLightbox() {
  const [category, setCategory] = React.useState<"All" | GalleryPhoto["category"]>("All");
  const [activeIndex, setActiveIndex] = React.useState<number | null>(null);

  const visiblePhotos = React.useMemo(
    () =>
      category === "All"
        ? GALLERY_PHOTOS
        : GALLERY_PHOTOS.filter((p) => p.category === category),
    [category]
  );

  React.useEffect(() => {
    if (activeIndex === null) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") setActiveIndex(null);
      if (e.key === "ArrowRight")
        setActiveIndex((prev) =>
          prev === null ? null : (prev + 1) % visiblePhotos.length
        );
      if (e.key === "ArrowLeft")
        setActiveIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + visiblePhotos.length) % visiblePhotos.length
        );
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeIndex, visiblePhotos.length]);

  const activePhoto = activeIndex !== null ? visiblePhotos[activeIndex] : null;

  return (
    <div className="space-y-8">
      {/* Category Filter Buttons */}
      <div className="flex flex-wrap gap-2">
        {GALLERY_CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => {
              setCategory(cat);
              setActiveIndex(null);
            }}
            className={`rounded-md px-3.5 py-2 text-xs font-semibold border transition-colors cursor-pointer ${
              category === cat
                ? "bg-[var(--arta-maroon)] text-white border-[var(--arta-maroon)]"
                : "bg-white text-[var(--arta-charcoal)] border-[var(--arta-border)] hover:border-[var(--arta-maroon)]"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Photo Grid */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {visiblePhotos.map((photo, idx) => (
          <button
            key={photo.id}
            type="button"
            onClick={() => setActiveIndex(idx)}
            className="group text-left overflow-hidden rounded-lg border border-[var(--arta-border)] bg-white transition-shadow hover:shadow-md cursor-pointer"
          >
            <div className="relative aspect-[16/10] w-full overflow-hidden bg-[var(--arta-bg-stone)]">
              <Image
                src={photo.src}
                alt={photo.title}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover transition-transform duration-300 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/25 transition-colors flex items-center justify-center">
                <span className="opacity-0 group-hover:opacity-100 transition-opacity rounded-full bg-white/95 p-2.5 text-[var(--arta-maroon)] shadow-sm">
                  <ZoomIn className="h-5 w-5" />
                </span>
              </div>
            </div>
            <div className="p-4 space-y-1.5">
              <Badge variant="maroonTint">{photo.category}</Badge>
              <h3 className="font-serif text-base font-bold text-[var(--arta-charcoal)]">
                {photo.title}
              </h3>
              <p className="text-xs text-[var(--arta-slate)] line-clamp-2">
                {photo.caption}
              </p>
            </div>
          </button>
        ))}
      </div>

      {/* Lightbox Modal */}
      {activePhoto && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4"
          onClick={() => setActiveIndex(null)}
        >
          <div
            className="relative max-w-4xl w-full rounded-lg bg-white overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-[var(--arta-border)] px-4 py-3">
              <div>
                <p className="text-sm font-bold text-[var(--arta-charcoal)]">
                  {activePhoto.title}
                </p>
                <p className="text-xs text-[var(--arta-muted)]">
                  {activePhoto.caption}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setActiveIndex(null)}
                aria-label="Close lightbox"
                className="rounded-md p-1.5 text-[var(--arta-charcoal)] hover:bg-[var(--arta-bg-warm)] cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="relative aspect-[16/10] w-full bg-[var(--arta-charcoal)]">
              <Image
                src={activePhoto.src}
                alt={activePhoto.title}
                fill
                sizes="90vw"
                className="object-contain"
              />
            </div>

            <div className="flex items-center justify-between bg-[var(--arta-bg-warm)] px-4 py-3 border-t border-[var(--arta-border)]">
              <button
                type="button"
                onClick={() =>
                  setActiveIndex((prev) =>
                    prev === null
                      ? null
                      : (prev - 1 + visiblePhotos.length) % visiblePhotos.length
                  )
                }
                className="inline-flex items-center gap-1 rounded-md border border-[var(--arta-border)] bg-white px-3 py-1.5 text-xs font-semibold text-[var(--arta-charcoal)] hover:border-[var(--arta-maroon)] cursor-pointer"
              >
                <ChevronLeft className="h-4 w-4" />
                Previous
              </button>

              <span className="font-mono text-xs text-[var(--arta-muted)]">
                {(activeIndex ?? 0) + 1} / {visiblePhotos.length}
              </span>

              <button
                type="button"
                onClick={() =>
                  setActiveIndex((prev) =>
                    prev === null ? null : (prev + 1) % visiblePhotos.length
                  )
                }
                className="inline-flex items-center gap-1 rounded-md border border-[var(--arta-border)] bg-white px-3 py-1.5 text-xs font-semibold text-[var(--arta-charcoal)] hover:border-[var(--arta-maroon)] cursor-pointer"
              >
                Next
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
