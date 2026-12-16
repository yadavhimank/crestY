import type { Metadata } from "next";
import { SiteFrame } from "@/components/site/SiteFrame";
import { CTAStrip } from "@/components/site/CTAStrip";
import { HeroBackdrop } from "@/components/site/HeroBackdrop";
import { SectionHead } from "@/components/site/SectionHead";
import { Icon3D } from "@/components/site/Icon3D";
import { PhaseScene } from "@/components/site/PhaseScene";
import type { IconName } from "@/components/icons";
import type React from "react";

export const metadata: Metadata = {
  title: "How We Work",
  description:
    "Four phases, one loop: Observe, Simplify, Build, Deploy. Every engagement ends with operators who own the outcome — and artefacts any non-engineer can read.",
  openGraph: {
    title: "How We Work · Mettle",
    description: "Diagnose before you build. Build like the system has to last. Four phases, defined outputs.",
    url: "https://mettle.co/how-we-work",
  },
  twitter: { title: "How We Work · Mettle" },
  alternates: { canonical: "https://mettle.co/how-we-work" },
};

const PHASES: { n: string; icon: IconName; t: string; d: string; out: string; duration: string; artefacts: string[]; body: string }[] = [
  {
    n: "01", icon: "observe", t: "Observe",
    d: "Interview teams. Inspect tools. Map how work actually moves through your business today.",
    out: "A truthful operating map", duration: "1–2 weeks",
    artefacts: ["Stakeholder interviews", "Current-state map", "Friction inventory"],
    body: "We start with people, not software. Every operator gets an hour. Every tool gets opened. We come back with a map that the team recognises — usually one that surfaces the friction nobody had named.",
  },
  {
    n: "02", icon: "simplify", t: "Simplify",
    d: "Remove redundant handoffs. Define cleaner business rules. Strip the workflow to its load-bearing parts.",
    out: "A blueprint your team agrees with", duration: "1 week",
    artefacts: ["Future-state blueprint", "Business rule register", "Workshop · stakeholders"],
    body: "Most operating problems vanish once you remove the steps that don't have to be there. We propose the simplest workflow that does the work, then refine it in a single workshop with the team.",
  },
  {
    n: "03", icon: "build", t: "Build",
    d: "Ship the system in focused modules. Each one is testable, deployable, and reversible.",
    out: "Software that matches the business", duration: "8–12 weeks",
    artefacts: ["Production software", "Operator UI", "Schema + audit log"],
    body: "Modules ship weekly. Operators see the system come together. No big bang launch — by the time the system is finished, half the team is already using parts of it.",
  },
  {
    n: "04", icon: "deploy", t: "Deploy",
    d: "Launch with the team in the room. Refine based on real operational feedback, not assumptions.",
    out: "Operators who own the outcome", duration: "2 weeks · then ongoing",
    artefacts: ["Runbooks", "Training session", "First-month support"],
    body: "We sit with the team for the first two weeks. Then we hand the keys over. Software ages well when the people who use it shape it from the start.",
  },
];

const PHASE_META: Record<string, [string, string]> = {
  "01": ["OBSERVE · STAKEHOLDER MAP", "12 interviews"],
  "02": ["SIMPLIFY · LOAD-BEARING ONLY", "17 steps to 6"],
  "03": ["BUILD · MODULE TIMELINE", "week 8 / 11"],
  "04": ["DEPLOY · HANDOVER", "day 0 · live"],
};
function PhaseDiagram({ phase }: { phase: string }) {
  return <PhaseScene phase={phase} title={PHASE_META[phase][0]} note={PHASE_META[phase][1]} />;
}

function EthosColumn({ label, rows, positive }: { label: string; rows: [IconName, string][]; positive?: boolean }) {
  return (
    <div style={{ border: "1px solid rgba(255,255,255,0.18)", padding: 32 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", paddingBottom: 18, borderBottom: "1px solid rgba(255,255,255,0.18)" }}>
        <span className="m-mono" style={{ fontSize: 12, color: positive ? "var(--m-accent)" : "rgba(255,255,255,0.55)", letterSpacing: "0.12em" }}>{label.toUpperCase()}</span>
        <span className="m-mono" style={{ fontSize: 11, color: "rgba(255,255,255,0.4)" }}>{rows.length} commitments</span>
      </div>
      <ul style={{ listStyle: "none", padding: 0, margin: 0, marginTop: 24, display: "flex", flexDirection: "column", gap: 16 }}>
        {rows.map(([ic, t], i) => (
          <li key={t} style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 18, letterSpacing: "-0.01em", paddingBottom: 14, borderBottom: i < rows.length - 1 ? "1px solid rgba(255,255,255,0.06)" : "none" }}>
            <Icon3D name={ic} size={13} dark={positive} />
            <span className="m-display" style={{ fontSize: 22 }}>{t}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function HowWeWorkPage() {
  const ARTEFACTS: [IconName, string, string][] = [
    ["document", "Operating map",  "A truthful current-state diagram of how work moves through the business."],
    ["dashboard","Blueprint",      "The simpler future-state workflow, business rules, and decision points."],
    ["database", "Schema + rules", "The data model and the business logic that operates on it."],
    ["grid",     "Operator UI",    "The actual screens your team uses every day, designed module by module."],
    ["shield",   "Audit log",      "Roles, permissions, and a chronological record of every system action."],
    ["speak",    "Readouts",       "30-minute stakeholder sessions, recorded and written up — no jargon."],
  ];

  const TOOLKIT = [
    { cat: "Map",      items: ["Miro · interviews", "FigJam · whiteboards", "Linear · scope"] },
    { cat: "Build",    items: ["TypeScript · most stacks", "Postgres · data of record", "Next.js · operator UIs"] },
    { cat: "Automate", items: ["Inngest · pipelines", "Anthropic + OpenAI", "ElevenLabs · voice"] },
    { cat: "Operate",  items: ["Sentry · errors", "Datadog · ops", "Linear · roadmap"] },
  ];

  const YES: [IconName, string][] = [
    ["check", "Fixed-fee diagnostics"],
    ["check", "Code your team owns"],
    ["check", "Reversible decisions"],
    ["check", "Operators in the room"],
    ["check", "Written artefacts"],
    ["check", "On-call after launch"],
  ];

  const NO: [IconName, string][] = [
    ["cross", "Open-ended retainers"],
    ["cross", "Vendor lock-in"],
    ["cross", "Big-bang launches"],
    ["cross", "Strategy decks without code"],
    ["cross", "Whitepapers"],
    ["cross", "Buzzword automation"],
  ];

  return (
    <SiteFrame>
      {/* Header */}
      <section className="px-5 py-12 md:px-8 md:py-16 lg:px-14 lg:pt-21 lg:pb-8" style={{ position: "relative" }}>
        <HeroBackdrop />
        <div style={{ position: "relative" }}>
          <span className="m-eyebrow">How we work · Four phases · One method</span>
          <h1 className="m-display text-[40px] sm:text-[56px] md:text-[72px] lg:text-[96px]" style={{ letterSpacing: "-0.04em", lineHeight: 0.92, maxWidth: 1100, marginTop: 22 }}>
            Diagnose before you build.<br />
            <em style={{ fontStyle: "italic", color: "var(--m-accent)" }}>Build</em> like the system <em style={{ fontStyle: "italic" }}>has to last.</em>
          </h1>
          <p className="text-[15px] lg:text-[18px]" style={{ marginTop: 24, color: "var(--m-ink-2)", lineHeight: 1.6, maxWidth: 640 }}>
            The Mettle method is four phases run as a loop. Each phase has a defined output that
            the team that owns the business — not just the team that builds the system — can read and approve.
          </p>
        </div>
      </section>

      {/* Rail */}
      <section className="px-5 pb-8 md:px-8 lg:px-14" style={{ position: "relative" }}>
        <div style={{ position: "relative", borderTop: "1px solid var(--m-line-strong)", paddingTop: 32 }}>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {PHASES.map((p, i) => (
              <a key={p.n}
                href={`#phase-${p.n}`}
                style={{ position: "relative", display: "block", textDecoration: "none", color: "inherit", paddingTop: 16 }}
              >
                <span className="hidden lg:block" style={{ position: "absolute", top: -36, left: 0, width: 10, height: 10, borderRadius: 999, background: "var(--m-ink)" }} />
                {i === 1 && (
                  <span className="m-flow-pulse hidden lg:block" style={{ position: "absolute", top: -42, left: -6, width: 22, height: 22, borderRadius: 999, border: "1px solid var(--m-accent)" }} />
                )}
                <div className="m-mono" style={{ fontSize: 11, color: "var(--m-ink-4)", letterSpacing: "0.1em" }}>PHASE {p.n}</div>
                <div style={{ display: "flex", alignItems: "center", gap: 12, marginTop: 8 }}>
                  <Icon3D name={p.icon} size={16} accent />
                  <h3 className="m-display text-xl md:text-2xl lg:text-3xl" style={{ letterSpacing: "-0.02em" }}>{p.t}</h3>
                </div>
                <p style={{ marginTop: 12, fontSize: 14, color: "var(--m-ink-2)", lineHeight: 1.55 }}>{p.d}</p>
                <div style={{ marginTop: 18, paddingTop: 14, borderTop: "1px solid var(--m-line)" }}>
                  <div className="m-mono" style={{ fontSize: 10, color: "var(--m-ink-4)", letterSpacing: "0.08em" }}>OUTPUT</div>
                  <div style={{ marginTop: 4, fontSize: 13, fontWeight: 500 }}>{p.out}</div>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Phase details */}
      <section style={{ borderTop: "1px solid var(--m-line)" }}>
        {PHASES.map((p, i) => (
          <article key={p.n} id={`phase-${p.n}`} className="px-5 py-12 md:px-8 md:py-16 lg:px-14 lg:py-20 grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-8 lg:gap-16 items-center" style={{
            borderBottom: "1px solid var(--m-line)",
            background: i % 2 === 0 ? "var(--m-bg)" : "var(--m-bg-raised)",
          }}>
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 24 }}>
                <span className="m-mono" style={{ fontSize: 12, color: "var(--m-ink-4)", letterSpacing: "0.12em" }}>PHASE {p.n}</span>
                <span style={{ width: 24, height: 1, background: "var(--m-line-2)" }} />
                <span className="m-mono" style={{ fontSize: 12, color: "var(--m-ink-3)" }}>{p.duration}</span>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 18, marginBottom: 22 }}>
                <Icon3D name={p.icon} size={26} accent />
                <h2 className="m-display text-[36px] sm:text-[52px] md:text-[64px] lg:text-[80px]" style={{ letterSpacing: "-0.04em", lineHeight: 0.9 }}>{p.t}</h2>
              </div>
              <p className="text-[15px] lg:text-[18px]" style={{ color: "var(--m-ink-2)", lineHeight: 1.6, maxWidth: 480, marginBottom: 28 }}>{p.body}</p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <span className="m-eyebrow">Output</span>
                  <div className="m-display" style={{ fontSize: 22, marginTop: 8, letterSpacing: "-0.015em", lineHeight: 1.2 }}>{p.out}</div>
                </div>
                <div>
                  <span className="m-eyebrow">Artefacts</span>
                  <ul style={{ listStyle: "none", padding: 0, margin: 0, marginTop: 8, display: "flex", flexDirection: "column", gap: 6 }}>
                    {p.artefacts.map((a) => (
                      <li key={a} style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 13, color: "var(--m-ink-2)" }}>
                        <span style={{ width: 4, height: 4, background: "var(--m-ink-3)", borderRadius: 999 }} />
                        {a}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
            <PhaseDiagram phase={p.n} />
          </article>
        ))}
      </section>

      {/* Artefacts */}
      <section className="py-16 md:py-20 lg:py-24" style={{ background: "var(--m-bg-sunken)", borderTop: "1px solid var(--m-line)" }}>
        <SectionHead
          kicker="Artefacts · What every engagement produces"
          title={<>Things a non-engineer can <em style={{ fontStyle: "italic" }}>read.</em></>}
          lead="We don't hide work behind jargon. Every artefact is written for the team that runs the business — not just the team that built it."
        />
        <div className="mx-5 md:mx-8 lg:mx-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {ARTEFACTS.map(([ic, t, d]) => (
            <article key={t} style={{ background: "var(--m-bg-raised)", border: "1px solid var(--m-line)", padding: 28, display: "flex", flexDirection: "column", gap: 14, minHeight: 200 }}>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <Icon3D name={ic} size={18} />
                <span className="m-mono" style={{ fontSize: 10, color: "var(--m-ink-4)" }}>ARTEFACT</span>
              </div>
              <h4 className="m-display" style={{ fontSize: 26, letterSpacing: "-0.02em" }}>{t}</h4>
              <p style={{ fontSize: 14, color: "var(--m-ink-2)", lineHeight: 1.55 }}>{d}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Toolkit */}
      <section className="py-16 md:py-20 lg:py-24" style={{ borderTop: "1px solid var(--m-line)" }}>
        <SectionHead
          kicker="Toolkit · Pragmatic, not religious"
          title={<>We pick tools that <em style={{ fontStyle: "italic" }}>your team</em> can keep using.</>}
          lead="No bespoke stacks for the sake of it. We use boring technology where boring is right."
        />
        <div className="mx-5 md:mx-8 lg:mx-14 grid grid-cols-2 lg:grid-cols-4" style={{ borderTop: "1px solid var(--m-line)", borderLeft: "1px solid var(--m-line)" }}>
          {TOOLKIT.map((t, i) => (
            <div key={t.cat} style={{ padding: "32px 24px", borderRight: "1px solid var(--m-line)", borderBottom: "1px solid var(--m-line)" }}>
              <span className="m-eyebrow">{t.cat}</span>
              <ul style={{ listStyle: "none", padding: 0, margin: 0, marginTop: 14, display: "flex", flexDirection: "column", gap: 10 }}>
                {t.items.map((it) => (
                  <li key={it} style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 14, color: "var(--m-ink-2)" }}>
                    <span style={{ width: 4, height: 4, background: "var(--m-ink-4)", borderRadius: 999 }} />
                    {it}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Ethos */}
      <section className="py-16 md:py-20 lg:py-24" style={{ "--m-ink": "#111111", "--m-bg": "#F4F1EA", background: "var(--m-ink)", color: "var(--m-bg)", borderTop: "1px solid var(--m-line-strong)" } as React.CSSProperties}>
        <SectionHead
          dark
          kicker="Ethos · Two columns"
          title={<>What we <em style={{ fontStyle: "italic", color: "var(--m-accent)" }}>do</em>. What we <em style={{ fontStyle: "italic" }}>won&rsquo;t.</em></>}
          lead="Written down so we hold ourselves to it — and so you can decide quickly whether we're your kind of studio."
        />
        <div className="mx-5 md:mx-8 lg:mx-14 grid grid-cols-1 md:grid-cols-2 gap-8">
          <EthosColumn label="We do" rows={YES} positive />
          <EthosColumn label="We won't" rows={NO} />
        </div>
      </section>

      <CTAStrip
        eyebrow="Engage"
        heading={<>Send us the messy version. We&rsquo;ll send you the <em style={{ fontStyle: "italic", color: "var(--m-accent)" }}>map.</em></>}
        body="Most engagements start with the diagnostic. Two weeks, fixed-fee, no commitment beyond."
      />
    </SiteFrame>
  );
}
