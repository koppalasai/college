"use client";

import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { DEPARTMENTS } from "@/data/departments";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function AcademicProgramsSection() {
  const [activeIndex, setActiveIndex] = React.useState(0);
  const activeDept = DEPARTMENTS[activeIndex];

  return (
    <section className="bg-[var(--arta-bg-warm)] py-16 sm:py-24 border-b border-[var(--arta-border)]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-widest text-[var(--arta-maroon)]">
              Academic Departments
            </p>
            <h2 className="mt-1.5 font-display text-3xl sm:text-4xl font-extrabold text-[var(--arta-charcoal)]">
              Eight Disciplines. One Standard of Rigor.
            </h2>
            <div className="arta-rule-gold mt-3 mb-3" />
            <p className="text-sm text-[var(--arta-slate)]">
              Select a department to preview its curriculum focus, authentic campus activity, and sanctioned intake—or open its full academic profile.
            </p>
          </div>

          <Link
            href="/academics"
            className={cn(buttonVariants({ variant: "outline", size: "sm" }), "rounded-sm bg-white")}
          >
            All Programs &amp; Seat Matrix
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>

        {/* Interactive Asymmetric Spotlight (Replaces 8 repetitive identical cards) */}
        <div className="grid gap-8 lg:grid-cols-12 lg:items-stretch">
          {/* Left: Numbered Department Selector */}
          <div className="lg:col-span-5 flex flex-col justify-between border border-[var(--arta-border)] bg-white rounded-sm overflow-hidden">
            <ul className="divide-y divide-[var(--arta-border)]">
              {DEPARTMENTS.map((dept, idx) => {
                const isSelected = idx === activeIndex;
                return (
                  <li key={dept.slug}>
                    <button
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      className={cn(
                        "w-full text-left px-4 py-3.5 flex items-center justify-between gap-3 transition-colors cursor-pointer border-l-4",
                        isSelected
                          ? "border-l-[var(--arta-maroon)] bg-[var(--arta-maroon-tint)]/70"
                          : "border-l-transparent hover:bg-[var(--arta-bg-warm)]"
                      )}
                    >
                      <div className="flex items-baseline gap-3 min-w-0">
                        <span
                          className={cn(
                            "font-mono text-xs font-bold shrink-0",
                            isSelected ? "text-[var(--arta-maroon)]" : "text-[var(--arta-muted)]"
                          )}
                        >
                          0{idx + 1}
                        </span>
                        <div className="min-w-0">
                          <p
                            className={cn(
                              "text-sm font-bold truncate",
                              isSelected ? "text-[var(--arta-maroon)]" : "text-[var(--arta-charcoal)]"
                            )}
                          >
                            {dept.name}
                          </p>
                          <p className="text-[11px] text-[var(--arta-muted)] truncate">
                            {dept.intakeLabel}
                          </p>
                        </div>
                      </div>
                      <span className="shrink-0 font-mono text-[11px] font-semibold text-[var(--arta-slate)]">
                        {dept.code}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Right: Dynamic Department Visual Showcase */}
          <div className="lg:col-span-7 flex flex-col justify-between border border-[var(--arta-border)] bg-white rounded-sm overflow-hidden">
            <div>
              <div className="relative aspect-[16/9] w-full bg-[var(--arta-bg-stone)]">
                <Image
                  key={activeDept.heroImage}
                  src={activeDept.heroImage}
                  alt={`${activeDept.name} at ARTA`}
                  fill
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="object-cover"
                />
                <div className="absolute bottom-3 left-3 flex items-center gap-2">
                  <Badge variant="maroon">{activeDept.code}</Badge>
                  <Badge variant="gold">{activeDept.level}</Badge>
                </div>
              </div>

              <div className="p-6 sm:p-7 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-display text-2xl font-extrabold text-[var(--arta-charcoal)]">
                    Department of {activeDept.name}
                  </h3>
                  {activeDept.established && (
                    <span className="font-mono text-xs text-[var(--arta-muted)]">
                      Est. {activeDept.established}
                    </span>
                  )}
                </div>

                <p className="text-sm leading-relaxed text-[var(--arta-slate)]">
                  {activeDept.overview}
                </p>

                <div className="grid gap-2.5 sm:grid-cols-2 pt-1">
                  {activeDept.highlights.slice(0, 4).map((h) => (
                    <div
                      key={h}
                      className="flex items-start gap-2 text-xs text-[var(--arta-charcoal)]"
                    >
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-[var(--arta-maroon)] mt-0.5" />
                      <span>{h}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="border-t border-[var(--arta-border)] bg-[var(--arta-bg-warm)] px-6 py-4 flex flex-wrap items-center justify-between gap-3">
              <span className="text-xs font-semibold text-[var(--arta-slate)]">
                {activeDept.intakeLabel}
              </span>
              <Link
                href={`/departments/${activeDept.slug}`}
                className={cn(buttonVariants({ variant: "primary", size: "sm" }), "rounded-sm")}
              >
                Explore {activeDept.code} Department
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
