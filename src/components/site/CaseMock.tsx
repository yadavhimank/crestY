import type { CSSProperties, ReactNode } from "react";

/* Product-style mock screens for case cards. Sample UI only: labels show what the screen does, not client data. */

const win: CSSProperties = { background: "var(--m-paper)", border: "1px solid var(--m-line)", borderRadius: 12, boxShadow: "0 14px 30px -18px rgba(17,17,17,.35)", overflow: "hidden", fontSize: 11, color: "var(--m-ink-2)" };

function Chip({ children, tone = "n" }: { children: ReactNode; tone?: "n" | "ok" | "hot" | "warn" }) {
  const t = { n: ["var(--m-bg-sunken)", "var(--m-ink-3)"], ok: ["#DCEFE4", "#256B47"], hot: ["var(--m-accent-soft)", "var(--m-accent-deep)"], warn: ["#F4E7C8", "#7A5612"] }[tone];
  return <span style={{ background: t[0], color: t[1], borderRadius: 999, padding: "2px 8px", fontSize: 10.5, fontWeight: 600, whiteSpace: "nowrap" }}>{children}</span>;
}
function Bar({ children, right }: { children: ReactNode; right?: ReactNode }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 6, padding: "8px 10px", borderBottom: "1px solid var(--m-line)" }}>
      <i style={{ width: 7, height: 7, borderRadius: 9, background: "#E5604A" }} /><i style={{ width: 7, height: 7, borderRadius: 9, background: "#E8B44A" }} /><i style={{ width: 7, height: 7, borderRadius: 9, background: "#59B77C" }} />
      <b style={{ marginLeft: 8, color: "var(--m-ink)", fontSize: 11 }}>{children}</b><span style={{ marginLeft: "auto" }}>{right}</span>
    </div>
  );
}
const row: CSSProperties = { display: "flex", alignItems: "center", gap: 8, padding: "7px 10px", borderBottom: "1px solid var(--m-line)" };
const dot = (c: string): CSSProperties => ({ width: 8, height: 8, borderRadius: 9, background: c, flex: "none" });

function Frame({ children }: { children: ReactNode }) {
  return <div style={{ position: "absolute", inset: 0, display: "grid", placeItems: "center", padding: "22px 22px 56px" }}><div style={{ width: "100%", maxWidth: 340 }}>{children}</div></div>;
}

function Pipeline() {
  const cols: [string, [string, string?][]][] = [
    ["Quoted", [["Solar, 2 sites"], ["Wind PPA"]]],
    ["Negotiating", [["Rooftop array", "hot"], ["Battery lease"]]],
    ["Signed", [["Farm contract"]]],
  ];
  return (
    <Frame><div style={win}><Bar right={<Chip tone="ok">Live</Chip>}>Renewals</Bar>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 8, padding: 10, background: "var(--m-bg-raised)" }}>
        {cols.map(([h, cards]) => (
          <div key={h}><div style={{ fontWeight: 600, color: "var(--m-ink-3)", marginBottom: 6 }}>{h}</div>
            {cards.map(([c, hot]) => <div key={c} style={{ background: "var(--m-paper)", border: "1px solid var(--m-line)", borderRadius: 8, padding: 8, marginBottom: 6, color: "var(--m-ink)" }}>{c}<div style={{ marginTop: 6 }}>{hot ? <Chip tone="hot">Needs owner</Chip> : <Chip>On track</Chip>}</div></div>)}
          </div>))}
      </div></div></Frame>
  );
}
function Orders() {
  const rows: [string, string, "ok" | "n" | "hot"][] = [["#2041", "Auto-routed", "ok"], ["#2042", "Auto-routed", "ok"], ["#2043", "Needs review", "hot"], ["#2044", "Dispatched", "n"]];
  return (
    <Frame><div style={win}><Bar right={<Chip>Today</Chip>}>Dispatch</Bar>
      {rows.map(([id, s, t]) => <div key={id} style={row}><span style={dot(t === "hot" ? "var(--m-accent)" : "#59B77C")} /><b style={{ color: "var(--m-ink)" }}>{id}</b><span style={{ marginLeft: "auto" }}><Chip tone={t}>{s}</Chip></span></div>)}
      <div style={{ padding: 10, display: "flex", justifyContent: "space-between" }}><span>Exceptions only</span><b style={{ color: "var(--m-ink)" }}>1 of 4</b></div></div></Frame>
  );
}
function Call() {
  return (
    <Frame><div style={win}><Bar right={<Chip tone="ok">Resolved</Chip>}>Voice agent</Bar>
      <div style={{ padding: 10, display: "grid", gap: 6, background: "var(--m-bg-raised)" }}>
        <div style={{ background: "var(--m-bg-sunken)", borderRadius: 10, padding: "6px 9px", width: "82%" }}>Can I move my refill to Tuesday?</div>
        <div style={{ background: "var(--m-accent)", color: "#fff", borderRadius: 10, padding: "6px 9px", width: "78%", justifySelf: "end" }}>Done. Confirmation sent by SMS.</div>
        <svg viewBox="0 0 200 24" style={{ width: "100%", height: 24 }}>{Array.from({ length: 40 }, (_, i) => <rect key={i} x={i * 5} y={12 - (3 + ((i * 7) % 9))} width="2.6" height={(3 + ((i * 7) % 9)) * 2} rx="1.3" fill={i < 26 ? "var(--m-accent)" : "var(--m-ink-5)"} />)}</svg>
      </div></div></Frame>
  );
}
function Phone() {
  return (
    <Frame><div style={{ display: "flex", gap: 12, justifyContent: "center", alignItems: "flex-end" }}>
      <div style={{ ...win, width: 118, borderRadius: 18, borderWidth: 4, borderColor: "var(--m-ink)" }}>
        <div style={{ padding: "8px 8px 4px", color: "var(--m-ink)", fontWeight: 700 }}>Book a court</div>
        {["6:00", "7:00", "8:00", "9:00"].map((t, i) => <div key={t} style={{ ...row, padding: "5px 8px" }}><span>{t} pm</span><span style={{ marginLeft: "auto" }}>{i === 1 ? <Chip tone="hot">Yours</Chip> : i === 2 ? <Chip>Full</Chip> : <Chip tone="ok">Open</Chip>}</span></div>)}
        <div style={{ margin: 8, background: "var(--m-ink)", color: "var(--m-bg)", borderRadius: 999, textAlign: "center", padding: 5, fontWeight: 600 }}>Confirm</div>
      </div>
      <div style={{ ...win, width: 150 }}><Bar>Academy</Bar>
        {[["Juniors", "18"], ["Seniors", "12"], ["Beginners", "24"]].map(([b, n]) => <div key={b} style={row}><span>{b}</span><b style={{ marginLeft: "auto", color: "var(--m-ink)" }}>{n}</b></div>)}
        <div style={{ padding: "6px 10px" }}><Chip tone="ok">Batches</Chip></div></div>
    </div></Frame>
  );
}
function Store() {
  const items: [string, string][] = [["Racquet", "var(--m-accent-soft)"], ["Shoes", "#DCEFE4"], ["Bag", "#E4E1D6"], ["Shuttles", "#F4E7C8"]];
  return (
    <Frame><div style={win}><Bar right={<Chip tone="hot">Cart 2</Chip>}>Shop</Bar>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, padding: 10, background: "var(--m-bg-raised)" }}>
        {items.map(([n, c]) => <div key={n} style={{ background: "var(--m-paper)", border: "1px solid var(--m-line)", borderRadius: 8, overflow: "hidden" }}>
          <div style={{ height: 46, background: c, display: "grid", placeItems: "center" }}><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="var(--m-ink)" strokeWidth="1.5"><circle cx="12" cy="12" r="8" /><path d="M4 12h16M12 4c3 3 3 13 0 16M12 4c-3 3-3 13 0 16" /></svg></div>
          <div style={{ padding: "6px 8px", display: "flex", justifyContent: "space-between", color: "var(--m-ink)" }}><b>{n}</b><span>Add</span></div></div>)}
      </div></div></Frame>
  );
}
function Fleet() {
  const steps = ["Quote", "Reserve", "On rent", "Billing"];
  return (
    <Frame><div style={win}><Bar right={<Chip tone="ok">3 on rent</Chip>}>Equipment</Bar>
      {[["Crawler crane", "On rent", "ok"], ["Boom pump", "Reserved", "warn"], ["Generator", "Available", "n"]].map(([m, s, t]) => <div key={m} style={row}><b style={{ color: "var(--m-ink)" }}>{m}</b><span style={{ marginLeft: "auto" }}><Chip tone={t as "ok" | "warn" | "n"}>{s}</Chip></span></div>)}
      <div style={{ display: "flex", padding: 10, gap: 4, alignItems: "center" }}>{steps.map((s, i) => <span key={s} style={{ display: "flex", alignItems: "center", gap: 4 }}><i style={{ ...dot(i < 3 ? "var(--m-accent)" : "var(--m-ink-5)") }} />{s}{i < 3 && <span style={{ width: 10, height: 1, background: "var(--m-line-2)" }} />}</span>)}</div></div></Frame>
  );
}
function Tracker() {
  return (
    <Frame><div style={win}><Bar>Submissions</Bar>
      {[["Market A", "Due in 12 days", "ok"], ["Market B", "Due in 3 days", "hot"], ["Market C", "Filed", "n"]].map(([m, s, t]) => <div key={m} style={row}><b style={{ color: "var(--m-ink)" }}>{m}</b><span style={{ marginLeft: "auto" }}><Chip tone={t as "ok" | "hot" | "n"}>{s}</Chip></span></div>)}
      <div style={{ padding: 10 }}>Every status change is logged.</div></div></Frame>
  );
}
function Tickets() {
  return (
    <Frame><div style={win}><Bar>Tickets</Bar>
      {[["Password reset", "Routed to Support"], ["Server alert", "Routed to Ops"], ["New laptop", "Routed to Admin"]].map(([a, b]) => <div key={a} style={row}><span style={dot("var(--m-accent)")} /><b style={{ color: "var(--m-ink)" }}>{a}</b><span style={{ marginLeft: "auto", color: "var(--m-ink-3)" }}>{b}</span></div>)}</div></Frame>
  );
}
function Vendors() {
  const s = ["Apply", "Verify", "Live"];
  return (
    <Frame><div style={win}><Bar>Vendor onboarding</Bar>
      <div style={{ padding: 12, display: "grid", gap: 10 }}>
        {["Studio One", "Fix and Co"].map((v, i) => <div key={v}><div style={{ display: "flex", justifyContent: "space-between", color: "var(--m-ink)", marginBottom: 6 }}><b>{v}</b><Chip tone={i ? "n" : "ok"}>{i ? "Verifying" : "Live"}</Chip></div>
          <div style={{ display: "flex", gap: 3 }}>{s.map((x, j) => <i key={x} style={{ flex: 1, height: 5, borderRadius: 4, background: j <= (i ? 1 : 2) ? "var(--m-accent)" : "var(--m-line-2)" }} />)}</div></div>)}
      </div></div></Frame>
  );
}

const MOCKS: Record<string, () => ReactNode> = {
  "k2-crm": Pipeline, barnshenn: Orders, "the-medcare": Call, athlo: Phone, "khelo-vatika-sports": Store, fleetip: Fleet, mirexa: Tracker, mycleanone: Tickets, bichance: Vendors,
};

export function CaseMock({ slug }: { slug: string }) {
  const M = MOCKS[slug] ?? Pipeline;
  return <>{M()}</>;
}
