import type { Metadata } from "next";
import Image from "next/image";
import { BookOpen, CheckCircle2, Info } from "lucide-react";
import { PageBanner } from "@/components/shared/PageBanner";
import { CAMPUS_FACILITIES, LIBRARY_DETAILS } from "@/data/facilities";
import { Badge } from "@/components/ui/badge";

export const metadata: Metadata = {
  title: "Campus Facilities & Infrastructure",
  description:
    "Explore ARTA's Central Library (SOUL 3.0, 24,404 volumes), laboratories, separate boys & girls hostels, 12-bus transport fleet, cricket stadium, gym, canteen & dispensary.",
};

export default function FacilitiesPage() {
  return (
    <>
      <PageBanner
        breadcrumbs={[{ label: "Campus Life" }, { label: "Facilities & Infrastructure" }]}
        eyebrow="Campus Amenities"
        title="Campus Infrastructure & Student Facilities"
        description="Purpose-built classrooms and workshops, automated SOUL 3.0 Central Library, residential hostels, 6.5-acre sports grounds, 12-bus fleet, and medical dispensary at Basavapalem."
      />

      {/* Facilities Editorial Alternating Showcase */}
      <section className="bg-white py-14 sm:py-16 border-b border-[var(--arta-border)]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          {CAMPUS_FACILITIES.map((facility, idx) => (
            <article
              key={facility.id}
              id={facility.id}
              className="grid gap-8 lg:grid-cols-12 lg:items-center rounded-lg border border-[var(--arta-border)] bg-[var(--arta-bg-warm)] p-5 sm:p-7"
            >
              <div
                className={`lg:col-span-5 ${idx % 2 === 1 ? "lg:order-2" : ""}`}
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-md border border-[var(--arta-border)] bg-white">
                  <Image
                    src={facility.image}
                    alt={facility.name}
                    fill
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-cover"
                  />
                </div>
                {facility.imageNote && (
                  <p className="mt-2 inline-flex items-start gap-1.5 text-[11px] text-[var(--arta-muted)]">
                    <Info className="h-3.5 w-3.5 shrink-0 mt-0.5 text-[var(--arta-maroon)]" />
                    <span>{facility.imageNote}</span>
                  </p>
                )}
              </div>

              <div
                className={`lg:col-span-7 space-y-4 ${idx % 2 === 1 ? "lg:order-1" : ""}`}
              >
                <Badge variant="maroonTint">{facility.tagline}</Badge>
                <h2 className="font-serif text-2xl font-bold text-[var(--arta-charcoal)]">
                  {facility.name}
                </h2>
                <p className="text-sm leading-relaxed text-[var(--arta-slate)]">
                  {facility.description}
                </p>
                <ul className="space-y-2 pt-1">
                  {facility.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-xs sm:text-sm font-medium text-[var(--arta-charcoal)]"
                    >
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-[var(--arta-maroon)] mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Deep Dive: Central Library Data & E-Journals */}
      <section className="bg-[var(--arta-bg-warm)] py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
          <div>
            <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[var(--arta-maroon)]">
              <BookOpen className="h-4 w-4" />
              Central Library Specifications
            </p>
            <h2 className="mt-1.5 font-serif text-2xl sm:text-3xl font-bold text-[var(--arta-charcoal)]">
              Collections, Working Hours &amp; Branch-Wise E-Journals
            </h2>
            <div className="arta-rule-gold mt-3" />
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-lg border border-[var(--arta-border)] bg-white p-5">
              <p className="text-xs text-[var(--arta-muted)]">Total Library Volumes</p>
              <p className="mt-1 font-display text-xl font-bold text-[var(--arta-maroon)]">
                24,404 Volumes
              </p>
              <p className="mt-1 text-xs text-[var(--arta-slate)]">
                {LIBRARY_DETAILS.titles}
              </p>
            </div>
            <div className="rounded-lg border border-[var(--arta-border)] bg-white p-5">
              <p className="text-xs text-[var(--arta-muted)]">Digital Subscriptions</p>
              <p className="mt-1 font-display text-xl font-bold text-[var(--arta-charcoal)]">
                {LIBRARY_DETAILS.eJournalsTotal} E-Journals
              </p>
              <p className="mt-1 text-xs text-[var(--arta-slate)]">
                {LIBRARY_DETAILS.eResourcesCount}
              </p>
            </div>
            <div className="rounded-lg border border-[var(--arta-border)] bg-white p-5">
              <p className="text-xs text-[var(--arta-muted)]">Library Automation</p>
              <p className="mt-1 font-serif text-xl font-bold text-[var(--arta-charcoal)]">
                SOUL 3.0
              </p>
              <p className="mt-1 text-xs text-[var(--arta-slate)]">
                Bar-coded ID circulation &amp; CCTV security
              </p>
            </div>
            <div className="rounded-lg border border-[var(--arta-border)] bg-white p-5">
              <p className="text-xs text-[var(--arta-muted)]">Seating &amp; Space</p>
              <p className="mt-1 font-serif text-xl font-bold text-[var(--arta-charcoal)]">
                {LIBRARY_DETAILS.seatingCapacity} Seats
              </p>
              <p className="mt-1 text-xs text-[var(--arta-slate)]">
                {LIBRARY_DETAILS.areaSqM}
              </p>
            </div>
          </div>

          <div className="grid gap-8 lg:grid-cols-12">
            {/* Branch-wise E-Journals */}
            <div className="lg:col-span-7 overflow-hidden rounded-lg border border-[var(--arta-border)] bg-white">
              <div className="bg-[var(--arta-maroon)] px-4 py-3 text-white text-xs font-bold uppercase tracking-wider">
                Branch-Wise Availability of E-Journals
              </div>
              <div className="overflow-x-auto arta-scroll">
                <table className="w-full text-left text-xs sm:text-sm">
                  <thead className="border-b border-[var(--arta-border)] bg-[var(--arta-bg-warm)]">
                    <tr>
                      <th className="px-4 py-2.5 w-14">S.No</th>
                      <th className="px-4 py-2.5">Branch</th>
                      <th className="px-4 py-2.5 text-right">E-Journals</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[var(--arta-border)]">
                    {LIBRARY_DETAILS.branchEJournals.map((row, i) => (
                      <tr key={row.branch}>
                        <td className="px-4 py-2.5 font-mono text-xs text-[var(--arta-muted)]">{i + 1}</td>
                        <td className="px-4 py-2.5 font-medium text-[var(--arta-charcoal)]">{row.branch}</td>
                        <td className="px-4 py-2.5 text-right font-mono font-semibold text-[var(--arta-maroon)]">
                          {row.count}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Working Hours & Rules */}
            <div className="lg:col-span-5 space-y-5">
              <div className="overflow-hidden rounded-lg border border-[var(--arta-border)] bg-white">
                <div className="bg-[var(--arta-charcoal)] px-4 py-3 text-white text-xs font-bold uppercase tracking-wider">
                  Library Working Hours
                </div>
                <div className="divide-y divide-[var(--arta-border)]">
                  {LIBRARY_DETAILS.workingHours.map((wh) => (
                    <div key={wh.days} className="p-4 text-xs space-y-1">
                      <p className="font-bold text-[var(--arta-charcoal)]">{wh.days}</p>
                      <p className="text-[var(--arta-slate)]">
                        Reading: <strong>{wh.open}</strong>
                      </p>
                      <p className="text-[var(--arta-muted)]">
                        Issue/Return: {wh.circulation}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-lg border border-[var(--arta-border)] bg-white p-5">
                <h3 className="text-sm font-bold text-[var(--arta-charcoal)] mb-2.5">
                  Circulation &amp; Borrowing Limits
                </h3>
                <ul className="space-y-1.5 text-xs text-[var(--arta-slate)]">
                  {LIBRARY_DETAILS.borrowingRules.map((rule) => (
                    <li key={rule} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--arta-maroon)]" />
                      <span>{rule}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
