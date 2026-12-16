"use client";

import { useState } from "react";
import Link from "next/link";
import { Icon } from "@/components/icons";
import { SectionHead } from "@/components/site/SectionHead";

const QS: [string, string][] = [
  ["Do we have to start with the diagnostic?", "No, but we recommend it. Most teams know what they want built — not what's actually broken. The diagnostic answers that, often making the rest of the engagement smaller and cheaper."],
  ["Will you integrate with our existing software?", "Yes — most engagements involve at least one existing system. We treat your tools as part of the operating environment and design around what's worth keeping."],
  ["What does an AI engagement actually mean?", "It means a specific automation with measurable boundaries — a voice agent for refill scheduling, an LLM-assisted triage flow, a follow-up bot. Not a 'platform'."],
  ["Who owns the code?", "You do. Everything we write lives in your repo, on your infrastructure, under your team's control from day one."],
  ["How do you handle handover?", "We embed your operators in the build. Two weeks before launch, we hand over docs, runbooks and a short training session. The team owns the system before we leave."],
  ["Can we hire you just for advice?", "Yes — the diagnostic engagement is exactly that. A written assessment, a 30-minute readout, no commitment beyond."],
];

export function ServicesFAQ() {
  const [open, setOpen] = useState(0);
  return (
    <section className="sec">
      <SectionHead
        title={<>The questions we hear <em>most.</em></>}
        lead="If yours isn't here, send it over. Short questions get short answers."
        action={<Link href="/contact" className="link-arrow">Ask a question <Icon name="arrowRight" size={14} /></Link>}
      />
      <div className="wrap" style={{ maxWidth: 1000, marginInline: "auto" }}>
        {QS.map(([q, a], i) => (
          <div key={i} style={{ borderBottom: "1px solid var(--m-line)", borderTop: i === 0 ? "1px solid var(--m-line)" : undefined }}>
            <h3 style={{ margin: 0 }}>
              <button
                onClick={() => setOpen(open === i ? -1 : i)}
                aria-expanded={open === i}
                aria-controls={`faq-${i}`}
                style={{ width: "100%", minHeight: 44, padding: "22px 0", display: "flex", justifyContent: "space-between", alignItems: "center", gap: 24, background: "transparent", border: 0, textAlign: "left", color: "var(--m-ink)" }}
              >
                <span className="m-display" style={{ fontSize: "clamp(18px, 2vw, 24px)", fontWeight: 550, letterSpacing: "-0.01em" }}>{q}</span>
                <span style={{ color: "var(--m-ink-3)", flexShrink: 0, transition: "transform 250ms var(--ease-out-fine)", transform: open === i ? "rotate(45deg)" : "none" }}>
                  <Icon name="plus" size={20} />
                </span>
              </button>
            </h3>
            {open === i && (
              <div id={`faq-${i}`} style={{ paddingBottom: 24, maxWidth: 720 }}>
                <p className="copy">{a}</p>
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
