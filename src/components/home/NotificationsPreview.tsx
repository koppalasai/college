import Link from "next/link";
import { ArrowRight, ExternalLink, FileText } from "lucide-react";
import { OFFICIAL_NOTIFICATIONS } from "@/data/notifications";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function NotificationsPreview() {
  const featuredNotice = OFFICIAL_NOTIFICATIONS[0];
  const ledgerNotices = OFFICIAL_NOTIFICATIONS.slice(1, 7);

  return (
    <section className="bg-white py-16 sm:py-20 border-b border-[var(--arta-border)]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left Sticky Header + Urgent Callout */}
          <div className="lg:col-span-4 space-y-6">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-[var(--arta-maroon)]">
                Academic Bulletin
              </p>
              <h2 className="mt-1.5 font-display text-2xl sm:text-3xl font-extrabold text-[var(--arta-charcoal)]">
                Official Notifications &amp; Exam Cell
              </h2>
              <div className="arta-rule-gold mt-3 mb-4" />
              <p className="text-xs sm:text-sm leading-relaxed text-[var(--arta-slate)]">
                Verified JNTU-GV examination timetables, PC &amp; CMM certificate availability updates, and academic circulars.
              </p>
            </div>

            {/* Featured Urgent Notice */}
            <div className="border-l-4 border-[var(--arta-maroon)] bg-[var(--arta-bg-warm)] p-5 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <Badge variant="maroon">Latest Priority Notice</Badge>
                <time className="font-mono text-xs text-[var(--arta-muted)]">
                  {featuredNotice.date}
                </time>
              </div>
              <h3 className="font-display text-base font-bold leading-snug text-[var(--arta-charcoal)]">
                {featuredNotice.title}
              </h3>
              <a
                href={featuredNotice.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--arta-maroon)] hover:underline"
              >
                <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                Open Official PDF
                <ExternalLink className="h-3 w-3" aria-hidden="true" />
              </a>
            </div>

            <Link
              href="/notifications"
              className={cn(
                buttonVariants({ variant: "outline", size: "md" }),
                "rounded-sm"
              )}
            >
              View All Notifications
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          {/* Right Clean Chronological Ledger (Not repetitive box cards) */}
          <div className="lg:col-span-8 border-t border-[var(--arta-border)]">
            <ul className="divide-y divide-[var(--arta-border)]">
              {ledgerNotices.map((notice) => (
                <li
                  key={notice.id}
                  className="group py-4 sm:py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 transition-colors hover:bg-[var(--arta-bg-warm)]/60 sm:px-3"
                >
                  <div className="flex flex-col sm:flex-row sm:items-baseline gap-2 sm:gap-5 min-w-0">
                    <time className="shrink-0 font-mono text-xs font-semibold text-[var(--arta-maroon)] w-24">
                      {notice.date}
                    </time>
                    <div className="space-y-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-[11px] font-bold uppercase tracking-wider text-[var(--arta-muted)]">
                          {notice.category}
                        </span>
                        {notice.regulation && (
                          <span className="font-mono text-[10px] font-semibold px-1.5 py-0.5 rounded-sm bg-[var(--arta-bg-stone)] text-[var(--arta-charcoal)]">
                            {notice.regulation}
                          </span>
                        )}
                      </div>
                      <h3 className="text-sm font-semibold text-[var(--arta-charcoal)] group-hover:text-[var(--arta-maroon)] transition-colors">
                        {notice.title}
                      </h3>
                    </div>
                  </div>

                  <a
                    href={notice.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="shrink-0 inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--arta-maroon)] hover:underline w-fit"
                  >
                    <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                    {notice.isExternalPdf ? "Download PDF" : "Open Notice"}
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
