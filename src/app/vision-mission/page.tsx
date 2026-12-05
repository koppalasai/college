import type { Metadata } from "next";
import Link from "next/link";
import { Compass, ShieldCheck, Target, ArrowRight } from "lucide-react";
import { PageBanner } from "@/components/shared/PageBanner";
import { ABOUT_INSTITUTION } from "@/data/leadership";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Vision & Mission",
  description:
    "Institutional Vision, Mission, and Quality Policy of Avanthi's Research & Technological Academy (ARTA).",
};

export default function VisionMissionPage() {
  return (
    <>
      <PageBanner
        breadcrumbs={[
          { label: "About ARTA", href: "/about" },
          { label: "Vision & Mission" },
        ]}
        eyebrow="Guiding Principles"
        title="Vision, Mission & Quality Policy"
        description="Every academic, research, and student-development initiative at ARTA is anchored in accessible technical excellence and ethical citizenship."
      />

      <section className="bg-white py-14 sm:py-16 border-b border-[var(--arta-border)]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid gap-8 lg:grid-cols-2">
          <div className="rounded-lg border border-[var(--arta-border)] bg-[var(--arta-bg-warm)] p-8">
            <div className="flex h-11 w-11 items-center justify-center rounded-md bg-[var(--arta-maroon)] text-[var(--arta-gold)] mb-5">
              <Compass className="h-5 w-5" />
            </div>
            <h2 className="font-serif text-2xl font-bold text-[var(--arta-charcoal)]">
              Vision of the Institute
            </h2>
            <div className="arta-rule-gold mt-3 mb-4" />
            <blockquote className="font-serif text-lg sm:text-xl leading-relaxed text-[var(--arta-charcoal)]">
              &ldquo;{ABOUT_INSTITUTION.vision}&rdquo;
            </blockquote>
          </div>

          <div className="rounded-lg border border-[var(--arta-border)] bg-white p-8">
            <div className="flex h-11 w-11 items-center justify-center rounded-md bg-[var(--arta-maroon-tint)] text-[var(--arta-maroon)] mb-5">
              <Target className="h-5 w-5" />
            </div>
            <h2 className="font-serif text-2xl font-bold text-[var(--arta-charcoal)]">
              Mission of the Institute
            </h2>
            <div className="arta-rule-gold mt-3 mb-4" />
            <ol className="space-y-4">
              {ABOUT_INSTITUTION.mission.map((item, idx) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[var(--arta-maroon)] text-xs font-bold text-white mt-0.5">
                    {idx + 1}
                  </span>
                  <p className="text-sm sm:text-base leading-relaxed text-[var(--arta-slate)]">
                    {item}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="bg-[var(--arta-bg-warm)] py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-lg border border-[var(--arta-border)] bg-white p-8 sm:p-10">
            <div className="flex items-center gap-2.5 text-[var(--arta-maroon)] font-bold text-xs uppercase tracking-widest mb-2">
              <ShieldCheck className="h-4 w-4" />
              <span>Quality Commitment</span>
            </div>
            <h2 className="font-serif text-2xl font-bold text-[var(--arta-charcoal)]">
              Institutional Quality Policy
            </h2>
            <div className="arta-rule-gold mt-3 mb-4" />
            <p className="text-sm sm:text-base leading-relaxed text-[var(--arta-slate)] max-w-4xl">
              {ABOUT_INSTITUTION.qualityPolicy}
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/iqac"
                className={cn(buttonVariants({ variant: "primary", size: "md" }))}
              >
                Explore IQAC Initiatives
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/academics"
                className={cn(buttonVariants({ variant: "outline", size: "md" }))}
              >
                View Academic Programs
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
