import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowRight, Award, BookOpen, CheckCircle2, Users } from "lucide-react";
import { PageBanner } from "@/components/shared/PageBanner";
import { DEPARTMENTS, FACULTY_ROSTER } from "@/data/departments";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function generateStaticParams() {
  return DEPARTMENTS.map((dept) => ({ slug: dept.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const dept = DEPARTMENTS.find((d) => d.slug === slug);
  if (!dept) return { title: "Department" };
  return {
    title: dept.name,
    description: `${dept.name} (${dept.code}) at ARTA Vizianagaram — ${dept.intakeLabel}. Vision, Mission, PEOs, PSOs, Faculty & Academic Activities.`,
  };
}

export default async function DepartmentDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const dept = DEPARTMENTS.find((d) => d.slug === slug);
  if (!dept) notFound();

  const faculty = FACULTY_ROSTER[dept.facultyKey] ?? [];
  const otherDepartments = DEPARTMENTS.filter((d) => d.slug !== dept.slug);

  return (
    <>
      <PageBanner
        breadcrumbs={[
          { label: "Academics", href: "/academics" },
          { label: dept.shortName },
        ]}
        eyebrow={`${dept.level} Department • ${dept.code}`}
        title={`Department of ${dept.name}`}
        description={dept.intakeLabel}
      />

      {/* Department Overview */}
      <section className="bg-white py-14 sm:py-16 border-b border-[var(--arta-border)]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid gap-10 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-7 space-y-6">
            <div>
              <h2 className="font-serif text-2xl font-bold text-[var(--arta-charcoal)]">
                About the Department
              </h2>
              <div className="arta-rule-gold mt-2.5 mb-4" />
              <p className="text-sm sm:text-base leading-relaxed text-[var(--arta-slate)]">
                {dept.overview}
              </p>
            </div>

            <div className="grid gap-3">
              {dept.highlights.map((h) => (
                <div
                  key={h}
                  className="flex items-start gap-2.5 rounded-md border border-[var(--arta-border)] bg-[var(--arta-bg-warm)] p-3.5"
                >
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[var(--arta-maroon)] mt-0.5" />
                  <span className="text-xs sm:text-sm text-[var(--arta-charcoal)]">{h}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 space-y-5">
            <div className="overflow-hidden rounded-lg border border-[var(--arta-border)] bg-[var(--arta-bg-warm)]">
              <div className="relative aspect-[16/10] w-full">
                <Image
                  src={dept.heroImage}
                  alt={dept.name}
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
              </div>
              <div className="p-5 space-y-3">
                <div className="flex flex-wrap gap-2">
                  <Badge variant="maroon">{dept.code}</Badge>
                  {dept.established && (
                    <Badge variant="goldSoft">Est. {dept.established}</Badge>
                  )}
                </div>
                {dept.hodName && (
                  <p className="text-xs text-[var(--arta-slate)]">
                    <strong>Head of Department:</strong> {dept.hodName}
                  </p>
                )}
                <div className="pt-1 flex flex-wrap gap-2.5">
                  <Link
                    href="/admissions#enquiry"
                    className={cn(buttonVariants({ variant: "primary", size: "sm" }))}
                  >
                    Admissions Enquiry
                  </Link>
                  <Link
                    href="/exams"
                    className={cn(buttonVariants({ variant: "outline", size: "sm" }))}
                  >
                    Syllabus &amp; Question Papers
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Vision, Mission, PEOs & PSOs */}
      <section className="bg-[var(--arta-bg-warm)] py-14 sm:py-16 border-b border-[var(--arta-border)]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid gap-6 lg:grid-cols-2">
          <div className="rounded-lg border border-[var(--arta-border)] bg-white p-6 space-y-4">
            <h2 className="font-serif text-xl font-bold text-[var(--arta-charcoal)]">
              Department Vision &amp; Mission
            </h2>
            <div className="rounded-md bg-[var(--arta-maroon-tint)] p-4 border-l-3 border-[var(--arta-maroon)]">
              <p className="text-xs font-bold uppercase tracking-wider text-[var(--arta-maroon)] mb-1">
                Vision
              </p>
              <p className="text-sm leading-relaxed text-[var(--arta-charcoal)]">
                {dept.vision}
              </p>
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[var(--arta-maroon)] mb-2">
                Mission
              </p>
              <ul className="space-y-2 text-xs sm:text-sm text-[var(--arta-slate)]">
                {dept.mission.map((m) => (
                  <li key={m} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--arta-maroon)]" />
                    <span>{m}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="rounded-lg border border-[var(--arta-border)] bg-white p-6 space-y-4">
            <h2 className="font-serif text-xl font-bold text-[var(--arta-charcoal)]">
              PEOs &amp; Program Specific Outcomes (PSOs)
            </h2>
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[var(--arta-maroon)] mb-2">
                Program Educational Objectives (PEOs)
              </p>
              <ul className="space-y-2 text-xs sm:text-sm text-[var(--arta-slate)]">
                {dept.peos.map((peo, idx) => (
                  <li key={peo}>
                    <strong className="text-[var(--arta-charcoal)]">PEO {idx + 1}:</strong>{" "}
                    {peo}
                  </li>
                ))}
              </ul>
            </div>
            <div className="pt-2 border-t border-[var(--arta-border)]">
              <p className="text-xs font-bold uppercase tracking-wider text-[var(--arta-maroon)] mb-2">
                Program Specific Outcomes (PSOs)
              </p>
              <ul className="space-y-2 text-xs sm:text-sm text-[var(--arta-slate)]">
                {dept.psos.map((pso, idx) => (
                  <li key={pso}>
                    <strong className="text-[var(--arta-charcoal)]">PSO {idx + 1}:</strong>{" "}
                    {pso}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Academic Activities & Toppers */}
      <section className="bg-white py-14 sm:py-16 border-b border-[var(--arta-border)]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 className="font-serif text-xl font-bold text-[var(--arta-charcoal)] flex items-center gap-2 mb-4">
              <BookOpen className="h-5 w-5 text-[var(--arta-maroon)]" />
              Department Workshops &amp; Activities
            </h2>
            <ul className="space-y-2.5">
              {dept.academicActivities.map((act) => (
                <li
                  key={act}
                  className="rounded-md border border-[var(--arta-border)] bg-[var(--arta-bg-warm)] px-4 py-3 text-xs sm:text-sm font-medium text-[var(--arta-charcoal)]"
                >
                  {act}
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-7">
            <h2 className="font-serif text-xl font-bold text-[var(--arta-charcoal)] flex items-center gap-2 mb-4">
              <Award className="h-5 w-5 text-[var(--arta-maroon)]" />
              Academic Toppers (2023–2024 Verified Records)
            </h2>
            {dept.toppers2023_24 ? (
              <div className="overflow-hidden rounded-lg border border-[var(--arta-border)]">
                <table className="w-full text-left text-xs sm:text-sm">
                  <thead className="bg-[var(--arta-maroon)] text-white">
                    <tr>
                      <th className="px-4 py-2.5">S.No</th>
                      <th className="px-4 py-2.5">Roll Number</th>
                      <th className="px-4 py-2.5">Student Name</th>
                      <th className="px-4 py-2.5">CGPA</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[var(--arta-border)]">
                    {dept.toppers2023_24.map((t) => (
                      <tr key={t.rollNumber}>
                        <td className="px-4 py-2.5 font-mono text-xs">{t.sno}</td>
                        <td className="px-4 py-2.5 font-mono text-xs">{t.rollNumber}</td>
                        <td className="px-4 py-2.5 font-semibold">{t.name}</td>
                        <td className="px-4 py-2.5">
                          <Badge variant="goldSoft">{t.cgpa}</Badge>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="rounded-md border border-[var(--arta-border)] bg-[var(--arta-bg-warm)] p-5 text-xs sm:text-sm text-[var(--arta-slate)]">
                Department-specific 2023–24 topper records for {dept.shortName} are pending publication on the official portal.
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Department Faculty Roster */}
      <section className="bg-[var(--arta-bg-warm)] py-14 sm:py-16 border-b border-[var(--arta-border)]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
            <h2 className="font-serif text-2xl font-bold text-[var(--arta-charcoal)] flex items-center gap-2">
              <Users className="h-5 w-5 text-[var(--arta-maroon)]" />
              Department Faculty ({faculty.length} Verified Members)
            </h2>
            <Link
              href="/faculty"
              className={cn(buttonVariants({ variant: "outline", size: "sm" }))}
            >
              Full Faculty Directory
            </Link>
          </div>

          <div className="overflow-hidden rounded-lg border border-[var(--arta-border)] bg-white">
            <div className="overflow-x-auto arta-scroll">
              <table className="w-full text-left text-xs sm:text-sm">
                <thead className="bg-[var(--arta-charcoal)] text-white">
                  <tr>
                    <th className="px-4 py-2.5 w-16">S.No</th>
                    <th className="px-4 py-2.5">Faculty Name</th>
                    <th className="px-4 py-2.5">Designation</th>
                    <th className="px-4 py-2.5">Department</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--arta-border)]">
                  {faculty.map((f) => (
                    <tr key={f.sno + f.name} className="hover:bg-[var(--arta-bg-warm)]">
                      <td className="px-4 py-2.5 font-mono text-xs text-[var(--arta-muted)]">
                        {f.sno}
                      </td>
                      <td className="px-4 py-2.5 font-semibold text-[var(--arta-charcoal)]">
                        {f.name}
                      </td>
                      <td className="px-4 py-2.5 text-[var(--arta-slate)]">{f.designation}</td>
                      <td className="px-4 py-2.5 font-mono text-xs text-[var(--arta-maroon)]">
                        {f.department}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* Related Departments */}
      <section className="bg-white py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h3 className="font-serif text-lg font-bold text-[var(--arta-charcoal)] mb-4">
            Explore Other Departments
          </h3>
          <div className="flex flex-wrap gap-2.5">
            {otherDepartments.map((d) => (
              <Link
                key={d.slug}
                href={`/departments/${d.slug}`}
                className="inline-flex items-center gap-1.5 rounded-md border border-[var(--arta-border)] bg-[var(--arta-bg-warm)] px-3.5 py-2 text-xs font-semibold text-[var(--arta-charcoal)] hover:border-[var(--arta-maroon)] hover:text-[var(--arta-maroon)]"
              >
                {d.shortName}
                <ArrowRight className="h-3 w-3" />
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
