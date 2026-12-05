import type { Metadata } from "next";
import { ExternalLink, FileText, GraduationCap, PhoneCall } from "lucide-react";
import { PageBanner } from "@/components/shared/PageBanner";
import { EnquiryForm } from "@/components/shared/EnquiryForm";
import { PROGRAMS_LIST } from "@/data/departments";
import { SITE_INFO } from "@/data/site";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Admissions 2026–27",
  description:
    "Admissions eligibility, Category-A & B quotas, AP EAPCET / GATE / ICET / PGCET pathways, sanctioned intake, fee structure, and online enquiry for ARTA Vizianagaram.",
};

export default function AdmissionsPage() {
  return (
    <>
      <PageBanner
        breadcrumbs={[{ label: "Admissions" }]}
        eyebrow="Admissions 2026–2027"
        title="Admissions, Eligibility & Fee Structure"
        description="Merit-based admissions under Category-A (Convenor Quota) and Category-B (Management Quota) for B.Tech, M.Tech, and MBA programs."
      />

      {/* Eligibility & Process */}
      <section id="eligibility" className="bg-white py-14 sm:py-16 border-b border-[var(--arta-border)]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="grid gap-6 md:grid-cols-2">
            <div className="rounded-lg border border-[var(--arta-border)] bg-[var(--arta-bg-warm)] p-6 space-y-3">
              <div className="flex items-center gap-2 text-[var(--arta-maroon)] font-bold text-sm">
                <GraduationCap className="h-5 w-5" />
                <span>Undergraduate Admissions (B.Tech)</span>
              </div>
              <p className="text-xs sm:text-sm leading-relaxed text-[var(--arta-slate)]">
                Avanthi&apos;s Research and Technological Academy admits candidates through the Engineering, Agriculture &amp; Pharmacy Common Entrance Test (<strong>AP EAPCET</strong>) and under Management Quota on merit. Sanctioned seats in each program are classified into <strong>Category – A (Convenor Quota)</strong> and <strong>Category – B (Management Quota)</strong> at the first-year level, plus <strong>Lateral Entry</strong> for Diploma holders at the second-year level.
              </p>
            </div>

            <div className="rounded-lg border border-[var(--arta-border)] bg-[var(--arta-bg-warm)] p-6 space-y-3">
              <div className="flex items-center gap-2 text-[var(--arta-maroon)] font-bold text-sm">
                <GraduationCap className="h-5 w-5" />
                <span>Postgraduate Admissions (M.Tech &amp; MBA)</span>
              </div>
              <p className="text-xs sm:text-sm leading-relaxed text-[var(--arta-slate)]">
                Postgraduate admissions are conducted through <strong>GATE</strong> or <strong>AP PGCET</strong> (for M.Tech in Power Electronics and CAD/CAM) and <strong>AP ICET</strong> (for MBA), alongside eligible B.E./B.Tech or recognized degree holders under Management seats as per state norms.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href="https://arta.ac.in/assets/pdf/ARTB.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className={cn(buttonVariants({ variant: "primary", size: "md" }))}
            >
              <FileText className="h-4 w-4" />
              Official Admissions Brochure (PDF)
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
            <a
              href="https://arta.ac.in/assets/pdf/UGC%20FEE%20REFUND%20POLICY.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className={cn(buttonVariants({ variant: "outline", size: "md" }))}
            >
              UGC Fee Refund Policy (PDF)
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
            <a
              href={SITE_INFO.feePaymentUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(buttonVariants({ variant: "outline", size: "md" }))}
            >
              Online Fee Payment Portal
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </section>

      {/* Intake & Fee Structure Table */}
      <section id="fees" className="bg-[var(--arta-bg-warm)] py-14 sm:py-16 border-b border-[var(--arta-border)]">
        <div id="intake" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[var(--arta-charcoal)]">
            Courses, Sanctioned Intake &amp; Category-A Fee Structure
          </h2>
          <div className="arta-rule-gold mt-3 mb-6" />

          <div className="overflow-hidden rounded-lg border border-[var(--arta-border)] bg-white">
            <div className="overflow-x-auto arta-scroll">
              <table className="w-full text-left text-xs sm:text-sm">
                <thead className="bg-[var(--arta-maroon)] text-white">
                  <tr>
                    <th className="px-4 py-3 font-semibold w-14">S.No</th>
                    <th className="px-4 py-3 font-semibold">Course Name</th>
                    <th className="px-4 py-3 font-semibold">Level</th>
                    <th className="px-4 py-3 font-semibold">Category-A Annual Fee (₹)</th>
                    <th className="px-4 py-3 font-semibold">Sanctioned Intake</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--arta-border)]">
                  {PROGRAMS_LIST.map((course) => (
                    <tr key={course.sno} className="hover:bg-[var(--arta-bg-warm)]">
                      <td className="px-4 py-3 font-mono text-xs text-[var(--arta-muted)]">
                        {course.sno}
                      </td>
                      <td className="px-4 py-3 font-semibold text-[var(--arta-charcoal)]">
                        {course.name}
                      </td>
                      <td className="px-4 py-3 font-mono text-xs">{course.level}</td>
                      <td className="px-4 py-3 font-mono font-semibold text-[var(--arta-charcoal)]">
                        ₹{course.feeCategoryA.toLocaleString("en-IN")}
                      </td>
                      <td className="px-4 py-3 font-mono font-bold text-[var(--arta-maroon)]">
                        {course.intake}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* Admissions Enquiry Form */}
      <section id="enquiry" className="bg-white py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5 space-y-5">
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[var(--arta-charcoal)]">
              Connect with the Admissions Cell
            </h2>
            <div className="arta-rule-gold" />
            <p className="text-sm leading-relaxed text-[var(--arta-slate)]">
              Speak directly with our Admissions Counselors for guidance on AP EAPCET counseling codes, Category-B seats, campus hostel availability, or transport routes.
            </p>
            <div className="rounded-lg border border-[var(--arta-border)] bg-[var(--arta-bg-warm)] p-5 space-y-3 text-sm">
              <div className="flex items-center gap-2 font-semibold text-[var(--arta-maroon)]">
                <PhoneCall className="h-4 w-4" />
                <span>Admissions Helpline: {SITE_INFO.phones.admissions}</span>
              </div>
              <p className="text-xs text-[var(--arta-muted)]">{SITE_INFO.officeHours}</p>
            </div>
          </div>

          <div className="lg:col-span-7">
            <EnquiryForm mode="admissions" />
          </div>
        </div>
      </section>
    </>
  );
}
