"use client";

import * as React from "react";
import { Search } from "lucide-react";
import { FACULTY_ROSTER } from "@/data/departments";
import { Input } from "@/components/ui/primitives";
import { Badge } from "@/components/ui/badge";

const DEPT_TABS = ["ALL", "CSE", "ECE", "EEE", "MECH", "MBA", "BS & H"] as const;

export function FacultyDirectory() {
  const [activeDept, setActiveDept] = React.useState<string>("ALL");
  const [query, setQuery] = React.useState("");

  const allFaculty = React.useMemo(
    () => Object.values(FACULTY_ROSTER).flat(),
    []
  );

  const filtered = allFaculty.filter((f) => {
    const matchDept = activeDept === "ALL" || f.department === activeDept;
    const matchQuery =
      !query.trim() ||
      f.name.toLowerCase().includes(query.toLowerCase()) ||
      f.designation.toLowerCase().includes(query.toLowerCase()) ||
      f.department.toLowerCase().includes(query.toLowerCase());
    return matchDept && matchQuery;
  });

  return (
    <div className="space-y-6">
      <div className="rounded-lg border border-[var(--arta-border)] bg-white p-4 sm:p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="relative w-full lg:max-w-sm">
          <Search className="h-4 w-4 text-[var(--arta-muted)] absolute left-3 top-3" />
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search faculty by name or designation..."
            className="pl-9"
            aria-label="Search faculty"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          {DEPT_TABS.map((dept) => (
            <button
              key={dept}
              type="button"
              onClick={() => setActiveDept(dept)}
              className={`rounded-md px-3 py-1.5 text-xs font-semibold border transition-colors cursor-pointer ${
                activeDept === dept
                  ? "bg-[var(--arta-maroon)] text-white border-[var(--arta-maroon)]"
                  : "bg-[var(--arta-bg-warm)] text-[var(--arta-charcoal)] border-[var(--arta-border)] hover:border-[var(--arta-maroon)]"
              }`}
            >
              {dept === "ALL" ? `All Departments (${allFaculty.length})` : dept}
            </button>
          ))}
        </div>
      </div>

      <div className="overflow-hidden rounded-lg border border-[var(--arta-border)] bg-white">
        <div className="overflow-x-auto arta-scroll">
          <table className="w-full text-left text-xs sm:text-sm">
            <thead className="bg-[var(--arta-maroon)] text-white">
              <tr>
                <th className="px-4 py-3 font-semibold w-14">#</th>
                <th className="px-4 py-3 font-semibold">Faculty Name</th>
                <th className="px-4 py-3 font-semibold">Department</th>
                <th className="px-4 py-3 font-semibold">Designation</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--arta-border)]">
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={4} className="px-4 py-8 text-center text-xs text-[var(--arta-muted)]">
                    No matching faculty members found.
                  </td>
                </tr>
              ) : (
                filtered.map((f, idx) => (
                  <tr key={f.department + f.sno + f.name} className="hover:bg-[var(--arta-bg-warm)]">
                    <td className="px-4 py-2.5 font-mono text-xs text-[var(--arta-muted)]">
                      {idx + 1}
                    </td>
                    <td className="px-4 py-2.5 font-semibold text-[var(--arta-charcoal)]">
                      {f.name}
                    </td>
                    <td className="px-4 py-2.5">
                      <Badge variant="maroonTint">{f.department}</Badge>
                    </td>
                    <td className="px-4 py-2.5 text-[var(--arta-slate)]">
                      {f.designation}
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
