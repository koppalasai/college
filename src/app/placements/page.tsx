import type { Metadata } from "next";
import Image from "next/image";
import { ExternalLink, FileSpreadsheet, ShieldCheck } from "lucide-react";
import { PageBanner } from "@/components/shared/PageBanner";
import { PlacementsExplorer } from "@/components/placements/PlacementsExplorer";
import {
  CRT_TIMELINE,
  PLACEMENT_HIGHLIGHTS,
  PLACEMENT_YEARS_GALLERY,
} from "@/data/placements";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Training & Placements",
  description:
    "Verified 2024–25 placement summary across 21+ recruiters and 6 departments, 4-year Campus Recruitment Training roadmap, and official placement reports at ARTA.",
};

export default function PlacementsPage() {
  return (
    <>
      <PageBanner
        breadcrumbs={[{ label: "Placements" }]}
        eyebrow="Training & Placement Cell"
        title="Campus Placements & Career Training"
        description="Aggregate recruiter outcomes, branch-wise offer distribution, and 4-year Campus Recruitment Training (CRT) at Avanthi's Research & Technological Academy."
      />

      {/* Official PDFs & Transparency Banner */}
      <section className="bg-white py-10 border-b border-[var(--arta-border)]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-3">
              <Badge variant="maroon">
                2024–25 Consolidated PDF Summary: 155 Offers
              </Badge>
              <Badge variant="goldSoft">
                Package Band: 3.0 – 7.0 LPA
              </Badge>
            </div>

            <div className="flex flex-wrap gap-2.5">
              <a
                href={PLACEMENT_HIGHLIGHTS.overallPdf2024_25}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(buttonVariants({ variant: "primary", size: "sm" }), "rounded-sm")}
              >
                <FileSpreadsheet className="h-4 w-4" />
                2024–25 Consolidated List PDF
                <ExternalLink className="h-3 w-3" />
              </a>
              <a
                href={PLACEMENT_HIGHLIGHTS.archivePdf2021_22}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(buttonVariants({ variant: "outline", size: "sm" }), "rounded-sm")}
              >
                2021–22 Placement Archive PDF
                <ExternalLink className="h-3 w-3" />
              </a>
            </div>
          </div>

          <div className="rounded-sm border border-[var(--arta-border)] bg-[var(--arta-bg-warm)] p-4 flex items-start gap-2.5 text-xs sm:text-sm text-[var(--arta-slate)]">
            <ShieldCheck className="h-4 w-4 shrink-0 text-[var(--arta-maroon)] mt-0.5" />
            <span>{PLACEMENT_HIGHLIGHTS.privacyAndAccuracyNote}</span>
          </div>
        </div>
      </section>

      {/* Interactive Placements Explorer */}
      <section className="bg-[var(--arta-bg-warm)] py-14 sm:py-16 border-b border-[var(--arta-border)]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <PlacementsExplorer />
        </div>
      </section>

      {/* 4-Year CRT Timeline */}
      <section id="crt" className="bg-white py-14 sm:py-16 border-b border-[var(--arta-border)]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-bold uppercase tracking-widest text-[var(--arta-maroon)]">
              Campus Recruitment Training (CRT)
            </p>
            <h2 className="mt-1.5 font-display text-2xl sm:text-3xl font-bold text-[var(--arta-charcoal)]">
              Four-Year Progressive Skill Roadmap
            </h2>
            <div className="arta-rule-gold mt-3 mb-3" />
            <p className="text-sm text-[var(--arta-slate)]">
              Separate intensive tracks for Product and Service company preparation beginning from the first year across all departments.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {CRT_TIMELINE.map((stage) => (
              <div
                key={stage.year}
                className="rounded-sm border border-[var(--arta-border)] bg-[var(--arta-bg-warm)] p-6"
              >
                <Badge variant="maroon">{stage.year}</Badge>
                <h3 className="mt-3 font-display text-lg font-bold text-[var(--arta-charcoal)]">
                  {stage.focus}
                </h3>
                <ul className="mt-3 space-y-2 text-xs text-[var(--arta-slate)]">
                  {stage.modules.map((m) => (
                    <li key={m} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--arta-maroon)]" />
                      <span>{m}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Year-wise Placement Archives */}
      <section className="bg-[var(--arta-bg-warm)] py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-2xl font-bold text-[var(--arta-charcoal)] mb-6">
            Year-Wise Placement Archives
          </h2>
          <div className="grid gap-6 md:grid-cols-2">
            {PLACEMENT_YEARS_GALLERY.map((item) => (
              <div
                key={item.year}
                className="rounded-sm border border-[var(--arta-border)] bg-white p-5 space-y-4"
              >
                <div className="flex items-center justify-between">
                  <Badge variant="maroonTint">{item.label}</Badge>
                  {item.pdfUrl && (
                    <a
                      href={item.pdfUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--arta-maroon)] hover:underline"
                    >
                      Open PDF <ExternalLink className="h-3 w-3" />
                    </a>
                  )}
                </div>
                <p className="text-xs sm:text-sm text-[var(--arta-slate)]">
                  {item.description}
                </p>
                <div className="relative aspect-[16/9] w-full overflow-hidden rounded-sm border border-[var(--arta-border)]">
                  <Image
                    src={item.image}
                    alt={item.label}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
                {item.note && (
                  <p className="text-[11px] text-[var(--arta-muted)]">{item.note}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
