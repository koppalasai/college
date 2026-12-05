import Link from "next/link";
import {
  ArrowUpRight,
  BookOpenCheck,
  BriefcaseBusiness,
  Building2,
  FlaskConical,
  Handshake,
  ShieldCheck,
} from "lucide-react";
import { ABOUT_INSTITUTION } from "@/data/leadership";

const WHY_ARTA_ITEMS = [
  {
    num: "01",
    icon: Building2,
    title: "AICTE-Verified Campus & 6.5-Acre Sports Complex",
    description:
      "Owned 11.24-acre campus in Basavapalem, Bhogapuram (Mandatory Disclosure) featuring dedicated classrooms, workshops (WS1 & WS2), and 6.5-acre outdoor grounds.",
    evidenceLabel: "View Mandatory Disclosure",
    evidenceHref: "/disclosures",
  },
  {
    num: "02",
    icon: BookOpenCheck,
    title: "JNTU-GV Curriculum Enriched with Technical Workshops",
    description:
      "Affiliated to JNTU-GV (2024–25 Affiliation Order) under R20/R23 regulations with department workshops in AWS, Full-Stack, VLSI Design Verification & Ethical Hacking.",
    evidenceLabel: "View Exam & Syllabus Portal",
    evidenceHref: "/exams",
  },
  {
    num: "03",
    icon: BriefcaseBusiness,
    title: "4-Year Campus Recruitment Training (CRT)",
    description:
      "Structured year-by-year CRT beginning in 1st year with C, Data Structures, Python, SQL, Aptitude, and specialized 3rd-year tracks for product and service drives.",
    evidenceLabel: "View CRT Roadmap",
    evidenceHref: "/placements#crt",
  },
  {
    num: "04",
    icon: Handshake,
    title: "12 Documented Industry MoUs",
    description:
      "Active functional MoUs with Syntizen Technologies, HMI Engineering, MK Embedded Solutions, Bharat Blockchain Network (IDS), Datapro & CSC India.",
    evidenceLabel: "View MoU Directory",
    evidenceHref: "/research#mous",
  },
  {
    num: "05",
    icon: FlaskConical,
    title: "SOUL 3.0 Central Library & 829 NPTEL Video Courses",
    description:
      "24,404 total volumes (17,725 print + 6,679 DELNET), 4,252 titles, 2,921 branch-wise e-journals, and 150-seat reading room open Mon–Sat.",
    evidenceLabel: "View Library Specifications",
    evidenceHref: "/facilities#library",
  },
  {
    num: "06",
    icon: ShieldCheck,
    title: "12 Statutory Committees & 12-Bus Transport Fleet",
    description:
      "Active Anti-Ragging Squad, Grievance Redressal Cell, ICC/POSH, separate hostels, medical dispensary, and 12 buses serving three coastal districts.",
    evidenceLabel: "View Statutory Committees",
    evidenceHref: "/committees",
  },
];

export function WhyArtaSection() {
  return (
    <section className="bg-white py-16 sm:py-24 border-b border-[var(--arta-border)]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left Sticky Narrative */}
          <div className="lg:col-span-4 space-y-5 lg:sticky lg:top-28">
            <p className="text-xs font-bold uppercase tracking-widest text-[var(--arta-maroon)]">
              Documented Institutional Strengths
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-[var(--arta-charcoal)]">
              Evidence-Backed Academic Foundation
            </h2>
            <div className="arta-rule-gold" />
            <p className="text-sm leading-relaxed text-[var(--arta-slate)]">
              {ABOUT_INSTITUTION.qualityPolicy}
            </p>
          </div>

          {/* Right Numbered Editorial List with Direct Evidence Links */}
          <div className="lg:col-span-8 divide-y divide-[var(--arta-border)] border-t border-b border-[var(--arta-border)]">
            {WHY_ARTA_ITEMS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="py-6 flex flex-col sm:flex-row sm:items-start gap-4 sm:gap-6"
                >
                  <div className="flex items-center gap-3 shrink-0">
                    <span className="font-mono text-xs font-bold text-[var(--arta-muted)]">
                      {item.num}
                    </span>
                    <div className="flex h-10 w-10 items-center justify-center rounded-sm bg-[var(--arta-maroon-tint)] text-[var(--arta-maroon)] border border-[var(--arta-maroon)]/15">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <h3 className="font-display text-lg font-bold text-[var(--arta-charcoal)]">
                      {item.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-[var(--arta-slate)]">
                      {item.description}
                    </p>
                    <Link
                      href={item.evidenceHref}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--arta-maroon)] hover:underline"
                    >
                      {item.evidenceLabel}
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
