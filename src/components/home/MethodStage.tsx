"use client";
import { useState } from "react";
import { Stage } from "@/components/site/Stage";
import { PHASES } from "@/components/site/PhaseScene";

const TABS: [string, string][] = [["Understand", "01"], ["Redesign", "02"], ["Build", "03"], ["Optimize", "04"]];
const DIR: [number, number, number] = [0.8, 0.8, 1.15];
const TGT: [number, number, number] = [0, 0.8, 0];

/* One interactive 3D stage; the four buttons swap the scene to that phase of the method. */
export function MethodStage() {
  const [i, setI] = useState(0);
  const p = PHASES[TABS[i][1]];
  return (
    <div>
      <div role="tablist" aria-label="Method phases" style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 14 }}>
        {TABS.map(([t], k) => (
          <button key={t} role="tab" aria-selected={k === i} onClick={() => setI(k)} className={k === i ? "m-btn m-btn-primary" : "m-btn m-btn-ghost"} style={{ minHeight: 44 }}>{t}</button>
        ))}
      </div>
      <div style={{ position: "relative", height: "clamp(240px, 34vw, 440px)", borderRadius: 16, overflow: "hidden", background: "var(--m-bg-raised)", border: "1px solid var(--m-line)" }}>
        <Stage key={TABS[i][1]} build={p.build} label={p.label} fit={TABS[i][1] === "03" ? 3.3 : TABS[i][1] === "04" ? 3.2 : 2.8} dir={DIR} target={TGT} />
      </div>
    </div>
  );
}
