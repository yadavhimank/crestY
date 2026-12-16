import { SectionHead } from "@/components/site/SectionHead";

const PRINCIPLES: [string, string][] = [
  ["Process first, AI second", "AI on a broken process just makes mistakes faster. We fix the logic first."],
  ["Systems over decks", "No strategy PDFs. Working software and automation that live in your business."],
  ["Execution is the strategy", "Advice fails in the gap before action. We own the build."],
  ["Technology as leverage", "Tools chosen for your constraints, not because they trend."],
];

export function HomePrinciples() {
  return (
    <section className="sec sec--raised">
      <SectionHead title={<>Four rules we <em>don&rsquo;t break.</em></>} />
      <div className="wrap">
        <div style={{ background: "var(--m-ink)", color: "#F4F1EA", borderRadius: 28, padding: "clamp(24px, 4vw, 56px)", position: "relative", overflow: "hidden" }}>
          <svg viewBox="0 0 400 400" aria-hidden="true" style={{ position: "absolute", right: -80, top: -80, width: 420, opacity: 0.18, pointerEvents: "none" }}>
            <g fill="none" stroke="#FF8A66" strokeWidth="1.5">
              {[60, 110, 160, 210].map((r) => <circle key={r} cx="200" cy="200" r={r} />)}
            </g>
          </svg>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8" style={{ position: "relative" }}>
            {PRINCIPLES.map(([t, d]) => (
              <div key={t}>
                <h3 className="m-display" style={{ fontSize: 28, lineHeight: 1.1, color: "#F4F1EA" }}>{t}</h3>
                <p style={{ marginTop: 14, fontSize: 15, lineHeight: 1.55, color: "#CFCABC", maxWidth: "30ch" }}>{d}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
