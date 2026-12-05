import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Calendar, HeartHandshake, Sparkles } from "lucide-react";
import { PageBanner } from "@/components/shared/PageBanner";
import { CAMPUS_EVENTS } from "@/data/campus-life";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Campus Life, Events & NSS Activities",
  description:
    "Student technical fests (SANKALP 2K26, Tech Visista), industrial visits (Infosys, BSNL), workshops, cultural events, and NSS outreach at ARTA.",
};

const ADDITIONAL_HIGHLIGHTS = [
  "NSS Outreach Activities & Community Notebook Distribution in surrounding villages",
  "Department Symposiums on Industrial Robotics, Internet of Things & Total Station",
  "One-Week Workshops on Node.js, React.js, Salesforce, DevOps & Full-Stack Development",
  "Hands-on VLSI Design Verification Workshop by Abhyasa Semicon Technologies",
  "Anti-Ragging Awareness Meets, Road Safety & Digital Detox Drives",
  "International Yoga Day, Engineers Day, Freshers Day & Annual Day Celebrations",
];

export default function CampusLifePage() {
  return (
    <>
      <PageBanner
        breadcrumbs={[{ label: "Campus Life & Activities" }]}
        eyebrow="Student Development"
        title="Campus Life, Technical Fests & NSS Outreach"
        description="Vibrant academic, technical, cultural, and community engagement shaping well-rounded engineers and responsible citizens."
      />

      <section className="bg-white py-14 sm:py-16 border-b border-[var(--arta-border)]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[var(--arta-charcoal)]">
                Featured Events &amp; Industrial Visits
              </h2>
              <div className="arta-rule-gold mt-3" />
            </div>
            <Link
              href="/gallery"
              className={cn(buttonVariants({ variant: "primary", size: "sm" }))}
            >
              Open Full Photo Gallery
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {CAMPUS_EVENTS.map((ev) => (
              <article
                key={ev.id}
                className="overflow-hidden rounded-lg border border-[var(--arta-border)] bg-[var(--arta-bg-warm)] flex flex-col justify-between"
              >
                <div>
                  <div className="relative aspect-[16/10] w-full bg-white">
                    <Image
                      src={ev.image}
                      alt={ev.title}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover"
                    />
                  </div>
                  <div className="p-5">
                    <div className="flex items-center justify-between gap-2 mb-2.5">
                      <Badge variant="maroonTint">{ev.category}</Badge>
                      <span className="inline-flex items-center gap-1 font-mono text-[11px] text-[var(--arta-muted)]">
                        <Calendar className="h-3 w-3" />
                        {ev.date}
                      </span>
                    </div>
                    <h3 className="font-serif text-lg font-bold text-[var(--arta-charcoal)]">
                      {ev.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-[var(--arta-slate)]">
                      {ev.summary}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[var(--arta-bg-warm)] py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-lg border border-[var(--arta-border)] bg-white p-6 sm:p-8 space-y-5">
            <div className="flex items-center gap-2 text-[var(--arta-maroon)] font-bold text-xs uppercase tracking-widest">
              <HeartHandshake className="h-4 w-4" />
              <span>NSS Wing &amp; Co-Curricular Programs</span>
            </div>
            <h2 className="font-serif text-2xl font-bold text-[var(--arta-charcoal)]">
              Co-Curricular Workshops &amp; Community Service
            </h2>
            <div className="grid gap-3 sm:grid-cols-2">
              {ADDITIONAL_HIGHLIGHTS.map((item) => (
                <div
                  key={item}
                  className="flex items-start gap-2.5 rounded-md border border-[var(--arta-border)] bg-[var(--arta-bg-warm)] p-4 text-xs sm:text-sm text-[var(--arta-charcoal)]"
                >
                  <Sparkles className="h-4 w-4 shrink-0 text-[var(--arta-maroon)] mt-0.5" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
