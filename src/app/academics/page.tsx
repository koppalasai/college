import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, CalendarDays, Users } from "lucide-react";
import { PageBanner } from "@/components/shared/PageBanner";
import { DEPARTMENTS, PROGRAMS_LIST } from "@/data/departments";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Academics & Programs",
  description:
    "Undergraduate (B.Tech - 660 intake) and Postgraduate (MBA & M.Tech - 156 intake) programs and academic departments at ARTA Vizianagaram.",
};

export default function AcademicsPage() {
  const ugCourses = PROGRAMS_LIST.filter((p) => p.level === "UG");
  const pgCourses = PROGRAMS_LIST.filter((p) => p.level === "PG");

  return (
    <>
      <PageBanner
        breadcrumbs={[{ label: "Academics" }]}
        eyebrow="Academic Structure"
        title="Academic Programs & Departments"
        description="Approved by AICTE and affiliated to JNTU-GV, Vizianagaram — offering 7 Undergraduate B.Tech programs (660 annual intake) and 3 Postgraduate programs (156 annual intake)."
      />

      {/* Programs & Intake Tables */}
      <section className="bg-white py-14 sm:py-16 border-b border-[var(--arta-border)]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          <div>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
              <div>
                <h2 className="font-serif text-2xl font-bold text-[var(--arta-charcoal)]">
                  Undergraduate Courses (B.Tech)
                </h2>
                <p className="text-xs sm:text-sm text-[var(--arta-slate)] mt-1">
                  Total Sanctioned UG Intake: <strong>660 Seats</strong>
                </p>
              </div>
              <div className="flex flex-wrap gap-2.5">
                <Link
                  href="/exams#calendars"
                  className={cn(buttonVariants({ variant: "outline", size: "sm" }))}
                >
                  <CalendarDays className="h-3.5 w-3.5" />
                  Academic Calendars
                </Link>
                <Link
                  href="/faculty"
                  className={cn(buttonVariants({ variant: "outline", size: "sm" }))}
                >
                  <Users className="h-3.5 w-3.5" />
                  Faculty Directory
                </Link>
              </div>
            </div>

            <div className="overflow-hidden rounded-lg border border-[var(--arta-border)]">
              <div className="overflow-x-auto arta-scroll">
                <table className="w-full text-left text-xs sm:text-sm">
                  <thead className="bg-[var(--arta-maroon)] text-white">
                    <tr>
                      <th className="px-4 py-3 font-semibold w-14">S.No</th>
                      <th className="px-4 py-3 font-semibold">Programme Name</th>
                      <th className="px-4 py-3 font-semibold">Introduced</th>
                      <th className="px-4 py-3 font-semibold">Intake</th>
                      <th className="px-4 py-3 font-semibold">Department</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[var(--arta-border)]">
                    {ugCourses.map((c, idx) => (
                      <tr key={c.name} className="hover:bg-[var(--arta-bg-warm)]">
                        <td className="px-4 py-3 font-mono text-xs text-[var(--arta-muted)]">{idx + 1}</td>
                        <td className="px-4 py-3 font-semibold text-[var(--arta-charcoal)]">{c.name}</td>
                        <td className="px-4 py-3 font-mono text-xs text-[var(--arta-slate)]">{c.yearIntroduced}</td>
                        <td className="px-4 py-3 font-mono font-semibold text-[var(--arta-maroon)]">{c.intake}</td>
                        <td className="px-4 py-3">
                          {c.departmentSlug && (
                            <Link
                              href={`/departments/${c.departmentSlug}`}
                              className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--arta-maroon)] hover:underline"
                            >
                              View Dept
                              <ArrowRight className="h-3 w-3" />
                            </Link>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          <div>
            <h2 className="font-serif text-2xl font-bold text-[var(--arta-charcoal)]">
              Postgraduate Courses (M.Tech &amp; MBA)
            </h2>
            <p className="text-xs sm:text-sm text-[var(--arta-slate)] mt-1 mb-5">
              Total Sanctioned PG Intake: <strong>156 Seats</strong>
            </p>
            <div className="overflow-hidden rounded-lg border border-[var(--arta-border)]">
              <div className="overflow-x-auto arta-scroll">
                <table className="w-full text-left text-xs sm:text-sm">
                  <thead className="bg-[var(--arta-charcoal)] text-white">
                    <tr>
                      <th className="px-4 py-3 font-semibold w-14">S.No</th>
                      <th className="px-4 py-3 font-semibold">Programme Name</th>
                      <th className="px-4 py-3 font-semibold">Introduced</th>
                      <th className="px-4 py-3 font-semibold">Intake</th>
                      <th className="px-4 py-3 font-semibold">Department</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[var(--arta-border)]">
                    {pgCourses.map((c, idx) => (
                      <tr key={c.name} className="hover:bg-[var(--arta-bg-warm)]">
                        <td className="px-4 py-3 font-mono text-xs text-[var(--arta-muted)]">{idx + 1}</td>
                        <td className="px-4 py-3 font-semibold text-[var(--arta-charcoal)]">{c.name}</td>
                        <td className="px-4 py-3 font-mono text-xs text-[var(--arta-slate)]">{c.yearIntroduced}</td>
                        <td className="px-4 py-3 font-mono font-semibold text-[var(--arta-maroon)]">{c.intake}</td>
                        <td className="px-4 py-3">
                          {c.departmentSlug && (
                            <Link
                              href={`/departments/${c.departmentSlug}`}
                              className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--arta-maroon)] hover:underline"
                            >
                              View Dept
                              <ArrowRight className="h-3 w-3" />
                            </Link>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Department Grid */}
      <section className="bg-[var(--arta-bg-warm)] py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[var(--arta-charcoal)] mb-8">
            Academic Departments
          </h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {DEPARTMENTS.map((dept) => (
              <Link
                key={dept.slug}
                href={`/departments/${dept.slug}`}
                className="group rounded-lg border border-[var(--arta-border)] bg-white overflow-hidden flex flex-col justify-between hover:shadow-md transition-shadow"
              >
                <div>
                  <div className="relative aspect-[16/10] w-full bg-[var(--arta-bg-stone)]">
                    <Image
                      src={dept.heroImage}
                      alt={dept.name}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      className="object-cover"
                    />
                    <div className="absolute top-3 left-3">
                      <Badge variant="maroon">{dept.code}</Badge>
                    </div>
                  </div>
                  <div className="p-5">
                    <h3 className="font-serif text-lg font-bold text-[var(--arta-charcoal)] group-hover:text-[var(--arta-maroon)]">
                      {dept.name}
                    </h3>
                    <p className="mt-1.5 text-xs text-[var(--arta-muted)]">{dept.intakeLabel}</p>
                  </div>
                </div>
                <div className="px-5 py-3 border-t border-[var(--arta-border)]/70 text-xs font-semibold text-[var(--arta-maroon)] inline-flex items-center gap-1">
                  Explore Department <ArrowRight className="h-3.5 w-3.5" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
