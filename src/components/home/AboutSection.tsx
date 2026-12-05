import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { ABOUT_INSTITUTION } from "@/data/leadership";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function AboutSection() {
  return (
    <section className="bg-white py-16 sm:py-24 border-b border-[var(--arta-border)]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left Editorial Manifesto & Mission Ledger */}
          <div className="lg:col-span-7 space-y-8">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-[var(--arta-maroon)]">
                Institutional Heritage &amp; Purpose
              </p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-extrabold text-[var(--arta-charcoal)]">
                Shaping Ethical Engineers &amp; Leaders Since 2008
              </h2>
              <div className="arta-rule-gold mt-4" />
            </div>

            <p className="text-base leading-relaxed text-[var(--arta-slate)]">
              {ABOUT_INSTITUTION.intro}
            </p>

            {/* Editorial Vision Quote */}
            <blockquote className="border-l-4 border-[var(--arta-maroon)] pl-5 py-1">
              <p className="text-[11px] font-bold uppercase tracking-widest text-[var(--arta-maroon)] mb-1.5">
                Vision of the Institute
              </p>
              <p className="text-base sm:text-lg font-semibold leading-relaxed text-[var(--arta-charcoal)]">
                &ldquo;{ABOUT_INSTITUTION.vision}&rdquo;
              </p>
            </blockquote>

            {/* Numbered Mission Hairline Ledger */}
            <div>
              <p className="text-[11px] font-bold uppercase tracking-widest text-[var(--arta-muted)] mb-3">
                Institutional Mission
              </p>
              <ol className="divide-y divide-[var(--arta-border)] border-t border-b border-[var(--arta-border)]">
                {ABOUT_INSTITUTION.mission.map((m, i) => (
                  <li key={m} className="py-3.5 flex items-start gap-4">
                    <span className="font-mono text-xs font-bold text-[var(--arta-maroon)] pt-0.5">
                      0{i + 1}
                    </span>
                    <span className="text-sm leading-relaxed text-[var(--arta-slate)]">
                      {m}
                    </span>
                  </li>
                ))}
              </ol>
            </div>

            <div className="flex flex-wrap items-center gap-3.5">
              <Link
                href="/about"
                className={cn(buttonVariants({ variant: "primary", size: "md" }), "rounded-sm")}
              >
                About ARTA &amp; Governing Body
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/leadership"
                className={cn(buttonVariants({ variant: "outline", size: "md" }), "rounded-sm")}
              >
                Leadership &amp; Principal&apos;s Desk
              </Link>
            </div>
          </div>

          {/* Right Layered Campus & Founder Storytelling Column */}
          <div className="lg:col-span-5 space-y-6">
            <div className="overflow-hidden rounded-sm border border-[var(--arta-border)] bg-[var(--arta-bg-warm)]">
              <div className="relative aspect-[4/3] w-full">
                <Image
                  src="/images/events/techfest-1.jpg"
                  alt="Founder Sri M Srinivasa Rao Garu inspecting student engineering projects at ARTA"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
              </div>
              <p className="px-4 py-3 text-xs leading-relaxed text-[var(--arta-slate)] border-t border-[var(--arta-border)] bg-white">
                Founder Sri. M. Srinivasa Rao Garu interacting with engineering students at Tech Visista.
              </p>
            </div>

            {/* Founder & Society Note Strip */}
            <div className="flex items-center gap-4 border border-[var(--arta-border)] bg-[var(--arta-bg-warm)] p-4 rounded-sm">
              <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-sm border border-[var(--arta-border)] bg-white">
                <Image
                  src="/images/leadership/founder.jpg"
                  alt="Sri. M. Srinivasa Rao Garu, Founder"
                  fill
                  sizes="64px"
                  className="object-cover"
                />
              </div>
              <div className="min-w-0">
                <p className="text-[11px] font-bold uppercase tracking-wider text-[var(--arta-maroon)]">
                  Avanthi Educational Society (Est. 1991)
                </p>
                <p className="text-sm font-bold text-[var(--arta-charcoal)] truncate">
                  Sri. M. Srinivasa Rao Garu
                </p>
                <p className="text-xs text-[var(--arta-muted)] line-clamp-2 mt-0.5">
                  13+ educational institutions &bull; 16,000+ students across Engineering, Science &amp; Management.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
