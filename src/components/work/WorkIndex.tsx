import Link from "next/link";
import { Icon } from "@/components/icons";
import { CaseVisual } from "@/components/site/CaseVisual";
import { TiltCard } from "@/components/site/TiltCard";

interface WorkCase {
  id: string;
  title: string;
  sector: string;
  year: string;
  disciplines: string[];
  summary: string;
  metric: [string, string];
}

const WORK_CASES: WorkCase[] = [
  {
    id: "k2-crm",
    title: "K2 CRM",
    sector: "Renewable energy",
    year: "2024",
    disciplines: ["System design", "Custom software"],
    summary:
      "A 5-tool sales stack collapsed into one CRM tuned to how the team actually closes.",
    metric: ["+70hrs", "saved / week"],
  },
  {
    id: "barnshenn",
    title: "Barnshenn",
    sector: "E-commerce",
    year: "2024",
    disciplines: ["Software", "Operations"],
    summary:
      "Unified ops platform rebuilt around the team's real sales-to-fulfilment sequence.",
    metric: ["3.2×", "throughput"],
  },
  {
    id: "mirexa",
    title: "Mirexa",
    sector: "Pharmaceutical",
    year: "2025",
    disciplines: ["Automation", "AI"],
    summary:
      "Regulatory submission tracking rebuilt from a 400-row spreadsheet into a live compliance system.",
    metric: ["0", "missed deadlines"],
  },
  {
    id: "the-medcare",
    title: "The Medcare",
    sector: "Pharmacy",
    year: "2025",
    disciplines: ["System design", "Software"],
    summary:
      "End-to-end pharmacy operations rebuilt around a single workflow engine — prescription to dispatch.",
    metric: ["+38%", "fulfillment speed"],
  },
  {
    id: "mycleanone",
    title: "MyCleanOne",
    sector: "IT services",
    year: "2025",
    disciplines: ["Automation", "Operations"],
    summary:
      "Ticket routing and client communication automated — cutting resolution time and eliminating manual follow-ups.",
    metric: ["-62%", "resolution time"],
  },
  {
    id: "bichance",
    title: "Bichance",
    sector: "Consumer platform",
    year: "2024",
    disciplines: ["System design"],
    summary:
      "Marketplace operating model redesigned from the ground up — streamlining vendor onboarding and order workflows.",
    metric: ["1 system", "3 tools replaced"],
  },
  {
    id: "athlo",
    title: "Athlo",
    sector: "Sports academies",
    year: "2026",
    disciplines: ["Custom software", "System design"],
    summary:
      "Native Android and iOS apps and a web platform for academies, all on one backend and one API spec.",
    metric: ["3", "surfaces, one backend"],
  },
  {
    id: "khelo-vatika-sports",
    title: "Khelo Vatika Sports",
    sector: "Sports e-commerce",
    year: "2026",
    disciplines: ["Custom software"],
    summary:
      "An e-commerce website for a sports brand, built mobile first with its own catalogue and checkout.",
    metric: ["1", "storefront, owned by the brand"],
  },
  {
    id: "fleetip",
    title: "FleetIP",
    sector: "Equipment rental",
    year: "2026",
    disciplines: ["System design", "Custom software"],
    summary:
      "A legacy rental system redesigned and shipped phase by phase, from identity and catalogue to billing.",
    metric: ["14", "lifecycle stages, one system"],
  },
  {
    id: "bullrock",
    title: "Bullrock",
    sector: "Forex trading",
    year: "2026",
    disciplines: ["Custom software"],
    summary:
      "A website that explains a profit-sharing PAMM model, shows recent activity and routes visitors to an account.",
    metric: ["PAMM", "profit-based model"],
  },
];

function CaseCard({ c }: { c: WorkCase }) {
  return (
    <TiltCard rest="perspective(1000px)" style={{ height: "100%" }}>
      <Link href={`/work/${c.id}`} className="m-card" data-hover style={{ display: "flex", flexDirection: "column", gap: 14, textDecoration: "none", color: "inherit", height: "100%", padding: 14, background: "var(--m-bg-raised)" }}>
        <div style={{ background: "var(--m-bg-sunken)", borderRadius: 14, height: 260, overflow: "hidden", position: "relative", padding: 14 }}>
          <CaseVisual slug={c.id} />
        </div>
        <div style={{ padding: "6px 10px 10px", display: "flex", flexDirection: "column", gap: 10, flex: 1 }}>
          <span className="muted-line">{c.sector} · {c.year}</span>
          <h3 className="m-display" style={{ fontSize: 32, lineHeight: 1.05 }}>{c.title}</h3>
          <p className="copy">{c.summary}</p>
          <div style={{ marginTop: "auto", paddingTop: 14, display: "flex", justifyContent: "space-between", alignItems: "baseline", borderTop: "1px solid var(--m-line)" }}>
            <span><b className="m-display" style={{ fontSize: 30 }}>{c.metric[0]}</b> <span className="muted-line">{c.metric[1]}</span></span>
            <Icon name="arrowUpRight" size={16} />
          </div>
        </div>
      </Link>
    </TiltCard>
  );
}

export function WorkIndex() {
  return (
    <section className="sec">
      <h2 className="sr-only">All case studies</h2>
      <div className="wrap grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {WORK_CASES.map((c) => <CaseCard key={c.id} c={c} />)}
      </div>
    </section>
  );
}
