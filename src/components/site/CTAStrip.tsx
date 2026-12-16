import Link from "next/link";
import type { ReactNode } from "react";
import { Icon } from "@/components/icons";
import { Scene3D } from "@/components/site/Scene3D";

interface CTAStripProps {
  eyebrow?: string; // accepted for old call sites, not rendered
  heading: ReactNode;
  body?: string;
  primary?: string;
}

export function CTAStrip({ heading, body, primary = "Start a conversation" }: CTAStripProps) {
  return (
    <section className="sec" style={{ paddingTop: 0 }}>
      <div className="wrap">
        <div style={{ position: "relative", overflow: "hidden", background: "var(--m-bg-raised)", border: "1px solid var(--m-line-2)", borderRadius: 28, padding: "clamp(28px, 5vw, 72px)" }}>
          <div className="relative grid grid-cols-1 lg:grid-cols-[1.2fr_1fr] gap-8 lg:gap-12 items-center">
            <div>
              <h2 className="m-display" style={{ fontSize: "clamp(34px, 5vw, 68px)", lineHeight: 1 }}>{heading}</h2>
              {body && <p className="lead" style={{ margin: "20px 0 28px", maxWidth: "40ch" }}>{body}</p>}
              <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
                <Link href="/contact" className="m-btn m-btn-primary">{primary} <Icon name="arrowUpRight" size={14} /></Link>
                <Link href="/how-we-work" className="m-btn m-btn-ghost">See the method</Link>
              </div>
            </div>
            <Scene3D height={340} />
          </div>
        </div>
      </div>
    </section>
  );
}
