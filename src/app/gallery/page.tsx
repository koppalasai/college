import type { Metadata } from "next";
import { PageBanner } from "@/components/shared/PageBanner";
import { GalleryLightbox } from "@/components/gallery/GalleryLightbox";

export const metadata: Metadata = {
  title: "Campus Photo Gallery",
  description:
    "Authentic campus, library, Tech Visista, SANKALP 2K26, industrial visit, sports, and celebration photography from ARTA Vizianagaram.",
};

export default function GalleryPage() {
  return (
    <>
      <PageBanner
        breadcrumbs={[
          { label: "Campus Life", href: "/campus-life" },
          { label: "Photo Gallery" },
        ]}
        eyebrow="Campus Visual Archive"
        title="ARTA Campus Photo Gallery"
        description="Filter campus photographs by category and click any image to inspect in full lightbox view."
      />

      <section className="bg-[var(--arta-bg-warm)] py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <GalleryLightbox />
        </div>
      </section>
    </>
  );
}
