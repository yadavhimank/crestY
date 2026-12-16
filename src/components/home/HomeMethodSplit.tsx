import Link from "next/link";
import { Icon } from "@/components/icons";
import { SectionHead } from "@/components/site/SectionHead";
import { MethodStage } from "@/components/home/MethodStage";

const PHASES: [string, string][] = [
  ["Understand", "Audit the broken systems. Map workflows, hidden dependencies and who owns what."],
  ["Redesign", "Draw a clear operating model before any code is written."],
  ["Build", "Ship modular systems, connect your APIs, automate the repeat work."],
  ["Optimize", "Watch it run, tune it, and keep it clear as you grow."],
];

export function HomeMethodSplit() {
  return (
    <section className="sec">
      <SectionHead
        title={<>Diagnose before <em>you build.</em></>}
        lead="Four phases, every engagement. Each ends in something you can read without an engineer."
        action={<Link href="/how-we-work" className="m-btn m-btn-ghost">Full method <Icon name="arrowRight" size={14} /></Link>}
      />
      <div className="wrap">
        <div className="glass" style={{ borderRadius: 24, padding: "clamp(16px, 3vw, 40px)", marginBottom: 40, overflow: "hidden" }}>
          <MethodStage />
        </div>
        <ol className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-8" style={{ listStyle: "none", margin: 0, padding: 0 }}>
          {PHASES.map(([t, d], i) => (
            <li key={t} style={{ borderTop: "2px solid " + (i === 2 ? "var(--m-accent)" : "var(--m-line-2)"), paddingTop: 18 }}>
              <h3 className="h-card">{t}</h3>
              <p className="copy" style={{ marginTop: 10 }}>{d}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
