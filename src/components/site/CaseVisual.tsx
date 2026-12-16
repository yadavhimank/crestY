import Image from "next/image";
import { CaseMock } from "@/components/site/CaseMock";
import { EquipmentScene } from "@/components/site/EquipmentScene";

/* Real screenshots of the live sites where we have them; code-built mock screens for the rest. */
const SHOTS: Record<string, { src: string; host: string }> = {
  mycleanone: { src: "/work/mycleanone.png", host: "mycleanone.com" },
  barnshenn: { src: "/work/barnshenn.webp", host: "Barnshenn · live site" },
  mirexa: { src: "/work/mirexa.png", host: "mirexapharmaceuticals.in" },
  "the-medcare": { src: "/work/the-medcare.png", host: "themedcare.ca" },
  bullrock: { src: "/work/bullrock.png", host: "bullrockfx.com" },
  "khelo-vatika-sports": { src: "/work/khelo-vatika-sports.png", host: "khelovatikasports.com" },
};

function Phones() {
  const ph = (src: string, alt: string, extra: React.CSSProperties) => (
    <div style={{ position: "absolute", aspectRatio: "943 / 1895", height: "96%", borderRadius: 22, overflow: "hidden", background: "#0a0c14", border: "4px solid #11131c", boxShadow: "0 18px 34px -14px rgba(10,12,20,.55)", ...extra }}>
      <Image src={src} alt={alt} fill sizes="200px" style={{ objectFit: "cover", objectPosition: "top" }} />
    </div>
  );
  return (
    <div style={{ position: "relative", width: "100%", height: "100%", minHeight: 220 }}>
      {ph("/work/athlo-home.webp", "The Athlo app home screen with player stats and nearby venues", { left: "50%", top: "1%", transform: "translateX(-90%) rotate(-3deg)" })}
      {ph("/work/athlo-book.png", "The Athlo app venue booking screen", { left: "50%", top: "3%", transform: "translateX(-8%) rotate(3deg)" })}
    </div>
  );
}

export function CaseVisual({ slug }: { slug: string }) {
  if (slug === "athlo") return <Phones />;
  if (slug === "fleetip") return <EquipmentScene />;
  const s = SHOTS[slug];
  if (!s) return <CaseMock slug={slug} />;
  return (
    <div style={{ height: "100%", display: "flex", flexDirection: "column", borderRadius: 12, overflow: "hidden", background: "var(--m-paper)", border: "1px solid var(--m-line-2)", boxShadow: "0 18px 40px -22px rgba(17,17,17,.4)" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 6, padding: "8px 12px", borderBottom: "1px solid var(--m-line)", background: "var(--m-bg-raised)" }}>
        {["#E0705A", "#E5B84B", "#6BBF8A"].map((c) => <i key={c} style={{ width: 8, height: 8, borderRadius: 99, background: c }} />)}
        <span style={{ marginLeft: 10, fontSize: 11, color: "var(--m-ink-3)", background: "var(--m-bg)", borderRadius: 99, padding: "2px 12px" }}>{s.host}</span>
      </div>
      <div style={{ position: "relative", flex: 1, minHeight: 0 }}>
        <Image src={s.src} alt={`The ${s.host} website`} fill sizes="(min-width:1024px) 40vw, 90vw" style={{ objectFit: "cover", objectPosition: "top left" }} />
      </div>
    </div>
  );
}
