import type { Metadata } from "next";
import { Award, ExternalLink, FileText, Users } from "lucide-react";
import { PageBanner } from "@/components/shared/PageBanner";
import { SITE_INFO } from "@/data/site";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Alumni Association",
  description:
    "Registered Alumni Association of Avanthi's Research & Technological Academy — registration certificate, alumni cell committee, and official registration portal.",
};

const ALUMNI_COMMITTEE = [
  { sno: 1, name: "Mr. K. Srinivasa Sankar", role: "Co-ordinator" },
  { sno: 2, name: "Mr. K. Bhaskara Rao", role: "Member" },
  { sno: 3, name: "Mr. G. Ashok Kumar", role: "Member" },
  { sno: 4, name: "Mrs. S. Madhu Bindu", role: "Member" },
  { sno: 5, name: "Mrs. K. Sailaja", role: "Member" },
  { sno: 6, name: "Mrs. Y. Lavanya", role: "Member" },
  { sno: 7, name: "Mrs. B. Radha", role: "Member" },
  { sno: 8, name: "Mr. K. Kumar", role: "Member" },
  { sno: 9, name: "Mrs. K. Asha Jyothi", role: "Member" },
  { sno: 10, name: "Ms. Y. Pavani", role: "Member" },
];

export default function AlumniPage() {
  return (
    <>
      <PageBanner
        breadcrumbs={[
          { label: "Campus Life", href: "/campus-life" },
          { label: "Alumni Association" },
        ]}
        eyebrow="Alumni Network"
        title="ARTA Alumni Association"
        description="Connecting ARTA graduates across global engineering, software, and management organizations with current cohorts through mentorship and knowledge exchange."
      />

      <section className="bg-white py-14 sm:py-16 border-b border-[var(--arta-border)]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6 space-y-5">
            <h2 className="font-serif text-2xl font-bold text-[var(--arta-charcoal)] flex items-center gap-2">
              <Award className="h-5 w-5 text-[var(--arta-maroon)]" />
              Connect &amp; Register as an Alumnus
            </h2>
            <div className="arta-rule-gold" />
            <p className="text-sm leading-relaxed text-[var(--arta-slate)]">
              As noted in the Principal&apos;s address, ARTA alumni serve in organizations across the globe and contribute actively to student career orientation, mock interviews, and industry-academia knowledge exchange.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href={SITE_INFO.alumniRegistrationFormUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(buttonVariants({ variant: "primary", size: "md" }))}
              >
                Official Alumni Registration Form
                <ExternalLink className="h-4 w-4" />
              </a>
              <a
                href="https://arta.ac.in/assets/pdf/ARTB%20-%20Alumini%20Registration%20Certificate.PDF"
                target="_blank"
                rel="noopener noreferrer"
                className={cn(buttonVariants({ variant: "outline", size: "md" }))}
              >
                <FileText className="h-4 w-4" />
                Alumni Registration Certificate (PDF)
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-lg border border-[var(--arta-border)]">
              <div className="bg-[var(--arta-maroon)] px-4 py-3 text-white text-xs font-bold uppercase tracking-wider flex items-center gap-2">
                <Users className="h-4 w-4" />
                Alumni Cell Committee (2025–26)
              </div>
              <table className="w-full text-left text-xs sm:text-sm">
                <thead className="bg-[var(--arta-bg-warm)] border-b border-[var(--arta-border)]">
                  <tr>
                    <th className="px-4 py-2.5 w-14">S.No</th>
                    <th className="px-4 py-2.5">Faculty Member</th>
                    <th className="px-4 py-2.5">Role</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--arta-border)]">
                  {ALUMNI_COMMITTEE.map((m) => (
                    <tr key={m.sno}>
                      <td className="px-4 py-2.5 font-mono text-xs text-[var(--arta-muted)]">{m.sno}</td>
                      <td className="px-4 py-2.5 font-medium text-[var(--arta-charcoal)]">{m.name}</td>
                      <td className="px-4 py-2.5 font-semibold text-[var(--arta-maroon)]">{m.role}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
