import Link from "next/link";
import { Icon } from "@/components/icons";
import type { IconName } from "@/components/icons";
import { HeroBackdrop } from "@/components/site/HeroBackdrop";
import { Spatial } from "@/components/site/Spatial";
import { HeroGlobe } from "@/components/site/HeroGlobe";
import { TiltCard } from "@/components/site/TiltCard";

const PARTNERS: [string, IconName][] = [
  ["K2 CRM",      "compass"],
  ["Barnshenn",   "grid"],
  ["Mirexa",      "shield"],
  ["The Medcare", "cpu"],
  ["MyCleanOne",  "team"],
  ["Bichance",    "document"],
];

export function HomeHero() {
  return (
    <Spatial>
      <section className="relative" style={{ marginTop: -76 }}>
        <HeroBackdrop />
        <div className="wrap" style={{ position: "relative", paddingTop: 76 + 44, paddingBottom: 40 }}>
          <h1 className="m-display hero-title text-[44px] sm:text-[64px] md:text-[72px] xl:text-[88px]" style={{ lineHeight: 0.96, maxWidth: 1180, margin: "0 auto", textAlign: "center" }}>
            We design and automate <br className="hidden md:block" /><em>how</em> your business runs.
          </h1>

          <HeroStage />

          <div style={{ textAlign: "center", maxWidth: 640, margin: "28px auto 0" }}>
            <p className="text-[17px] lg:text-[19px]" style={{ color: "var(--m-ink-2)", lineHeight: 1.5, margin: "0 0 22px" }}>
              From messy workflows to systems that run themselves. Three disciplines, one method.
            </p>
            <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
              <Link href="/contact" className="m-btn m-btn-primary">
                Start a conversation <Icon name="arrowUpRight" size={14} />
              </Link>
              <Link href="/work" className="m-btn m-btn-ghost" style={{ borderRadius: 999 }}>See our work</Link>
            </div>
            <p style={{ marginTop: 14, fontSize: 14, color: "var(--m-ink-3)" }}>Since 2023 · 10 systems shipped</p>
          </div>

          <div style={{ marginTop: 40, display: "flex", alignItems: "center", justifyContent: "center", gap: "12px 32px", flexWrap: "wrap" }}>
            <span style={{ fontSize: 14, color: "var(--m-ink-3)" }}>Operating partners</span>
            {PARTNERS.map(([n, ic]) => (
              <div key={n} style={{ display: "flex", alignItems: "center", gap: 10, color: "var(--m-ink-2)" }}>
                <Icon name={ic} size={16} />
                <span style={{ fontSize: 17, fontWeight: 550, letterSpacing: "-0.01em" }}>{n}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </Spatial>
  );
}

/* Centre: a live globe. Glass cards orbit it at their own depth and lean toward the pointer. */
const CARDS: { k: string; v: string; u: string; pos: React.CSSProperties; rest: string; depth: number; ember?: boolean; hide?: boolean; delay: string }[] = [
  { k: "Before", v: "17", u: "handoffs, 4 systems", pos: { left: "5%", top: "16%" }, rest: "rotateY(18deg) rotateZ(-4deg)", depth: 18, delay: "0s" },
  { k: "After", v: "+312%", u: "efficiency", pos: { right: "5%", top: "8%" }, rest: "rotateY(-18deg) rotateZ(3deg)", depth: 26, ember: true, delay: "-2s" },
  { k: "K2 Renewals", v: "70", u: "hrs a month saved", pos: { left: "17%", bottom: "6%" }, rest: "rotateY(14deg) rotateZ(3deg)", depth: 22, hide: true, delay: "-4s" },
  { k: "Barnshenn", v: "3.2×", u: "throughput", pos: { right: "16%", bottom: "10%" }, rest: "rotateY(-14deg) rotateZ(-3deg)", depth: 30, hide: true, delay: "-1s" },
];

function HeroStage() {
  return (
    <div className="stage">
      <div className="spatial-plane" style={{ ["--depth" as string]: 4, position: "absolute", left: "50%", top: 0, width: "min(660px, 94%)", transform: "translateX(-50%)" }}>
        <HeroGlobe />
      </div>

      {CARDS.map((c) => (
        <div key={c.k} className={`spatial-plane ${c.hide ? "hide-sm" : ""} ${c.ember ? "after-card" : ""}`} style={{ ["--depth" as string]: c.depth, position: "absolute", ...c.pos }}>
          <TiltCard rest={c.rest} className={`glass stage-card ${c.ember ? "ember" : ""}`} style={{ position: "relative", animationDelay: c.delay }}>
            <div className="k">{c.k}</div>
            <div className="v">{c.v}<small>{c.u}</small></div>
          </TiltCard>
        </div>
      ))}

      <svg className="badge-spin hide-sm" viewBox="0 0 120 120" width="112" height="112" aria-hidden="true" style={{ position: "absolute", left: "50%", marginLeft: 230, top: 24 }}>
        <defs><path id="ring" d="M60 60 m-44 0 a44 44 0 1 1 88 0 a44 44 0 1 1 -88 0" /></defs>
        <circle cx="60" cy="60" r="58" fill="var(--m-ink)" />
        <text fontFamily="var(--m-sans)" fontSize="11" fontWeight="600" fill="var(--m-bg)" letterSpacing="2.4">
          <textPath href="#ring">EXECUTION IS THE STRATEGY — WE BUILD — </textPath>
        </text>
        <path d="M60 46 L63 57 L74 60 L63 63 L60 74 L57 63 L46 60 L57 57 Z" fill="var(--m-accent)" />
      </svg>
    </div>
  );
}
