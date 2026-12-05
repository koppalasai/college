import type { Metadata } from "next";
import Link from "next/link";
import { Cpu, Handshake, Info, Lightbulb } from "lucide-react";
import { PageBanner } from "@/components/shared/PageBanner";
import { FUNCTIONAL_MOUS, RESEARCH_HIGHLIGHTS } from "@/data/governance";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Research, R&D & Industry MoUs",
  description:
    "Research & Development Cell, Institution's Innovation Council (IIC), Patents, and Functional Industry MoUs at ARTA Vizianagaram.",
};

export default function ResearchPage() {
  return (
    <>
      <PageBanner
        breadcrumbs={[{ label: "Research & Innovation" }]}
        eyebrow="R&D Wing & IIC"
        title="Research, Innovation & Industry MoUs"
        description={RESEARCH_HIGHLIGHTS.overview}
      />

      <section className="bg-white py-14 sm:py-16 border-b border-[var(--arta-border)]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="grid gap-6 md:grid-cols-2">
            {RESEARCH_HIGHLIGHTS.pillars.map((p) => (
              <div
                key={p.title}
                className="rounded-lg border border-[var(--arta-border)] bg-[var(--arta-bg-warm)] p-6 space-y-2.5"
              >
                <div className="flex items-center gap-2 text-[var(--arta-maroon)] font-bold text-sm">
                  <Lightbulb className="h-4 w-4" />
                  <span>{p.title}</span>
                </div>
                <p className="text-xs sm:text-sm leading-relaxed text-[var(--arta-slate)]">
                  {p.description}
                </p>
              </div>
            ))}
          </div>

          <div className="rounded-md border border-amber-300 bg-[var(--arta-gold-soft)] p-4 flex items-start gap-3 text-xs sm:text-sm text-[var(--arta-charcoal)]">
            <Info className="h-5 w-5 shrink-0 text-[var(--arta-gold-ink)] mt-0.5" />
            <div>
              <strong>Verification Note:</strong> Detailed year-wise publication lists (2018–19 to 2024–25), R&amp;D Policy PDFs, and individual patent filing numbers are referenced on <code>arta.ac.in/researchhh</code> without downloadable PDF attachments; full publication tables are marked as requiring institutional upload.
            </div>
          </div>
        </div>
      </section>

      {/* Functional MoUs Table */}
      <section id="mous" className="bg-[var(--arta-bg-warm)] py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[var(--arta-maroon)]">
                <Handshake className="h-4 w-4" />
                Industry-Institute Interaction
              </p>
              <h2 className="mt-1.5 font-serif text-2xl sm:text-3xl font-bold text-[var(--arta-charcoal)]">
                Functional Memoranda of Understanding (MoUs)
              </h2>
            </div>
            <Link
              href="/committees"
              className={cn(buttonVariants({ variant: "outline", size: "sm" }))}
            >
              <Cpu className="h-3.5 w-3.5" />
              View R&amp;D &amp; IIC Committee
            </Link>
          </div>

          <div className="overflow-hidden rounded-lg border border-[var(--arta-border)] bg-white">
            <div className="overflow-x-auto arta-scroll">
              <table className="w-full text-left text-xs sm:text-sm">
                <thead className="bg-[var(--arta-maroon)] text-white">
                  <tr>
                    <th className="px-4 py-3 font-semibold w-14">S.No</th>
                    <th className="px-4 py-3 font-semibold">Partner Organization</th>
                    <th className="px-4 py-3 font-semibold">Scope &amp; Collaboration Focus</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--arta-border)]">
                  {FUNCTIONAL_MOUS.map((m) => (
                    <tr key={m.sno} className="hover:bg-[var(--arta-bg-warm)]">
                      <td className="px-4 py-3 font-mono text-xs text-[var(--arta-muted)]">{m.sno}</td>
                      <td className="px-4 py-3 font-semibold text-[var(--arta-charcoal)]">{m.partner}</td>
                      <td className="px-4 py-3 text-[var(--arta-slate)]">{m.focus}</td>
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
