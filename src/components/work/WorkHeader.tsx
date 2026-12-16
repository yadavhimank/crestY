export function WorkHeader() {
  return (
    <section className="wrap" style={{ paddingTop: 140, paddingBottom: 24 }}>
      <h1 className="m-display text-[44px] sm:text-[64px] md:text-[88px]" style={{ lineHeight: 0.96, maxWidth: 1100 }}>
        Systems we&rsquo;ve <em className="hero-title" style={{ fontStyle: "italic", color: "var(--m-accent)" }}>shipped</em>, not slides we&rsquo;ve drawn.
      </h1>
      <div style={{ display: "flex", gap: 40, flexWrap: "wrap", marginTop: 32 }}>
        {([["10", "Live systems"], ["6", "Industries"], ["3.2yr", "Avg. lifespan"]] as [string, string][]).map(([n, l]) => (
          <div key={l}>
            <div className="m-display" style={{ fontSize: 44 }}>{n}</div>
            <div className="muted-line">{l}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
