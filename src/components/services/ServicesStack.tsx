import { Icon3D } from "@/components/site/Icon3D";
import type { IconName } from "@/components/icons";
import { SectionHead } from "@/components/site/SectionHead";

function StackLayer({ ic, label, sub, active, depth }: { ic: IconName; label: string; sub: string; active?: boolean; depth: number }) {
  return (
    <div className={active ? "glass" : ""} style={{
      padding: "18px 20px", borderRadius: 14,
      border: active ? undefined : "1px solid var(--m-line-2)",
      background: active ? undefined : "var(--m-bg)",
      display: "flex", alignItems: "center", gap: 16,
      marginLeft: depth * 20, marginRight: (2 - depth) * 20,
    }}>
      <Icon3D name={ic} size={16} accent={active} />
      <div style={{ flex: 1 }}>
        <div style={{ fontSize: 16, fontWeight: 600 }}>{label}</div>
        <div style={{ fontSize: 15, marginTop: 2, color: "var(--m-ink-2)" }}>{sub}</div>
      </div>
    </div>
  );
}

function ComboRow({ ic, label, desc }: { ic: IconName; label: string; desc: string }) {
  return (
    <div style={{ display: "flex", gap: 16 }}>
      <Icon3D name={ic} size={16} />
      <div>
        <div style={{ fontSize: 18, fontWeight: 600 }}>{label}</div>
        <p className="copy" style={{ marginTop: 6 }}>{desc}</p>
      </div>
    </div>
  );
}

export function ServicesStack() {
  return (
    <section className="sec sec--raised">
      <SectionHead
        title={<>Each can be hired alone. <em>Together</em> they compound.</>}
        lead="Most engagements run system design, then software, then automation, in sequence. We don't stack them by default. We stack them when the business case is there."
      />
      <div className="wrap grid grid-cols-1 lg:grid-cols-[1.3fr_1fr] gap-12 lg:gap-20 items-center">
        <div className="m-card" style={{ background: "var(--m-bg-sunken)", padding: 32, display: "flex", flexDirection: "column", gap: 14 }}>
          <StackLayer depth={2} ic="orbit"    label="Automation & AI"  sub="Agents, pipelines, voice — wired into the system below." active />
          <StackLayer depth={1} ic="brackets" label="Custom Software"  sub="Operator UI, schema, audit log — the system that runs the business." />
          <StackLayer depth={0} ic="compass"  label="System Design"    sub="The map, blueprint and rules — what the software is for." />
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 28 }}>
          <ComboRow ic="compass"  label="System Design alone" desc="A diagnostic, a map, a written plan. Take it to any team that can build." />
          <ComboRow ic="brackets" label="System + Software"   desc="The most common engagement. The plan and the production system that runs it." />
          <ComboRow ic="orbit"    label="The full stack"      desc="Add intelligent automation on top — usually 6–12 months after the system is live." />
        </div>
      </div>
    </section>
  );
}
