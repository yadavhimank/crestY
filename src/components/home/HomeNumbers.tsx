const STATS: [string, string][] = [
  ["+70hrs", "Saved per week · K2 CRM"],
  ["3.2×",   "Order throughput · Barnshenn"],
  ["94%",    "Auto-resolved calls · Mirexa"],
  ["10",     "Live operating systems"],
];

export function HomeNumbers() {
  return (
    <section className="sec">
      <div className="wrap">
        <div className="grid grid-cols-1 md:grid-cols-[1.2fr_1fr] gap-6 md:gap-16 items-end" style={{ marginBottom: 48 }}>
          <h2 className="m-display h-sec">Numbers we <em>stand behind.</em></h2>
          <p className="lead">Reported by clients, measured the quarter after launch. No projections, no &lsquo;up to&rsquo;.</p>
        </div>
        <dl className="grid grid-cols-2 lg:grid-cols-4" style={{ margin: 0, background: "var(--m-ink)", color: "var(--m-bg)", borderRadius: 28, overflow: "hidden" }}>
          {STATS.map(([n, l], i) => (
            <div key={l} style={{ padding: "40px 28px 36px", borderLeft: i ? "1px solid rgba(244,241,234,0.16)" : 0 }}>
              <dd className="m-display" style={{ margin: 0, fontSize: "clamp(48px, 7vw, 112px)", lineHeight: 0.95, letterSpacing: "-0.04em", fontVariantNumeric: "tabular-nums", color: i === 3 ? "#FF8A66" : "var(--m-bg)" }}>{n}</dd>
              <dt style={{ marginTop: 18, fontSize: 14, color: "#B9B4A7" }}>{l}</dt>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
