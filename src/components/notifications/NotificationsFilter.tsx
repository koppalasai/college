"use client";

import * as React from "react";
import { ExternalLink, FileText, Search } from "lucide-react";
import {
  OFFICIAL_NOTIFICATIONS,
  type NotificationCategory,
} from "@/data/notifications";
import { Input } from "@/components/ui/primitives";
import { Badge } from "@/components/ui/badge";

const CATEGORIES: Array<"All" | NotificationCategory> = [
  "All",
  "Examination",
  "Timetable",
  "PC & CMM",
  "Circular & Event",
];

export function NotificationsFilter() {
  const [search, setSearch] = React.useState("");
  const [category, setCategory] = React.useState<"All" | NotificationCategory>("All");

  const filtered = OFFICIAL_NOTIFICATIONS.filter((item) => {
    const matchCategory = category === "All" || item.category === category;
    const matchSearch =
      !search.trim() ||
      item.title.toLowerCase().includes(search.toLowerCase()) ||
      item.date.toLowerCase().includes(search.toLowerCase()) ||
      (item.regulation && item.regulation.toLowerCase().includes(search.toLowerCase()));
    return matchCategory && matchSearch;
  });

  return (
    <div className="space-y-6">
      {/* Search & Filter Controls */}
      <div className="rounded-lg border border-[var(--arta-border)] bg-white p-4 sm:p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="relative w-full md:max-w-sm">
          <Search className="h-4 w-4 text-[var(--arta-muted)] absolute left-3 top-3" />
          <Input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by title, regulation (R20/R23), or date..."
            className="pl-9"
            aria-label="Search notifications"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`rounded-md px-3 py-1.5 text-xs font-semibold border transition-colors cursor-pointer ${
                category === cat
                  ? "bg-[var(--arta-maroon)] text-white border-[var(--arta-maroon)]"
                  : "bg-[var(--arta-bg-warm)] text-[var(--arta-charcoal)] border-[var(--arta-border)] hover:border-[var(--arta-maroon)]"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Results List */}
      <div className="space-y-3">
        {filtered.length === 0 ? (
          <div className="rounded-lg border border-[var(--arta-border)] bg-white p-8 text-center text-sm text-[var(--arta-muted)]">
            No notifications match your search query.
          </div>
        ) : (
          filtered.map((item) => (
            <article
              key={item.id}
              className="rounded-lg border border-[var(--arta-border)] bg-white p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:border-[var(--arta-maroon)]/45 transition-colors"
            >
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge variant={item.isUrgent ? "maroon" : "maroonTint"}>
                    {item.category}
                  </Badge>
                  {item.regulation && (
                    <Badge variant="goldSoft">{item.regulation}</Badge>
                  )}
                  <time className="font-mono text-xs text-[var(--arta-muted)]">
                    {item.date}
                  </time>
                </div>
                <h2 className="text-sm sm:text-base font-semibold text-[var(--arta-charcoal)]">
                  {item.title}
                </h2>
              </div>

              <a
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center gap-1.5 rounded-md border border-[var(--arta-maroon)] px-3.5 py-2 text-xs font-semibold text-[var(--arta-maroon)] hover:bg-[var(--arta-maroon-tint)] transition-colors"
              >
                <FileText className="h-3.5 w-3.5" />
                {item.isExternalPdf ? "Download / View PDF" : "Open Circular"}
                <ExternalLink className="h-3 w-3" />
              </a>
            </article>
          ))
        )}
      </div>
    </div>
  );
}
