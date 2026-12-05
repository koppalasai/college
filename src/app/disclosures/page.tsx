import type { Metadata } from "next";
import { ExternalLink, FileText, Info, Scale } from "lucide-react";
import { PageBanner } from "@/components/shared/PageBanner";
import { DISCLOSURES_LIST, RTI_OFFICERS } from "@/data/governance";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Mandatory Disclosures, Approvals & RTI",
  description:
    "AICTE EOA approvals (2008–2026), JNTU-GV affiliation orders, AISHE C-17988, NIRF, ISO, Audit Reports, UGC Fee Refund Policy, and RTI Act 2005 officers at ARTA.",
};

export default function DisclosuresPage() {
  return (
    <>
      <PageBanner
        breadcrumbs={[{ label: "Mandatory Disclosures & RTI" }]}
        eyebrow="Statutory Compliance"
        title="Mandatory Disclosures, Approvals & RTI"
        description="Official statutory filings, AICTE Extension of Approval orders, JNTU-GV affiliation letters, AISHE certificates, financial audit reports, and RTI Act 2005 contacts."
      />

      {/* Disclosures & Approvals Grid */}
      <section className="bg-white py-14 sm:py-16 border-b border-[var(--arta-border)]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[var(--arta-charcoal)] mb-2">
            Official Documents &amp; Regulatory Filings
          </h2>
          <div className="arta-rule-gold mb-8" />

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {DISCLOSURES_LIST.map((doc) => (
              <article
                key={doc.title}
                className="rounded-lg border border-[var(--arta-border)] bg-[var(--arta-bg-warm)] p-5 flex flex-col justify-between gap-4"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <Badge variant="neutral">{doc.category}</Badge>
                    <Badge
                      variant={
                        doc.status === "Pending Upload" ? "goldSoft" : "maroonTint"
                      }
                    >
                      {doc.status}
                    </Badge>
                  </div>
                  <h3 className="text-sm font-bold text-[var(--arta-charcoal)]">
                    {doc.title}
                  </h3>
                  {doc.note && (
                    <p className="text-xs leading-relaxed text-[var(--arta-muted)]">
                      {doc.note}
                    </p>
                  )}
                </div>

                {doc.url ? (
                  <a
                    href={doc.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={cn(
                      buttonVariants({ variant: "outline", size: "sm" }),
                      "w-fit bg-white"
                    )}
                  >
                    <FileText className="h-3.5 w-3.5" />
                    {doc.status === "Official Page" ? "Open AICTE Portal" : "Open Official PDF"}
                    <ExternalLink className="h-3 w-3" />
                  </a>
                ) : (
                  <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--arta-gold-ink)]">
                    <Info className="h-3.5 w-3.5" />
                    Requires official institution upload
                  </span>
                )}
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* RTI Act 2005 Declaration */}
      <section id="rti" className="bg-[var(--arta-bg-warm)] py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-6">
          <div>
            <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[var(--arta-maroon)]">
              <Scale className="h-4 w-4" />
              Transparency &amp; Public Information
            </p>
            <h2 className="mt-1.5 font-serif text-2xl sm:text-3xl font-bold text-[var(--arta-charcoal)]">
              Right to Information (RTI) Act – 2005 Declaration
            </h2>
            <div className="arta-rule-gold mt-3 mb-4" />
            <p className="text-xs sm:text-sm leading-relaxed text-[var(--arta-slate)] max-w-4xl">
              Avanthi&apos;s Research &amp; Technological Academy operates as a self-financed technical institution recognized by AICTE, New Delhi, and affiliated to JNTU-GV, Vizianagaram. RTI applications accompanied by a Postal Order / Demand Draft of ₹10.00 drawn in favor of the Principal, ARTA, Basavapalem, Vizianagaram, may be submitted to the Public Information Officer listed below.
            </p>
          </div>

          <div className="overflow-hidden rounded-lg border border-[var(--arta-border)] bg-white">
            <div className="overflow-x-auto arta-scroll">
              <table className="w-full text-left text-xs sm:text-sm">
                <thead className="bg-[var(--arta-maroon)] text-white">
                  <tr>
                    <th className="px-4 py-3 font-semibold w-14">S.No</th>
                    <th className="px-4 py-3 font-semibold">Officer Name</th>
                    <th className="px-4 py-3 font-semibold">Actual Designation</th>
                    <th className="px-4 py-3 font-semibold">RTI Designation</th>
                    <th className="px-4 py-3 font-semibold">Email</th>
                    <th className="px-4 py-3 font-semibold">Phone</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--arta-border)]">
                  {RTI_OFFICERS.map((officer) => (
                    <tr key={officer.sno} className="hover:bg-[var(--arta-bg-warm)]">
                      <td className="px-4 py-3 font-mono text-xs text-[var(--arta-muted)]">
                        {officer.sno}
                      </td>
                      <td className="px-4 py-3 font-semibold text-[var(--arta-charcoal)]">
                        {officer.name}
                      </td>
                      <td className="px-4 py-3 text-[var(--arta-slate)]">
                        {officer.designation}
                      </td>
                      <td className="px-4 py-3 font-semibold text-[var(--arta-maroon)]">
                        {officer.rtiRole}
                      </td>
                      <td className="px-4 py-3 font-mono text-xs">{officer.email}</td>
                      <td className="px-4 py-3 font-mono text-xs whitespace-nowrap">
                        {officer.phone}
                      </td>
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
