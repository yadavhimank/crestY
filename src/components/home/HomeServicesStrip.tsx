import Link from "next/link";
import { Icon } from "@/components/icons";
import { SectionHead } from "@/components/site/SectionHead";
import { TiltCard } from "@/components/site/TiltCard";
import { ServiceArtCard } from "@/components/site/ServiceArt";

/* Each tile carries a small interactive 3D scene for what the discipline produces. */

const SERVICES = [
  { art: <ServiceArtCard kind="map" />, t: "System design and setup", d: "We map how work really moves, then draw a cleaner route.", tags: "Workflow audit" },
  { art: <ServiceArtCard kind="tool" />, t: "Custom software and tools", d: "Internal tools shaped to how your team already works.", tags: "CRM, dashboards" },
  { art: <ServiceArtCard kind="agent" />, t: "Automation and AI", d: "Repetitive work and customer replies handled for you.", tags: "Agents, pipelines" },
];

export function HomeServicesStrip() {
  return (
    <section className="sec sec--raised">
      <SectionHead
        title={<>One operating <em>method.</em></>}
        lead="Three disciplines. Hire one alone, or all three working as one."
        action={<Link href="/services" className="link-arrow">All services <Icon name="arrowRight" size={14} /></Link>}
      />
      <div className="wrap grid grid-cols-1 gap-4 lg:grid-cols-3">
        {SERVICES.map((s) => (
          <TiltCard key={s.t} rest="perspective(900px)" style={{ height: "100%" }}>
            <Link href="/services" className="m-card" data-hover style={{ display: "flex", flexDirection: "column", gap: 16, textDecoration: "none", color: "inherit", background: "var(--m-bg)", height: "100%" }}>
              {s.art}
              <h3 className="h-card">{s.t}</h3>
              <p className="copy" style={{ maxWidth: "34ch" }}>{s.d}</p>
              <p className="muted-line" style={{ marginTop: "auto" }}>{s.tags}</p>
            </Link>
          </TiltCard>
        ))}
      </div>
    </section>
  );
}
