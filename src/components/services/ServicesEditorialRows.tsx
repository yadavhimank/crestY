import { Icon3D } from "@/components/site/Icon3D";
import { ServiceArtCard } from "@/components/site/ServiceArt";
import type { IconName } from "@/components/icons";

type SampleKind = "compass-sample" | "brackets-sample" | "orbit-sample";

interface ServiceData {
  n: string;
  icon: IconName;
  title: string;
  lead: string;
  body: string;
  includes: string[];
  deliverables: [IconName, string][];
  sample: SampleKind;
}

const SERVICES: ServiceData[] = [
  {
    n: "01", icon: "compass",
    title: "System Design & Setup",
    lead: "Map messy operations and design a cleaner way to run.",
    body: "We map how your business actually runs, strip away the friction, and design a repeatable workflow before a single line of code is written. The output is an operating map your team agrees with — and can run.",
    includes: ["Workflow design", "Process mapping", "Business logic", "Operational audits"],
    deliverables: [
      ["document",  "Operating map · v1"],
      ["dashboard", "Workflow blueprint"],
      ["speak",     "Stakeholder readouts"],
    ],
    sample: "compass-sample",
  },
  {
    n: "02", icon: "brackets",
    title: "Custom Software & Tools",
    lead: "Build internal tools that match how your business works.",
    body: "We build CRMs, admin panels, and dashboards tailored to your exact business rules — production-grade, observability built in, and designed to evolve with your team.",
    includes: ["CRMs", "Admin panels", "Dashboards", "Custom tools"],
    deliverables: [
      ["database",  "Schema + data model"],
      ["dashboard", "Operator UI"],
      ["shield",    "Roles & audit log"],
    ],
    sample: "brackets-sample",
  },
  {
    n: "03", icon: "orbit",
    title: "Automation & AI",
    lead: "Automate repetitive work and customer communication.",
    body: "Intelligent agents and rule-based pipelines that handle support, sales coordination, and operations autonomously. Voice, chat, email, internal — wired into the system we already built.",
    includes: ["AI chatbots", "Voice bots", "Follow-ups", "Data pipelines"],
    deliverables: [
      ["cpu",  "Agent + tools"],
      ["beam", "Event pipeline"],
      ["mail", "Customer touchpoints"],
    ],
    sample: "orbit-sample",
  },
];

export function ServicesEditorialRows() {
  return (
    <section className="sec" style={{ paddingTop: 24 }}>
      <div style={{ display: "flex", flexDirection: "column", gap: 96 }}>
        {SERVICES.map((s) => <ServiceRow key={s.n} s={s} />)}
      </div>
    </section>
  );
}

function ServiceRow({ s }: { s: ServiceData }) {
  return (
    <article className="wrap grid grid-cols-1 lg:grid-cols-[1.05fr_0.95fr_300px] gap-8 lg:gap-12" style={{ alignItems: "start" }}>
      <div>
        <Icon3D name={s.icon} size={22} accent />
        <h2 className="m-display h-sec" style={{ marginTop: 16, fontSize: "clamp(30px, 4vw, 48px)" }}>{s.title}</h2>
        <p className="lead" style={{ marginTop: 16, color: "var(--m-ink)" }}>{s.lead}</p>
        <p className="muted-line" style={{ marginTop: 20 }}>Includes {s.includes.join(", ").toLowerCase()}.</p>
      </div>

      <div>
        <p className="copy">{s.body}</p>
        <h3 className="m-eyebrow" style={{ marginTop: 24, fontSize: 14 }}>Typical deliverables</h3>
        <ul style={{ listStyle: "none", padding: 0, margin: "8px 0 0" }}>
          {s.deliverables.map(([ic, t]) => (
            <li key={t} style={{ display: "flex", alignItems: "center", gap: 12, minHeight: 36, fontSize: 15, color: "var(--m-ink-2)" }}>
              <Icon3D name={ic} size={10} />
              {t}
            </li>
          ))}
        </ul>
      </div>

      <ServiceArtCard kind={s.sample === "compass-sample" ? "map" : s.sample === "brackets-sample" ? "tool" : "agent"} />
    </article>
  );
}

