import Link from "next/link";
import { Icon } from "@/components/icons";

const COLS: { label: string; items: [string, string | null][] }[] = [
  { label: "Services", items: [["System Design", "/services"], ["Custom Software", "/services"], ["Automation & AI", "/services"]] },
  { label: "Studio",   items: [["About", "/about"], ["Work", "/work"], ["How we work", "/how-we-work"]] },
  { label: "Connect",  items: [["team@mettle.co", "/contact"], ["+91 78275 98051", "tel:+917827598051"], ["Reply ≤ 1 business day", null], ["Gurugram, India", null]] },
];

export function SiteFooter() {
  return (
    <footer style={{ background: "var(--m-bg-sunken)", borderTop: "1px solid var(--m-line)" }}>
      <div className="wrap" style={{ paddingBlock: "64px 32px" }}>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr] gap-12" style={{ marginBottom: 56 }}>
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 20 }}>
              <Icon name="mark" size={24} />
              <span style={{ fontSize: 18, fontWeight: 650, letterSpacing: "-0.02em" }}>Mettle</span>
            </div>
            <p className="m-display" style={{ fontSize: 28, lineHeight: 1.1, maxWidth: 320 }}>
              We design and automate <em>how</em> your business runs.
            </p>
            <div style={{ marginTop: 28 }}>
              <Link href="/contact" className="m-btn m-btn-primary">Start a conversation <Icon name="arrowUpRight" size={14} /></Link>
            </div>
          </div>
          {COLS.map((c) => (
            <nav key={c.label} aria-label={c.label}>
              <h2 className="m-eyebrow" style={{ marginBottom: 12, fontSize: 14, color: "var(--m-ink-3)" }}>{c.label}</h2>
              <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
                {c.items.map(([txt, href]) => (
                  <li key={txt}>
                    {href ? (
                      <Link href={href} className="nav-link" style={{ padding: 0, color: "var(--m-ink)" }}>{txt}</Link>
                    ) : (
                      <span style={{ display: "inline-flex", minHeight: 44, alignItems: "center", color: "var(--m-ink-3)", fontSize: 15 }}>{txt}</span>
                    )}
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <div style={{ borderTop: "1px solid var(--m-line)", paddingTop: 20, display: "flex", justifyContent: "space-between", gap: 12, flexWrap: "wrap" }}>
          <span className="muted-line">© 2023–2026 Mettle Operating Co · Gurugram</span>
          <span className="muted-line">Built by hand · No template</span>
        </div>
      </div>
    </footer>
  );
}
