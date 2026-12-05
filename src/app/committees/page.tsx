import type { Metadata } from "next";
import { ShieldCheck, Users } from "lucide-react";
import { PageBanner } from "@/components/shared/PageBanner";
import { STATUTORY_COMMITTEES } from "@/data/governance";
import { Badge } from "@/components/ui/badge";

export const metadata: Metadata = {
  title: "Statutory Committees & Cells",
  description:
    "Statutory committees and student welfare cells at ARTA: Anti-Ragging, GRC, ICC/POSH, IQAC, SC/ST/OBC Welfare, Academic Council, Examination Cell, EDC & T&P.",
};

export default function CommitteesPage() {
  return (
    <>
      <PageBanner
        breadcrumbs={[
          { label: "About ARTA", href: "/about" },
          { label: "Statutory Committees" },
        ]}
        eyebrow="Institutional Governance"
        title="Statutory Committees & Student Welfare Cells"
        description="Constituted as per AICTE, UGC, and JNTU-GV norms to safeguard student welfare, academic quality, campus discipline, and transparent grievance redressal."
      />

      <section className="bg-[var(--arta-bg-warm)] py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {STATUTORY_COMMITTEES.map((c) => (
              <article
                key={c.id}
                id={c.id}
                className="rounded-lg border border-[var(--arta-border)] bg-white p-6 flex flex-col justify-between gap-4"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex h-9 w-9 items-center justify-center rounded-md bg-[var(--arta-maroon-tint)] text-[var(--arta-maroon)]">
                      <ShieldCheck className="h-4 w-4" />
                    </div>
                    <Badge variant="neutral">
                      <Users className="h-3 w-3" />
                      {c.membersCount} Members
                    </Badge>
                  </div>

                  <h2 className="font-serif text-lg font-bold text-[var(--arta-charcoal)]">
                    {c.name}
                  </h2>
                  <p className="text-xs leading-relaxed text-[var(--arta-slate)]">
                    {c.scope}
                  </p>
                </div>

                <div className="border-t border-[var(--arta-border)] pt-3 space-y-1 text-xs">
                  <p className="text-[var(--arta-charcoal)]">
                    <strong>Chair:</strong> {c.chairperson}
                  </p>
                  <p className="text-[var(--arta-muted)]">
                    <strong>Coordinator:</strong> {c.coordinator}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
