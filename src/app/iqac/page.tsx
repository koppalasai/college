import type { Metadata } from "next";
import { Award, ExternalLink, FileText, Info } from "lucide-react";
import { PageBanner } from "@/components/shared/PageBanner";
import { DISCLOSURES_LIST } from "@/data/governance";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "IQAC & Quality Assurance",
  description:
    "Internal Quality Assurance Cell (IQAC), Academic & Administrative Audit (AAA), NIRF, ISO certification, and quality initiatives at ARTA.",
};

const IQAC_CORE_MEMBERS = [
  { sno: 1, name: "Dr. P. Govinda Rao", designation: "Principal (Convenor)", role: "Chairperson" },
  { sno: 2, name: "Dr. K. Chandra Sekhar / Mr. K. Bhaskara Rao", designation: "IQAC Head / Vice Principal", role: "IQAC Coordinator" },
  { sno: 3, name: "Mrs. S. Madhu Bindu", designation: "HOD – ECE", role: "Faculty Member" },
  { sno: 4, name: "Mr. M. Venkatesh", designation: "HOD – EEE", role: "Faculty Member" },
  { sno: 5, name: "Mrs. G. Ch. Uma Rani", designation: "HOD – MBA", role: "Faculty Member" },
  { sno: 6, name: "Mrs. B. Sailaja", designation: "HOD – CSE", role: "Faculty Member" },
  { sno: 7, name: "Mrs. B. Radha", designation: "HOD – BS&H", role: "Faculty Member" },
  { sno: 8, name: "Mr. S. Appala Naidu", designation: "HOD – MECH", role: "Faculty Member" },
];

export default function IqacPage() {
  const qualityDocs = DISCLOSURES_LIST.filter((d) => d.category === "IQAC & Quality");

  return (
    <>
      <PageBanner
        breadcrumbs={[{ label: "IQAC" }]}
        eyebrow="Quality Assurance"
        title="Internal Quality Assurance Cell (IQAC)"
        description="Designing and monitoring academic quality benchmarks, faculty development, stakeholder feedback, and Academic & Administrative Audits (AAA)."
      />

      <section className="bg-white py-14 sm:py-16 border-b border-[var(--arta-border)]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="grid gap-6 lg:grid-cols-12">
            <div className="lg:col-span-7 space-y-4">
              <h2 className="font-serif text-2xl font-bold text-[var(--arta-charcoal)] flex items-center gap-2">
                <Award className="h-5 w-5 text-[var(--arta-maroon)]" />
                IQAC Core Committee (2025–26)
              </h2>
              <div className="overflow-hidden rounded-lg border border-[var(--arta-border)]">
                <table className="w-full text-left text-xs sm:text-sm">
                  <thead className="bg-[var(--arta-maroon)] text-white">
                    <tr>
                      <th className="px-4 py-3 w-14">S.No</th>
                      <th className="px-4 py-3">Member</th>
                      <th className="px-4 py-3">Designation</th>
                      <th className="px-4 py-3">IQAC Role</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[var(--arta-border)]">
                    {IQAC_CORE_MEMBERS.map((m) => (
                      <tr key={m.sno} className="hover:bg-[var(--arta-bg-warm)]">
                        <td className="px-4 py-2.5 font-mono text-xs text-[var(--arta-muted)]">{m.sno}</td>
                        <td className="px-4 py-2.5 font-semibold text-[var(--arta-charcoal)]">{m.name}</td>
                        <td className="px-4 py-2.5 text-[var(--arta-slate)]">{m.designation}</td>
                        <td className="px-4 py-2.5 font-semibold text-[var(--arta-maroon)]">{m.role}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="lg:col-span-5 space-y-4">
              <h2 className="font-serif text-2xl font-bold text-[var(--arta-charcoal)]">
                Verified Quality Documents
              </h2>
              <div className="space-y-3">
                {qualityDocs.map((doc) => (
                  <div
                    key={doc.title}
                    className="rounded-lg border border-[var(--arta-border)] bg-[var(--arta-bg-warm)] p-4 space-y-2"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <Badge
                        variant={doc.status === "Pending Upload" ? "goldSoft" : "maroonTint"}
                      >
                        {doc.status}
                      </Badge>
                    </div>
                    <p className="text-sm font-semibold text-[var(--arta-charcoal)]">
                      {doc.title}
                    </p>
                    {doc.note && (
                      <p className="text-xs text-[var(--arta-muted)]">{doc.note}</p>
                    )}
                    {doc.url && (
                      <a
                        href={doc.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={cn(
                          buttonVariants({ variant: "outline", size: "sm" }),
                          "mt-1"
                        )}
                      >
                        <FileText className="h-3.5 w-3.5" />
                        Open Official PDF
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="rounded-md border border-[var(--arta-border)] bg-[var(--arta-bg-warm)] p-5 flex items-start gap-3 text-xs sm:text-sm text-[var(--arta-slate)]">
            <Info className="h-5 w-5 shrink-0 text-[var(--arta-maroon)] mt-0.5" />
            <p>
              <strong>Transparency Notice:</strong> On the existing <code>arta.ac.in</code> portal, menu items for <em>AQAR Reports (2018–2024)</em>, <em>Best Practices</em>, <em>Distinctiveness</em>, <em>Student Satisfaction Survey (SSS)</em>, and <em>NAAC Undertaking</em> currently point to placeholder anchors or return 404. Rather than fabricating quality metrics, those sections are explicitly marked pending official PDF upload.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
