"use client";

import * as React from "react";
import { Search } from "lucide-react";
import {
  BRANCH_SUMMARY_2024_25,
  RECRUITERS_2024_25,
} from "@/data/placements";
import { Input, Select } from "@/components/ui/primitives";
import { Badge } from "@/components/ui/badge";

export function PlacementsExplorer() {
  const [query, setQuery] = React.useState("");
  const [sourceFilter, setSourceFilter] = React.useState("ALL");

  const sources = [
    "ALL",
    "Consolidated PDF (28-05-2025)",
    "Official Portal Notice (2024–25)",
  ];

  const filteredRecruiters = RECRUITERS_2024_25.filter((item) => {
    const matchesQuery =
      !query.trim() ||
      item.company.toLowerCase().includes(query.toLowerCase()) ||
      item.sector.toLowerCase().includes(query.toLowerCase()) ||
      item.packageRange.toLowerCase().includes(query.toLowerCase());
    const matchesSource =
      sourceFilter === "ALL" || item.sourceDoc === sourceFilter;
    return matchesQuery && matchesSource;
  });

  return (
    <div className="space-y-8">
      {/* Branch-wise Verified Summary (2024-25 PDF Page 4) */}
      <div className="rounded-sm border border-[var(--arta-border)] bg-white p-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-5">
          <div>
            <h3 className="font-display text-xl font-bold text-[var(--arta-charcoal)]">
              Department-Wise Selections Summary (2024–25)
            </h3>
            <p className="text-xs text-[var(--arta-muted)] mt-0.5">
              Source: ARTB Consolidated Placement List PDF (28-05-2025, Page 4 Summary Table — Total 155)
            </p>
          </div>
          <Badge variant="maroon">Summary Total: 155 Offers</Badge>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-6">
          {BRANCH_SUMMARY_2024_25.map((b) => (
            <div
              key={b.branch}
              className="rounded-sm border border-[var(--arta-border)] bg-[var(--arta-bg-warm)] p-4"
            >
              <p className="font-mono text-xs font-bold text-[var(--arta-maroon)]">
                {b.branch}
              </p>
              <p className="mt-1 font-display text-2xl font-extrabold text-[var(--arta-charcoal)]">
                {b.offersReported}
              </p>
              <p className="mt-1 text-[11px] text-[var(--arta-slate)] leading-snug">
                {b.branchName}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Filterable Recruiter & Package Table (Privacy-Safe) */}
      <div id="records" className="rounded-sm border border-[var(--arta-border)] bg-white overflow-hidden">
        <div className="border-b border-[var(--arta-border)] bg-[var(--arta-bg-warm)] p-4 sm:p-5 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <h3 className="font-display text-lg font-bold text-[var(--arta-charcoal)]">
                Verified Recruiters, Offer Counts &amp; Package Bands (2024–25)
              </h3>
              <p className="text-xs text-[var(--arta-muted)] mt-0.5">
                Individual student identities are omitted online to protect student privacy; refer to the official PDF for audited college records.
              </p>
            </div>
            <span className="text-xs font-mono text-[var(--arta-muted)]">
              Showing {filteredRecruiters.length} of {RECRUITERS_2024_25.length} recruiters
            </span>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div className="relative">
              <Search className="h-4 w-4 text-[var(--arta-muted)] absolute left-3 top-3" />
              <Input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search recruiter, sector, or package (e.g., 3.5 LPA)..."
                className="pl-9"
                aria-label="Search recruiters"
              />
            </div>

            <Select
              value={sourceFilter}
              onChange={(e) => setSourceFilter(e.target.value)}
              aria-label="Filter by source document"
            >
              {sources.map((s) => (
                <option key={s} value={s}>
                  {s === "ALL" ? "All Official Sources" : s}
                </option>
              ))}
            </Select>
          </div>
        </div>

        <div className="overflow-x-auto arta-scroll">
          <table className="w-full text-left text-xs sm:text-sm">
            <thead className="bg-[var(--arta-maroon)] text-white">
              <tr>
                <th className="px-4 py-3 font-semibold w-14">#</th>
                <th className="px-4 py-3 font-semibold">Recruiter Name</th>
                <th className="px-4 py-3 font-semibold">Industry Sector</th>
                <th className="px-4 py-3 font-semibold">Offers Reported</th>
                <th className="px-4 py-3 font-semibold">Package Band</th>
                <th className="px-4 py-3 font-semibold">Source Record</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--arta-border)]">
              {filteredRecruiters.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-4 py-8 text-center text-xs text-[var(--arta-muted)]">
                    No matching recruiter records found.
                  </td>
                </tr>
              ) : (
                filteredRecruiters.map((row, idx) => (
                  <tr key={row.company} className="hover:bg-[var(--arta-bg-warm)]">
                    <td className="px-4 py-2.5 font-mono text-xs text-[var(--arta-muted)]">
                      {idx + 1}
                    </td>
                    <td className="px-4 py-2.5 font-semibold text-[var(--arta-charcoal)] whitespace-nowrap">
                      {row.company}
                    </td>
                    <td className="px-4 py-2.5 text-[var(--arta-slate)] whitespace-nowrap">
                      {row.sector}
                    </td>
                    <td className="px-4 py-2.5 font-mono font-bold text-[var(--arta-maroon)] whitespace-nowrap">
                      {row.offersCount}
                    </td>
                    <td className="px-4 py-2.5 whitespace-nowrap">
                      <Badge variant="goldSoft">{row.packageRange}</Badge>
                    </td>
                    <td className="px-4 py-2.5 text-xs text-[var(--arta-muted)] whitespace-nowrap">
                      {row.sourceDoc}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
