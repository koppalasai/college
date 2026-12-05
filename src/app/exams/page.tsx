import type { Metadata } from "next";
import { CalendarDays, ExternalLink, FileCheck2, FileText, GraduationCap } from "lucide-react";
import { PageBanner } from "@/components/shared/PageBanner";
import { ACADEMIC_CALENDARS, OFFICIAL_NOTIFICATIONS } from "@/data/notifications";
import { SITE_INFO } from "@/data/site";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Examinations, Timetables & Academic Calendars",
  description:
    "JNTU-GV examination timetables, PC & CMM availability status, academic calendars, and R20/R23 Study Corner resources at ARTA.",
};

export default function ExamsPage() {
  const examItems = OFFICIAL_NOTIFICATIONS.filter(
    (n) => n.category === "Examination" || n.category === "Timetable" || n.category === "PC & CMM"
  );

  return (
    <>
      <PageBanner
        breadcrumbs={[
          { label: "Resources", href: "/disclosures" },
          { label: "Examinations & Calendars" },
        ]}
        eyebrow="Examination Cell"
        title="Examinations, Timetables & Study Corner"
        description="Official JNTU-GV examination notifications, R19/R20/R23 timetables, PC & CMM availability status, and academic calendars."
      />

      {/* Quick Actions */}
      <section className="bg-white py-8 border-b border-[var(--arta-border)]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-xs sm:text-sm text-[var(--arta-slate)]">
            <FileCheck2 className="h-5 w-5 text-[var(--arta-maroon)]" />
            <span>
              Latest PC &amp; CMM List (B.Tech &amp; MBA) updated <strong>20 Nov 2026</strong>
            </span>
          </div>
          <div className="flex flex-wrap gap-2.5">
            <a
              href="https://arta.ac.in/assets/pdf/PC-CMM-STATUS-20-11-2026.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className={cn(buttonVariants({ variant: "primary", size: "sm" }))}
            >
              PC &amp; CMM Status PDF
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
            <a
              href={SITE_INFO.jntugvResultsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(buttonVariants({ variant: "outline", size: "sm" }))}
            >
              <GraduationCap className="h-4 w-4" />
              JNTU-GV Exam Results Portal
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </section>

      {/* Examination Updates & Timetables */}
      <section className="bg-[var(--arta-bg-warm)] py-14 sm:py-16 border-b border-[var(--arta-border)]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-serif text-2xl font-bold text-[var(--arta-charcoal)] mb-6">
            Recent Exam Notifications, Timetables &amp; PC/CMM Status
          </h2>

          <div className="overflow-hidden rounded-lg border border-[var(--arta-border)] bg-white">
            <div className="overflow-x-auto arta-scroll">
              <table className="w-full text-left text-xs sm:text-sm">
                <thead className="bg-[var(--arta-maroon)] text-white">
                  <tr>
                    <th className="px-4 py-3 font-semibold">Date</th>
                    <th className="px-4 py-3 font-semibold">Category</th>
                    <th className="px-4 py-3 font-semibold">Title</th>
                    <th className="px-4 py-3 font-semibold">Document</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--arta-border)]">
                  {examItems.map((item) => (
                    <tr key={item.id} className="hover:bg-[var(--arta-bg-warm)]">
                      <td className="px-4 py-3 font-mono text-xs whitespace-nowrap text-[var(--arta-muted)]">
                        {item.date}
                      </td>
                      <td className="px-4 py-3 whitespace-nowrap">
                        <Badge variant={item.isUrgent ? "maroon" : "maroonTint"}>
                          {item.category}
                        </Badge>
                      </td>
                      <td className="px-4 py-3 font-medium text-[var(--arta-charcoal)]">
                        {item.title}
                      </td>
                      <td className="px-4 py-3 whitespace-nowrap">
                        <a
                          href={item.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--arta-maroon)] hover:underline"
                        >
                          <FileText className="h-3.5 w-3.5" />
                          Open PDF
                          <ExternalLink className="h-3 w-3" />
                        </a>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* Academic Calendars */}
      <section id="calendars" className="bg-white py-14 sm:py-16 border-b border-[var(--arta-border)]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
          <div>
            <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[var(--arta-maroon)]">
              <CalendarDays className="h-4 w-4" />
              JNTU-GV Schedules
            </p>
            <h2 className="mt-1.5 font-serif text-2xl sm:text-3xl font-bold text-[var(--arta-charcoal)]">
              Academic Year Calendars
            </h2>
            <div className="arta-rule-gold mt-3" />
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {ACADEMIC_CALENDARS.map((group) => (
              <div
                key={group.year}
                className="rounded-lg border border-[var(--arta-border)] bg-[var(--arta-bg-warm)] p-6 space-y-4"
              >
                <Badge variant="maroon">Academic Year {group.year}</Badge>
                <ul className="space-y-2.5">
                  {group.items.map((cal) => (
                    <li key={cal.label}>
                      <a
                        href={cal.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-between gap-3 rounded-md border border-[var(--arta-border)] bg-white px-4 py-3 text-xs sm:text-sm font-medium text-[var(--arta-charcoal)] hover:border-[var(--arta-maroon)] hover:text-[var(--arta-maroon)] transition-colors"
                      >
                        <span>{cal.label}</span>
                        <ExternalLink className="h-3.5 w-3.5 shrink-0" />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Study Corner Summary */}
      <section className="bg-[var(--arta-bg-warm)] py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-lg border border-[var(--arta-border)] bg-white p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h3 className="font-serif text-xl font-bold text-[var(--arta-charcoal)]">
                Study Corner — R20 &amp; R23 Syllabi &amp; Question Papers
              </h3>
              <p className="mt-1 text-xs sm:text-sm text-[var(--arta-slate)]">
                Branch-wise JNTU-GV R20 and R23 syllabi and semester question paper archives for CSE, CSM, CSC, CSD, ECE, EEE, MECH, and MBA are hosted on the official Examination Portal.
              </p>
            </div>
            <a
              href="https://arta.ac.in/exams"
              target="_blank"
              rel="noopener noreferrer"
              className={cn(buttonVariants({ variant: "primary", size: "md" }), "shrink-0")}
            >
              Open Study Corner on arta.ac.in
              <ExternalLink className="h-4 w-4" />
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
