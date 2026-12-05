import type { Metadata } from "next";
import Image from "next/image";
import { Award, Phone, Quote } from "lucide-react";
import { PageBanner } from "@/components/shared/PageBanner";
import { LEADERSHIP_PROFILES, PRINCIPAL_PROFILE } from "@/data/leadership";
import { Badge } from "@/components/ui/badge";

export const metadata: Metadata = {
  title: "Leadership & Principal's Desk",
  description:
    "Messages from the Founder, President, General Secretary, Managing Director, Vice President, and Principal of Avanthi's Research & Technological Academy.",
};

export default function LeadershipPage() {
  return (
    <>
      <PageBanner
        breadcrumbs={[
          { label: "About ARTA", href: "/about" },
          { label: "Leadership & Principal" },
        ]}
        eyebrow="Administration & Stewardship"
        title="Institutional Leadership & Principal's Desk"
        description="Guided by the visionary leadership of the Avanthi Educational Society and experienced academic administrators."
      />

      {/* Principal's Desk */}
      <section id="principal" className="bg-white py-14 sm:py-16 border-b border-[var(--arta-border)]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-4">
              <div className="overflow-hidden rounded-lg border border-[var(--arta-border)] bg-[var(--arta-bg-warm)]">
                <div className="relative aspect-[4/3] w-full">
                  <Image
                    src={PRINCIPAL_PROFILE.image}
                    alt={PRINCIPAL_PROFILE.name}
                    fill
                    sizes="(max-width: 1024px) 100vw, 33vw"
                    className="object-cover"
                  />
                </div>
                <div className="p-5 border-t border-[var(--arta-border)]">
                  <Badge variant="maroon">Principal&apos;s Desk</Badge>
                  <h2 className="mt-2.5 font-serif text-xl font-bold text-[var(--arta-charcoal)]">
                    {PRINCIPAL_PROFILE.name}
                  </h2>
                  <p className="mt-1 text-xs font-medium text-[var(--arta-slate)]">
                    {PRINCIPAL_PROFILE.title}
                  </p>
                  <p className="mt-3 text-xs leading-relaxed text-[var(--arta-muted)]">
                    {PRINCIPAL_PROFILE.qualifications}
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-8 space-y-6">
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-[var(--arta-maroon)]">
                  Message from the Principal
                </p>
                <h3 className="mt-1.5 font-serif text-2xl sm:text-3xl font-bold text-[var(--arta-charcoal)]">
                  Academic Rigor, Innovation &amp; Holistic Mentorship
                </h3>
                <div className="arta-rule-gold mt-3" />
              </div>

              <div className="space-y-4 text-sm sm:text-base leading-relaxed text-[var(--arta-slate)]">
                {PRINCIPAL_PROFILE.message.map((para) => (
                  <p key={para}>{para}</p>
                ))}
              </div>

              <div className="rounded-lg border border-[var(--arta-border)] bg-[var(--arta-bg-warm)] p-5">
                <p className="text-xs font-bold uppercase tracking-wider text-[var(--arta-maroon)] mb-3 flex items-center gap-2">
                  <Award className="h-4 w-4" />
                  Academic &amp; Research Distinctions
                </p>
                <ul className="space-y-2 text-xs sm:text-sm text-[var(--arta-charcoal)]">
                  {PRINCIPAL_PROFILE.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--arta-maroon)]" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <p className="text-xs text-[var(--arta-muted)] italic">
                Note: {PRINCIPAL_PROFILE.note}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Avanthi Educational Society Leadership */}
      <section className="bg-[var(--arta-bg-warm)] py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-bold uppercase tracking-widest text-[var(--arta-maroon)]">
              Avanthi Educational Society
            </p>
            <h2 className="mt-1.5 font-serif text-2xl sm:text-3xl font-bold text-[var(--arta-charcoal)]">
              Trust &amp; Executive Leadership Messages
            </h2>
            <div className="arta-rule-gold mt-3" />
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {LEADERSHIP_PROFILES.map((leader) => (
              <article
                key={leader.id}
                className="rounded-lg border border-[var(--arta-border)] bg-white p-6 flex flex-col justify-between gap-4"
              >
                <div className="flex flex-col sm:flex-row gap-5 items-start">
                  {leader.image && (
                    <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-md border border-[var(--arta-border)] bg-[var(--arta-bg-warm)]">
                      <Image
                        src={leader.image}
                        alt={leader.name}
                        fill
                        sizes="96px"
                        className="object-cover"
                      />
                    </div>
                  )}
                  <div>
                    <Badge variant="maroonTint">{leader.role}</Badge>
                    <h3 className="mt-2 font-serif text-xl font-bold text-[var(--arta-charcoal)]">
                      {leader.name}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-[var(--arta-muted)]">
                      {leader.designation}
                    </p>
                    {leader.contact && (
                      <p className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--arta-maroon)]">
                        <Phone className="h-3.5 w-3.5" />
                        {leader.contact}
                      </p>
                    )}
                  </div>
                </div>

                {leader.quote && (
                  <blockquote className="rounded-md bg-[var(--arta-bg-warm)] p-4 border-l-3 border-[var(--arta-maroon)] text-xs sm:text-sm leading-relaxed text-[var(--arta-slate)]">
                    <Quote className="h-4 w-4 text-[var(--arta-gold-ink)] mb-1.5" />
                    {leader.quote}
                  </blockquote>
                )}
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
