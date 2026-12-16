import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { SiteFrame } from "@/components/site/SiteFrame";
import { CTAStrip } from "@/components/site/CTAStrip";
import { CaseVisual } from "@/components/site/CaseVisual";
import { CASES, getCaseBySlug } from "./data";

export function generateStaticParams() {
  return CASES.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const cs = getCaseBySlug((await params).slug);
  if (!cs) return {};
  return {
    title: cs.client,
    description: cs.description.slice(0, 158),
    openGraph: {
      title: `${cs.client} · Mettle`,
      description: cs.headline,
      url: `https://mettle.co/work/${cs.slug}`,
    },
    twitter: { title: `${cs.client} · Mettle` },
    alternates: { canonical: `https://mettle.co/work/${cs.slug}` },
  };
}

export default async function CaseStudyPage({ params }: { params: Promise<{ slug: string }> }) {
  const cs = getCaseBySlug((await params).slug);
  if (!cs) notFound();

  const caseSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: cs.headline,
    description: cs.description,
    image: "https://mettle.co/opengraph-image",
    datePublished: cs.year,
    dateModified: cs.year,
    author: { "@type": "Organization", name: "Mettle", url: "https://mettle.co" },
    publisher: { "@type": "Organization", name: "Mettle", url: "https://mettle.co" },
    url: `https://mettle.co/work/${cs.slug}`,
  };

  const idx = CASES.findIndex((c) => c.slug === cs.slug);
  const prev = CASES[idx - 1];
  const next = CASES[idx + 1];

  return (
    <SiteFrame>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(caseSchema) }}
      />

      <section className="wrap" style={{ paddingTop: 130, paddingBottom: 40 }}>
        <Link href="/work" className="link-arrow" style={{ marginBottom: 24, display: "inline-flex" }}>&larr; All work</Link>
        <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_1fr] gap-10 items-center">
          <div>
            <p className="muted-line">{cs.sector} · {cs.client} · {cs.year}</p>
            <h1 className="m-display text-[38px] sm:text-[52px] lg:text-[68px]" style={{ lineHeight: 1, marginTop: 14 }}>{cs.headline}</h1>
            <p className="lead" style={{ marginTop: 20, maxWidth: "46ch" }}>{cs.subheadline}</p>
          </div>
          <div className="glass" style={{ borderRadius: 24, padding: 20, height: 340, overflow: "hidden" }}>
            <CaseVisual slug={cs.slug} />
          </div>
        </div>
      </section>

      <section className="wrap" style={{ paddingBottom: 56 }}>
        <div style={{ background: "var(--m-ink)", borderRadius: 24, display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))" }}>
          {cs.stats.map((s) => (
            <div key={s.label} style={{ padding: "28px 32px" }}>
              <div className="m-display" style={{ fontSize: "clamp(40px, 5vw, 64px)", lineHeight: 1, color: "#FF8A66" }}>{s.value}</div>
              <div style={{ marginTop: 8, fontSize: 14, color: "#CFCABC" }}>{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="wrap grid grid-cols-1 lg:grid-cols-[1.4fr_1fr] gap-10 lg:gap-16 items-start" style={{ paddingBottom: 96 }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 40 }}>
          {([["The problem", cs.problem], ["Our approach", cs.approach], ["The outcome", cs.outcome]] as [string, string][]).map(([h, t]) => (
            <div key={h}>
              <h2 className="m-display" style={{ fontSize: 32 }}>{h}</h2>
              <p className="copy" style={{ marginTop: 12, fontSize: 17, lineHeight: 1.7, maxWidth: "62ch" }}>{t}</p>
            </div>
          ))}
        </div>
        <aside className="m-card" style={{ position: "sticky", top: 96, background: "var(--m-bg-raised)" }}>
          <h2 className="h-card">Stack</h2>
          <div style={{ marginTop: 14, display: "flex", flexWrap: "wrap", gap: 8 }}>
            {cs.stack.map((t) => <span key={t} className="m-tag">{t}</span>)}
          </div>
          <p className="copy" style={{ marginTop: 28 }}>Want this for your business? We take 4–5 new operating partners a year.</p>
          <Link href="/contact" className="m-btn m-btn-primary" style={{ marginTop: 16 }}>Start a conversation</Link>
        </aside>
      </section>

      {/* Prev / Next */}
      <section className="grid grid-cols-2 wrap" style={{ paddingBottom: 56 }}>
        {prev ? (
          <Link
            href={`/work/${prev.slug}`}
            style={{ padding: "24px 0", textDecoration: "none", color: "inherit", display: "flex", flexDirection: "column", gap: 8 }}
          >
            <span className="m-mono" style={{ fontSize: 11, color: "var(--m-ink-4)", letterSpacing: "0.1em" }}>← PREV</span>
            <span className="m-display" style={{ fontSize: 28, letterSpacing: "-0.02em" }}>{prev.client}</span>
            <span style={{ fontSize: 13, color: "var(--m-ink-3)" }}>{prev.sector}</span>
          </Link>
        ) : <div />}
        {next ? (
          <Link
            href={`/work/${next.slug}`}
            style={{ padding: "24px 0", textDecoration: "none", color: "inherit", display: "flex", flexDirection: "column", gap: 8, alignItems: "flex-end", textAlign: "right" }}
          >
            <span className="m-mono" style={{ fontSize: 11, color: "var(--m-ink-4)", letterSpacing: "0.1em" }}>NEXT →</span>
            <span className="m-display" style={{ fontSize: 28, letterSpacing: "-0.02em" }}>{next.client}</span>
            <span style={{ fontSize: 13, color: "var(--m-ink-3)" }}>{next.sector}</span>
          </Link>
        ) : <div />}
      </section>

      <CTAStrip
        eyebrow="Selected work · 06"
        heading={<>Your business is the next <em style={{ fontStyle: "italic", color: "var(--m-accent)" }}>case study.</em></>}
        body="We take 4–5 new operating partners a year. The next slot opens August."
      />
    </SiteFrame>
  );
}
