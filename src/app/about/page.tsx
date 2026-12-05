import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CheckCircle2, ArrowRight } from "lucide-react";
import { PageBanner } from "@/components/shared/PageBanner";
import { ABOUT_INSTITUTION, GOVERNING_BODY } from "@/data/leadership";
import { SITE_INFO } from "@/data/site";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "About ARTA",
  description:
    "History, Avanthi Educational Society heritage, Governing Body, Organizational Chart, and salient features of Avanthi's Research & Technological Academy, Vizianagaram.",
};

export default function AboutPage() {
  return (
    <>
      <PageBanner
        breadcrumbs={[{ label: "About ARTA" }]}
        eyebrow="Institution Profile"
        title="About Avanthi's Research & Technological Academy"
        description={ABOUT_INSTITUTION.intro}
      />

      {/* History & Society Heritage */}
      <section className="bg-white py-14 sm:py-16 border-b border-[var(--arta-border)]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6 space-y-4">
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[var(--arta-charcoal)]">
              Avanthi Educational Society Heritage
            </h2>
            <div className="arta-rule-gold" />
            <p className="text-sm sm:text-base leading-relaxed text-[var(--arta-slate)]">
              {ABOUT_INSTITUTION.societyHistory}
            </p>
            <p className="text-sm sm:text-base leading-relaxed text-[var(--arta-slate)]">
              {SITE_INFO.affiliation}. Situated in Basavapalem Village, Bhogapuram Mandal, Vizianagaram District on an owned 11.24-acre campus (Mandatory Disclosure), ARTA bridges rural talent with engineering and management education.
            </p>
            <p className="text-xs text-[var(--arta-muted)] italic">
              {ABOUT_INSTITUTION.landAreaNote}
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                href="/vision-mission"
                className={cn(buttonVariants({ variant: "primary", size: "md" }))}
              >
                Vision, Mission &amp; Quality Policy
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/leadership"
                className={cn(buttonVariants({ variant: "outline", size: "md" }))}
              >
                Leadership &amp; Principal
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-lg border border-[var(--arta-border)] bg-[var(--arta-bg-warm)]">
              <div className="relative aspect-[16/10] w-full">
                <Image
                  src="/images/events/republic.jpg"
                  alt="ARTA faculty and campus building at Basavapalem, Bhogapuram"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
              <p className="px-4 py-3 text-xs text-[var(--arta-slate)] border-t border-[var(--arta-border)]">
                Academic Block &amp; Campus Community at Basavapalem, Bhogapuram
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Salient Features */}
      <section className="bg-[var(--arta-bg-warm)] py-14 sm:py-16 border-b border-[var(--arta-border)]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[var(--arta-charcoal)]">
            Salient Institutional Features
          </h2>
          <div className="arta-rule-gold mt-3 mb-8" />

          <div className="grid gap-3.5 sm:grid-cols-2">
            {ABOUT_INSTITUTION.salientFeatures.map((feature) => (
              <div
                key={feature}
                className="flex items-start gap-3 rounded-md border border-[var(--arta-border)] bg-white p-4"
              >
                <CheckCircle2 className="h-4 w-4 shrink-0 text-[var(--arta-maroon)] mt-0.5" />
                <span className="text-xs sm:text-sm text-[var(--arta-charcoal)] font-medium">
                  {feature}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Governing Body */}
      <section id="governing-body" className="bg-white py-14 sm:py-16 border-b border-[var(--arta-border)]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
          <div>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[var(--arta-charcoal)]">
              Governing Body
            </h2>
            <div className="arta-rule-gold mt-3 mb-4" />
            <p className="text-sm text-[var(--arta-slate)] max-w-2xl">
              Academic and administrative governance of Avanthi&apos;s Research &amp; Technological Academy is overseen by the Governing Body comprising trust office-bearers, institutional leadership, and university representation from JNTU-GV.
            </p>
          </div>

          <div className="overflow-hidden rounded-lg border border-[var(--arta-border)]">
            <div className="overflow-x-auto arta-scroll">
              <table className="w-full text-left text-xs sm:text-sm">
                <thead className="bg-[var(--arta-maroon)] text-white">
                  <tr>
                    <th className="px-4 py-3 font-semibold w-16">S.No</th>
                    <th className="px-4 py-3 font-semibold">Name &amp; Designation</th>
                    <th className="px-4 py-3 font-semibold">Role</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--arta-border)]">
                  {GOVERNING_BODY.map((member) => (
                    <tr key={member.sno} className="hover:bg-[var(--arta-bg-warm)]">
                      <td className="px-4 py-3 font-mono text-xs text-[var(--arta-muted)]">
                        {member.sno}
                      </td>
                      <td className="px-4 py-3 font-medium text-[var(--arta-charcoal)]">
                        {member.nameAndDesignation}
                      </td>
                      <td className="px-4 py-3 font-semibold text-[var(--arta-maroon)]">
                        {member.role}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Organizational Chart */}
          <div className="pt-4">
            <h3 className="font-serif text-xl sm:text-2xl font-bold text-[var(--arta-charcoal)] mb-4">
              Institutional Organizational Chart
            </h3>
            <div className="overflow-hidden rounded-lg border border-[var(--arta-border)] bg-[var(--arta-bg-warm)] p-4">
              <div className="relative aspect-[16/9] w-full bg-white rounded-md overflow-hidden">
                <Image
                  src="/images/campus/org-chart.jpg"
                  alt="ARTA Institutional Organizational Chart"
                  fill
                  sizes="(max-width: 1280px) 100vw, 1200px"
                  className="object-contain"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
