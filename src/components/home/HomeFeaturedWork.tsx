import Link from "next/link";
import { Icon } from "@/components/icons";
import { CaseVisual } from "@/components/site/CaseVisual";
import { SectionHead } from "@/components/site/SectionHead";

type CaseKind = "compass" | "grid" | "orbit";

interface CaseData {
  n: string;
  slug: string;
  icon: CaseKind;
  tag: string;
  title: string;
  metric: [string, string];
  body: string;
}

const CASES: CaseData[] = [
  {
    n: "01",
    slug: "k2-crm",
    icon: "compass",
    tag: "Renewable energy · CRM",
    title: "K2 Renewals",
    metric: ["+70hrs", "saved per week"],
    body: "Replaced a 5-tool sales stack with a single operating system, tuned to how the team actually closes.",
  },
  {
    n: "02",
    slug: "barnshenn",
    icon: "grid",
    tag: "E-commerce · UK",
    title: "Barnshenn",
    metric: ["3.2×", "throughput"],
    body: "Unified ops platform rebuilt around the team's real sales-to-fulfilment sequence.",
  },
  {
    n: "03",
    slug: "the-medcare",
    icon: "orbit",
    tag: "Pharma · Voice agent",
    title: "Medcare Pharma",
    metric: ["94%", "auto-resolved"],
    body: "An always-on voice agent that handles refill coordination across 1,200 patients without escalation.",
  },
  {
    n: "04",
    slug: "athlo",
    icon: "orbit",
    tag: "Sports academies · Apps and web",
    title: "Athlo",
    metric: ["3", "surfaces, one backend"],
    body: "Native Android and iOS apps and a web platform for academies, generated from a single API spec.",
  },
  {
    n: "05",
    slug: "khelo-vatika-sports",
    icon: "grid",
    tag: "Sports e-commerce · Web",
    title: "Khelo Vatika Sports",
    metric: ["1", "storefront, brand-owned"],
    body: "A mobile-first e-commerce website with its own catalogue and checkout.",
  },
  {
    n: "06",
    slug: "fleetip",
    icon: "compass",
    tag: "Equipment rental · Platform",
    title: "FleetIP",
    metric: ["14", "lifecycle stages"],
    body: "A legacy rental system redesigned and shipped phase by phase, from identity and catalogue to billing.",
  },
];

export function HomeFeaturedWork() {
  return (
    <section className="sec">
      <SectionHead
        title={<>Shipped systems, <em>not</em> decks.</>}
        lead="Each engagement ends with software a team owns. Six of our ten live systems give the flavour."
        action={<Link href="/work" className="link-arrow">See all work <Icon name="arrowRight" size={14} /></Link>}
      />
      <div className="wrap grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {CASES.map((c) => <FeaturedCaseCard key={c.n} {...c} />)}
      </div>
    </section>
  );
}

function FeaturedCaseCard({ slug, tag, title, metric, body }: CaseData) {
  return (
    <Link href={`/work/${slug}`} className="m-card" data-hover style={{ padding: 0, overflow: "hidden", display: "flex", flexDirection: "column", textDecoration: "none", color: "inherit" }}>
      <div style={{ height: 280, position: "relative", background: "var(--m-bg-sunken)", borderBottom: "1px solid var(--m-line)", overflow: "hidden" }}>
        <div className="m-grid-bg-fine" style={{ position: "absolute", inset: 0 }} />
        <CaseVisual slug={slug} />
        <div className="glass" style={{ position: "absolute", left: 16, bottom: 16, padding: "10px 14px", borderRadius: 12 }}>
          <div className="m-mono" style={{ fontSize: 24, lineHeight: 1.1, color: "var(--m-ink)" }}>{metric[0]}</div>
          <div style={{ fontSize: 13, color: "var(--m-ink-2)" }}>{metric[1]}</div>
        </div>
      </div>
      <div style={{ padding: 24, display: "flex", flexDirection: "column", gap: 12, flex: 1 }}>
        <span className="muted-line">{tag}</span>
        <h3 className="h-card">{title}</h3>
        <p className="copy">{body}</p>
      </div>
    </Link>
  );
}
