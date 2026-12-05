import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Calendar } from "lucide-react";
import { CAMPUS_EVENTS } from "@/data/campus-life";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function CampusLifePreview() {
  const leadStory = CAMPUS_EVENTS[0];
  const secondaryStories = [CAMPUS_EVENTS[2], CAMPUS_EVENTS[3], CAMPUS_EVENTS[4]];

  return (
    <section className="bg-white py-16 sm:py-24 border-b border-[var(--arta-border)]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-widest text-[var(--arta-maroon)]">
              Campus Life &amp; Storytelling
            </p>
            <h2 className="mt-1.5 font-display text-3xl sm:text-4xl font-extrabold text-[var(--arta-charcoal)]">
              Technical Fests, Industrial Visits &amp; Student Culture
            </h2>
            <div className="arta-rule-gold mt-3" />
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <Link
              href="/campus-life"
              className={cn(buttonVariants({ variant: "outline", size: "sm" }), "rounded-sm")}
            >
              All Activities
            </Link>
            <Link
              href="/gallery"
              className={cn(buttonVariants({ variant: "primary", size: "sm" }), "rounded-sm")}
            >
              Open Photo Gallery
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>

        {/* Magazine Editorial Layout: 1 Lead Photo Feature + 3 Clean Horizontal Stories */}
        <div className="grid gap-8 lg:grid-cols-12">
          {/* Lead Feature Story (6 cols) */}
          <article className="lg:col-span-6 flex flex-col justify-between border border-[var(--arta-border)] rounded-sm overflow-hidden bg-[var(--arta-bg-warm)]">
            <div className="relative aspect-[16/10] w-full bg-[var(--arta-bg-stone)]">
              <Image
                src={leadStory.image}
                alt={leadStory.title}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
            <div className="p-6 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <Badge variant="maroon">{leadStory.category}</Badge>
                <span className="inline-flex items-center gap-1 font-mono text-xs text-[var(--arta-muted)]">
                  <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                  {leadStory.date}
                </span>
              </div>
              <h3 className="font-display text-2xl font-extrabold text-[var(--arta-charcoal)]">
                {leadStory.title}
              </h3>
              <p className="text-sm leading-relaxed text-[var(--arta-slate)]">
                {leadStory.summary}
              </p>
            </div>
          </article>

          {/* Right 3 Stacked Photographic Stories (6 cols) */}
          <div className="lg:col-span-6 divide-y divide-[var(--arta-border)] border-t border-b border-[var(--arta-border)]">
            {secondaryStories.map((ev) => (
              <article
                key={ev.id}
                className="py-4 first:pt-0 last:pb-0 grid grid-cols-12 gap-4 items-center"
              >
                <div className="col-span-5 relative aspect-[16/10] overflow-hidden rounded-sm border border-[var(--arta-border)] bg-[var(--arta-bg-stone)]">
                  <Image
                    src={ev.image}
                    alt={ev.title}
                    fill
                    sizes="(max-width: 1024px) 40vw, 20vw"
                    className="object-cover"
                  />
                </div>
                <div className="col-span-7 space-y-1.5">
                  <div className="flex items-center gap-2 text-[11px]">
                    <span className="font-bold uppercase tracking-wider text-[var(--arta-maroon)]">
                      {ev.category}
                    </span>
                    <span className="text-[var(--arta-muted)]">&bull;</span>
                    <span className="font-mono text-[var(--arta-muted)]">{ev.date}</span>
                  </div>
                  <h3 className="font-display text-base font-bold leading-snug text-[var(--arta-charcoal)]">
                    {ev.title}
                  </h3>
                  <p className="text-xs leading-relaxed text-[var(--arta-slate)] line-clamp-2">
                    {ev.summary}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
