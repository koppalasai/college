export function InstitutionalHighlights() {
  const highlights = [
    {
      value: "2008",
      label: "Year Established",
      detail: "Avanthi Educational Society (Reg. 392/1991)",
      source: "Mandatory Disclosure",
    },
    {
      value: "11.24",
      unit: "Acres",
      label: "Verified Land Area",
      detail: "Owned campus at Basavapalem, Bhogapuram (6.5 acres sports)",
      source: "Mandatory Disclosure",
    },
    {
      value: "816",
      label: "Sanctioned Annual Intake",
      detail: "660 B.Tech UG seats & 156 MBA / M.Tech PG seats",
      source: "Mandatory Disclosure & Programs",
    },
    {
      value: "24,404",
      label: "Library Volumes",
      detail: "17,725 print + 6,679 DELNET, 2,921 e-journals & 829 NPTEL videos",
      source: "Mandatory Disclosure",
    },
    {
      value: "12",
      unit: "Buses",
      label: "Institutional Fleet",
      detail: "Serving Visakhapatnam, Vizianagaram & Srikakulam",
      source: "arta.ac.in/transport",
    },
  ];

  return (
    <section className="bg-[var(--arta-bg-warm)] border-b border-[var(--arta-border)]">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-5 lg:divide-x lg:divide-[var(--arta-border)]">
          {highlights.map((item, idx) => (
            <div key={item.label} className={idx > 0 ? "lg:pl-7" : ""}>
              <p className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[var(--arta-charcoal)]">
                {item.value}
                {item.unit && (
                  <span className="ml-1.5 text-lg font-bold text-[var(--arta-maroon)]">
                    {item.unit}
                  </span>
                )}
              </p>
              <div className="mt-2 h-0.5 w-8 bg-[var(--arta-maroon)]" />
              <p className="mt-2.5 text-sm font-bold text-[var(--arta-charcoal)]">
                {item.label}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-[var(--arta-slate)]">
                {item.detail}
              </p>
              <p className="mt-1.5 font-mono text-[10px] uppercase tracking-wider text-[var(--arta-muted)]">
                Source: {item.source}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
