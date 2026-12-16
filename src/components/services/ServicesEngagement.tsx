import Link from "next/link";
import { Icon } from "@/components/icons";
import { Icon3D } from "@/components/site/Icon3D";
import type { IconName } from "@/components/icons";
import { SectionHead } from "@/components/site/SectionHead";

interface Tier {
  title: string;
  price: string;
  summary: string;
  includes: string[];
  icon: IconName;
  featured?: boolean;
}

const TIERS: Tier[] = [
  { title: "Diagnostic", price: "Fixed fee · 2 weeks", icon: "observe",
    summary: "A written operating diagnostic — the smallest possible engagement. Often a yes-or-no decision for everything that follows.",
    includes: ["Stakeholder interviews", "Current-state map", "Recommendations doc", "30-min readout"] },
  { title: "Design & Build", price: "Retainer · 8–14 weeks", icon: "build", featured: true,
    summary: "The core engagement. System design feeds custom software, shipped in focused, reversible modules.",
    includes: ["Operating map · v1", "System architecture", "Production software", "Embedded operator support"] },
  { title: "Operate & Automate", price: "Quarterly · Ongoing", icon: "deploy",
    summary: "Once the system is live, we layer intelligent automation and stay on as the operating partner.",
    includes: ["Agents & pipelines", "Monthly health review", "Roadmap iteration", "On-call ops"] },
];

function EngagementCard({ t }: { t: Tier }) {
  return (
    <article className="m-card" style={{
      display: "flex", flexDirection: "column", gap: 18,
      background: t.featured ? "var(--m-paper)" : "var(--m-bg-raised)",
      borderColor: t.featured ? "var(--m-line-2)" : "var(--m-line)",
      transform: t.featured ? "translateY(-12px)" : undefined,
    }}>
      <Icon3D name={t.icon} size={16} />
      <h3 className="h-card">{t.title}</h3>
      <p className="m-mono" style={{ fontSize: 14, color: "var(--m-ink-2)" }}>{t.price}</p>
      <p className="copy">{t.summary}</p>
      <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: 8 }}>
        {t.includes.map((item) => (
          <li key={item} style={{ display: "flex", gap: 10, alignItems: "center", fontSize: 15, color: "var(--m-ink-2)" }}>
            <span style={{ color: "var(--m-ink-3)" }}><Icon name="check" size={14} /></span>{item}
          </li>
        ))}
      </ul>
      <div style={{ marginTop: "auto", paddingTop: 12 }}>
        <Link href="/contact" className={t.featured ? "m-btn m-btn-primary" : "m-btn m-btn-ghost"} style={{ width: "100%" }}>
          Brief us on this <Icon name="arrowRight" size={14} />
        </Link>
      </div>
    </article>
  );
}

export function ServicesEngagement() {
  return (
    <section className="sec sec--raised">
      <SectionHead
        title={<>Start small. <em>Earn</em> the next step.</>}
        lead="Three engagement sizes, each priced and scoped before we begin. No open-ended retainers."
      />
      <div className="wrap grid grid-cols-1 md:grid-cols-3 gap-4 items-stretch">
        {TIERS.map((t) => <EngagementCard key={t.title} t={t} />)}
      </div>
    </section>
  );
}
