import { SectionHead } from "@/components/site/SectionHead";

const QUOTES = [
  { q: "Mettle rebuilt the spine of our operations. Same team, twice the throughput.", name: "Rajpal Yadav", role: "Founder, K2 Renewals" },
  { q: "They wrote less software than I expected, and the team adopted all of it.", name: "Idris O.", role: "COO, Barnshenn" },
  { q: "The diagnostic alone was worth the engagement. The system we got was the bonus.", name: "Marta E.", role: "Director, Medcare Pharma" },
];

const initials = (n: string) => n.split(" ").map((p) => p[0]).join("").slice(0, 2);

export function HomeTestimonials() {
  return (
    <section className="sec sec--raised">
      <SectionHead title={<>Trusted by the people who <em>run things.</em></>} />
      <div className="wrap grid grid-cols-1 lg:grid-cols-[1.4fr_1fr] gap-4">
        {QUOTES.map((q, i) => (
          <figure key={q.name} className="m-card" style={{ margin: 0, background: i === 0 ? "var(--m-ink)" : "var(--m-bg)", color: i === 0 ? "#F4F1EA" : undefined, display: "flex", flexDirection: "column", gap: 24, gridRow: i === 0 ? "span 2" : undefined, padding: i === 0 ? "clamp(28px, 4vw, 48px)" : 28 }}>
            <span className="m-display" aria-hidden="true" style={{ fontSize: 72, lineHeight: 0.6, color: "var(--m-accent)" }}>&ldquo;</span>
            <blockquote className="m-display" style={{ margin: 0, fontSize: i === 0 ? "clamp(28px, 3.4vw, 46px)" : 22, lineHeight: 1.18, letterSpacing: "-0.015em", color: i === 0 ? "#F4F1EA" : undefined }}>
              {q.q}
            </blockquote>
            <figcaption style={{ marginTop: "auto", display: "flex", alignItems: "center", gap: 12 }}>
              <span aria-hidden="true" style={{ width: 44, height: 44, borderRadius: 999, background: i === 0 ? "var(--m-accent)" : "var(--m-ink)", color: "#fff", display: "grid", placeItems: "center", fontSize: 14, fontWeight: 600 }}>{initials(q.name)}</span>
              <span>
                <span style={{ display: "block", fontSize: 16, fontWeight: 600 }}>{q.name}</span>
                <span className="muted-line" style={{ color: i === 0 ? "#CFCABC" : undefined }}>{q.role}</span>
              </span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
