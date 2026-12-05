import Link from "next/link";
import {
  Award,
  Bell,
  CalendarDays,
  FileCheck2,
  FolderKanban,
  Landmark,
  Scale,
  ArrowUpRight,
} from "lucide-react";

const RESOURCE_GROUPS = [
  {
    category: "Examinations & Calendars",
    items: [
      {
        icon: FileCheck2,
        title: "Examinations & Study Corner",
        description:
          "JNTU-GV timetables, PC & CMM status, R20/R23 syllabi & question papers.",
        href: "/exams",
      },
      {
        icon: CalendarDays,
        title: "Academic Calendars",
        description:
          "Official B.Tech and MBA schedules for 2024–25 and 2025–26.",
        href: "/exams#calendars",
      },
    ],
  },
  {
    category: "Notifications & Alerts",
    items: [
      {
        icon: Bell,
        title: "Notifications & Circulars",
        description:
          "Filterable archive of exam notices, events, and institutional circulars.",
        href: "/notifications",
      },
    ],
  },
  {
    category: "Quality, IQAC & Policies",
    items: [
      {
        icon: Award,
        title: "IQAC & Quality Assurance",
        description:
          "IQAC Cell composition, Academic & Administrative Audit (AAA) & quality focus.",
        href: "/iqac",
      },
      {
        icon: FolderKanban,
        title: "Statutory Committees",
        description:
          "Anti-Ragging, GRC, ICC/POSH, SC/ST/OBC Welfare, Counselling & EDC.",
        href: "/committees",
      },
    ],
  },
  {
    category: "Statutory Disclosures & RTI",
    items: [
      {
        icon: Landmark,
        title: "Mandatory Disclosures",
        description:
          "AICTE EOA orders (2008–26), JNTU-GV affiliation, AISHE C-17988 & NIRF.",
        href: "/disclosures",
      },
      {
        icon: Scale,
        title: "Policies, RTI & Audit Reports",
        description:
          "UGC Fee Refund Policy, ISO certification, AES audit report & RTI officers.",
        href: "/disclosures#rti",
      },
    ],
  },
];

export function ResourcesDirectory() {
  return (
    <section className="bg-[var(--arta-bg-warm)] py-16 sm:py-20 border-b border-[var(--arta-border)]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-4 space-y-3">
            <p className="text-xs font-bold uppercase tracking-widest text-[var(--arta-maroon)]">
              Institutional Index
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[var(--arta-charcoal)]">
              Academic &amp; Statutory Resources
            </h2>
            <div className="arta-rule-gold" />
            <p className="text-sm text-[var(--arta-slate)] pt-1 leading-relaxed">
              Grouped directory for statutory filings, JNTU-GV schedules, examination archives, IQAC, and RTI compliance.
            </p>
            <div className="pt-2">
              <Link
                href="/disclosures"
                className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[var(--arta-maroon)] hover:underline"
              >
                Open Full Statutory Index
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-8 grid gap-6 sm:grid-cols-2">
            {RESOURCE_GROUPS.map((group) => (
              <div
                key={group.category}
                className="border-t-2 border-[var(--arta-maroon)] bg-white p-5 rounded-b-lg border-x border-b border-[var(--arta-border)] flex flex-col justify-between"
              >
                <div>
                  <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-[var(--arta-gold-ink)] mb-3">
                    {group.category}
                  </p>
                  <div className="divide-y divide-[var(--arta-border)]">
                    {group.items.map((res) => {
                      const Icon = res.icon;
                      return (
                        <Link
                          key={res.title}
                          href={res.href}
                          className="group py-3 first:pt-0 last:pb-0 flex items-start justify-between gap-3"
                        >
                          <div className="flex items-start gap-2.5">
                            <Icon
                              className="h-4 w-4 shrink-0 text-[var(--arta-maroon)] mt-0.5"
                              aria-hidden="true"
                            />
                            <div>
                              <h3 className="text-sm font-bold text-[var(--arta-charcoal)] group-hover:text-[var(--arta-maroon)] transition-colors">
                                {res.title}
                              </h3>
                              <p className="mt-1 text-xs leading-relaxed text-[var(--arta-muted)]">
                                {res.description}
                              </p>
                            </div>
                          </div>
                          <ArrowUpRight className="h-4 w-4 shrink-0 text-[var(--arta-muted)] group-hover:text-[var(--arta-maroon)] mt-0.5 transition-colors" />
                        </Link>
                      );
                    })}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
