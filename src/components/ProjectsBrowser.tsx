"use client";

import { useMemo, useState } from "react";
import { projects, type Sector } from "@/lib/data";
import ProjectCard from "./ProjectCard";

const FILTERS: ("All" | Sector)[] = ["All", "Mini-grids", "Agriculture"];
const SORTS = ["Newest", "Highest return", "Closing soon", "Most funded"] as const;

export default function ProjectsBrowser() {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("All");
  const [sort, setSort] = useState<(typeof SORTS)[number]>("Newest");

  const shown = useMemo(() => {
    const list = projects.filter((p) => filter === "All" || p.sector === filter);
    // Return rates and closing dates are placeholders, so only "Most funded" reorders for now.
    if (sort === "Most funded") return [...list].sort((a, b) => b.pct - a.pct);
    return list;
  }, [filter, sort]);

  return (
    <>
      <div className="wrap" style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: 16, paddingBottom: 32 }}>
        <div role="group" aria-label="Filter by sector" className="btn-row" style={{ gap: 8 }}>
          {FILTERS.map((f) => (
            <button key={f} type="button" className="pill" aria-pressed={f === filter} onClick={() => setFilter(f)}>
              {f}
            </button>
          ))}
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8, alignItems: "center" }}>
          <label htmlFor="sort" style={{ fontSize: 14, fontWeight: 600 }}>Sort by</label>
          <select id="sort" className="input" style={{ width: "auto", borderRadius: 999, paddingRight: 36 }} value={sort} onChange={(e) => setSort(e.target.value as (typeof SORTS)[number])}>
            {SORTS.map((s) => <option key={s}>{s}</option>)}
          </select>
        </div>
      </div>
      <section className="wrap" style={{ paddingBottom: 96 }} aria-label="Projects">
        <div className="muted" style={{ fontSize: 14, marginBottom: 16 }} aria-live="polite">
          {shown.length} {shown.length === 1 ? "project" : "projects"}
        </div>
        <div className="project-grid">
          {shown.map((p) => <ProjectCard key={p.slug} p={p} headingLevel="h2" />)}
        </div>
      </section>
    </>
  );
}
