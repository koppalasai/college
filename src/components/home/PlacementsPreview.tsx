"use client";

import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ExternalLink, FileSpreadsheet, ShieldCheck } from "lucide-react";
import {
  BRANCH_SUMMARY_2024_25,
  PLACEMENT_HIGHLIGHTS,
  PLACEMENT_YEARS_GALLERY,
  RECRUITERS_2024_25,
} from "@/data/placements";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function PlacementsPreview() {
  const [selectedYear, setSelectedYear] = React.useState<string>("2024-25");

  const activeYearCard =
    PLACEMENT_YEARS_GALLERY.find((y) => y.year === selectedYear) ??
    PLACEMENT_YEARS_GALLERY[0];

  const featuredRecruiters = RECRUITERS_2024_25.slice(0, 8);
  const maxBranchOffers = 56;

  return (
    <section className="bg-white py-16 sm:py-24 border-b border-[var(--arta-border)]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Dashboard Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-widest text-[var(--arta-maroon)]">
              Training &amp; Placement Cell
            </p>
            <h2 className="mt-1.5 font-display text-3xl sm:text-4xl font-extrabold text-[var(--arta-charcoal)]">
              Placements &amp; Career Outcomes
            </h2>
            <div className="arta-rule-gold mt-3 mb-3" />
            <p className="text-xs sm:text-sm leading-relaxed text-[var(--arta-slate)]">
              Aggregate recruiter offers, package bands, and department-wise counts verified from ARTA&apos;s official 2024–25 placement records—protecting individual student privacy.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {PLACEMENT_YEARS_GALLERY.map((yr) => (
              <button
                key={yr.year}
                type="button"
                onClick={() => setSelectedYear(yr.year)}
                className={cn(
                  "rounded-sm px-3.5 py-2 font-mono text-xs font-semibold transition-colors border cursor-pointer",
                  selectedYear === yr.year
                    ? "bg-[var(--arta-maroon)] text-white border-[var(--arta-maroon)]"
                    : "bg-[var(--arta-bg-warm)] text-[var(--arta-charcoal)] border-[var(--arta-border)] hover:border-[var(--arta-maroon)]"
                )}
              >
                {yr.year}
              </button>
            ))}
          </div>
        </div>

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Left 7 Columns: Branch Summary + Recruiter Package Table */}
          <div className="lg:col-span-7 space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-3 border border-[var(--arta-border)] divide-y sm:divide-y-0 sm:divide-x divide-[var(--arta-border)] rounded-sm bg-[var(--arta-bg-warm)]">
              <div className="p-4">
                <p className="text-[11px] font-medium text-[var(--arta-muted)]">
                  2024–25 PDF Summary
                </p>
                <p className="mt-1 font-display text-2xl font-extrabold text-[var(--arta-maroon)]">
                  {PLACEMENT_HIGHLIGHTS.consolidatedPdfOffersSummary} Offers
                </p>
                <p className="text-[11px] text-[var(--arta-slate)]">
                  Across 6 branches (172 PDF rows)
                </p>
              </div>
              <div className="p-4">
                <p className="text-[11px] font-medium text-[var(--arta-muted)]">
                  Verified Package Band
                </p>
                <p className="mt-1 font-display text-2xl font-extrabold text-[var(--arta-charcoal)]">
                  3.0 – 7.0 LPA
                </p>
                <p className="text-[11px] text-[var(--arta-slate)]">
                  2024–25 reported drives
                </p>
              </div>
              <div className="p-4">
                <p className="text-[11px] font-medium text-[var(--arta-muted)]">
                  Training Framework
                </p>
                <p className="mt-1 font-display text-2xl font-extrabold text-[var(--arta-charcoal)]">
                  4-Year CRT
                </p>
                <p className="text-[11px] text-[var(--arta-slate)]">
                  C, Python, SQL, Full-Stack &amp; AWS
                </p>
              </div>
            </div>

            {/* Department-Wise Verified Distribution (Source: 28-05-2025 PDF Page 4) */}
            <div className="rounded-sm border border-[var(--arta-border)] bg-white p-5 space-y-3.5">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--arta-border)] pb-2.5">
                <h3 className="text-xs font-bold uppercase tracking-wider text-[var(--arta-charcoal)]">
                  Department-Wise Offers (2024–25 Consolidated PDF Summary)
                </h3>
                <span className="font-mono text-[11px] text-[var(--arta-muted)]">
                  Total Summary: 155
                </span>
              </div>
              <div className="space-y-2.5">
                {BRANCH_SUMMARY_2024_25.map((row) => (
                  <div key={row.branch} className="space-y-1">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-semibold text-[var(--arta-charcoal)]">
                        {row.branch} &mdash; {row.branchName}
                      </span>
                      <span className="font-mono text-xs font-bold text-[var(--arta-maroon)]">
                        {row.offersReported}
                      </span>
                    </div>
                    <div className="h-2 w-full rounded-xs bg-[var(--arta-bg-stone)] overflow-hidden">
                      <div
                        className="h-full bg-[var(--arta-maroon)]"
                        style={{
                          width: `${Math.round((row.offersReported / maxBranchOffers) * 100)}%`,
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Privacy-Safe Recruiter & Package Table */}
            <div className="overflow-hidden rounded-sm border border-[var(--arta-border)]">
              <div className="flex flex-wrap items-center justify-between gap-2 bg-[var(--arta-bg-warm)] px-4 py-2.5 border-b border-[var(--arta-border)]">
                <span className="text-xs font-bold uppercase tracking-wider text-[var(--arta-charcoal)]">
                  Verified Recruiter Summary (2024–25)
                </span>
                <a
                  href={PLACEMENT_HIGHLIGHTS.overallPdf2024_25}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--arta-maroon)] hover:underline"
                >
                  <FileSpreadsheet className="h-3.5 w-3.5" aria-hidden="true" />
                  Official 2024–25 Report PDF
                  <ExternalLink className="h-3 w-3" aria-hidden="true" />
                </a>
              </div>
              <div className="overflow-x-auto arta-scroll">
                <table className="w-full text-left text-xs">
                  <thead className="border-b border-[var(--arta-border)] bg-white text-[var(--arta-muted)]">
                    <tr>
                      <th className="px-4 py-2.5 font-semibold">Recruiter</th>
                      <th className="px-4 py-2.5 font-semibold">Sector</th>
                      <th className="px-4 py-2.5 font-semibold">Offers</th>
                      <th className="px-4 py-2.5 font-semibold">Package Band</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[var(--arta-border)]/70">
                    {featuredRecruiters.map((rec) => (
                      <tr key={rec.company} className="hover:bg-[var(--arta-bg-warm)]/60">
                        <td className="px-4 py-2.5 font-semibold text-[var(--arta-charcoal)] whitespace-nowrap">
                          {rec.company}
                        </td>
                        <td className="px-4 py-2.5 text-[var(--arta-slate)] whitespace-nowrap">
                          {rec.sector}
                        </td>
                        <td className="px-4 py-2.5 font-mono font-semibold text-[var(--arta-maroon)] whitespace-nowrap">
                          {rec.offersCount}
                        </td>
                        <td className="px-4 py-2.5 whitespace-nowrap">
                          <Badge variant="goldSoft">{rec.packageRange}</Badge>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* Right 5 Columns: Academic Year Context + Privacy Note + CRT Link */}
          <div className="lg:col-span-5 flex flex-col justify-between rounded-sm border border-[var(--arta-border)] bg-[var(--arta-bg-warm)] p-6 space-y-5">
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-2">
                <Badge variant="maroon">{activeYearCard.label}</Badge>
                {activeYearCard.pdfUrl && (
                  <a
                    href={activeYearCard.pdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--arta-maroon)] hover:underline"
                  >
                    Official PDF
                    <ExternalLink className="h-3 w-3" />
                  </a>
                )}
              </div>

              <p className="text-sm leading-relaxed text-[var(--arta-slate)]">
                {activeYearCard.description}
              </p>

              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-sm border border-[var(--arta-border)] bg-white">
                <Image
                  src={activeYearCard.image}
                  alt={`ARTA Campus Placements ${activeYearCard.year}`}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
              </div>

              {activeYearCard.note && (
                <p className="text-xs leading-relaxed text-[var(--arta-muted)]">
                  Note: {activeYearCard.note}
                </p>
              )}

              <div className="rounded-sm border border-[var(--arta-border)] bg-white p-4 flex items-start gap-2.5 text-xs leading-relaxed text-[var(--arta-slate)]">
                <ShieldCheck className="h-4 w-4 shrink-0 text-[var(--arta-maroon)] mt-0.5" />
                <span>{PLACEMENT_HIGHLIGHTS.privacyAndAccuracyNote}</span>
              </div>
            </div>

            <div className="pt-4 border-t border-[var(--arta-border)] flex flex-wrap items-center gap-3">
              <Link
                href="/placements"
                className={cn(buttonVariants({ variant: "primary", size: "md" }), "rounded-sm")}
              >
                Explore Placements &amp; Recruiters
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/placements#crt"
                className={cn(buttonVariants({ variant: "outline", size: "md" }), "rounded-sm bg-white")}
              >
                4-Year CRT Track
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
