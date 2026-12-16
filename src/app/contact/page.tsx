import type { Metadata } from "next";
import { SiteFrame } from "@/components/site/SiteFrame";
import { SectionHead } from "@/components/site/SectionHead";
import { HeroBackdrop } from "@/components/site/HeroBackdrop";
import { Icon } from "@/components/icons";
import { EnvelopeScene } from "@/components/site/StudioScenes";
import { Icon3D } from "@/components/site/Icon3D";
import type { IconName } from "@/components/icons";
import { ContactForm } from "@/components/contact/ContactForm";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Send us the messy version. Most engagements start with a two-week fixed-fee diagnostic. We diagnose first, propose second — and tell you honestly if we're the right fit.",
  openGraph: {
    title: "Contact · Mettle",
    description: "Tell us what's operationally broken. Reply within one business day.",
    url: "https://mettle.co/contact",
  },
  twitter: { title: "Contact · Mettle" },
  alternates: { canonical: "https://mettle.co/contact" },
};

const META: [IconName, string, string][] = [
  ["mail",  "team@mettle.co",                                  "Direct line · partners only"],
  ["speak", "+91 78275 98051",                               "Call or WhatsApp · Mon–Fri · 09:00–18:00 IST"],
  ["clock", "Reply within 1 business day · India time",    "Mon–Fri · 09:00–18:00 IST"],
  ["globe", "Based in Gurugram, India",                     "Working with clients worldwide"],
];

const REASSURANCE: [IconName, string, string][] = [
  ["spark",  "No automated pitch",  "A human partner reads every note and replies personally."],
  ["shield", "No data resale",      "Your note stays inside our team. We don't run an ad business."],
  ["clock",  "No long sales cycle", "30 minutes to listen. Yes-or-no within the week."],
];

export default function ContactPage() {
  return (
    <SiteFrame>
      <section className="grid grid-cols-1 lg:grid-cols-[1.05fr_1fr]" style={{ borderBottom: "1px solid var(--m-line-strong)" }}>
        {/* Left — editorial */}
        <div className="px-5 py-12 md:px-8 md:py-16 lg:px-14 lg:py-20 lg:border-r" style={{ borderColor: "var(--m-line)", position: "relative", overflow: "hidden" }}>
          <HeroBackdrop />
          <div style={{ position: "relative" }}>
            <span className="m-eyebrow">Contact · Start a conversation</span>
            <h1 className="m-display text-[40px] sm:text-[56px] md:text-[72px] lg:text-[96px]" style={{ letterSpacing: "-0.04em", lineHeight: 0.92, marginTop: 22 }}>
              Tell us what&apos;s<br />
              <em style={{ fontStyle: "italic", color: "var(--m-accent)" }}>operationally</em><br />
              broken.
            </h1>
            <p className="text-[15px] lg:text-[17px]" style={{ marginTop: 24, color: "var(--m-ink-2)", lineHeight: 1.6, maxWidth: 480 }}>
              We don&apos;t start with proposals or pitches. We start with understanding
              your situation — then figure out together if and how we can help.
            </p>
            <div style={{ position: "relative", marginTop: 36, height: "clamp(190px, 24vw, 280px)", border: "1px solid var(--m-line)", borderRadius: 18, background: "var(--m-bg-raised)", overflow: "hidden" }}>
              <EnvelopeScene />
            </div>
            <div style={{ marginTop: 32, display: "flex", flexDirection: "column", gap: 16 }}>
              {META.map(([ic, t, sub]) => (
                <div key={t} style={{ display: "flex", gap: 16, alignItems: "center" }}>
                  <Icon3D name={ic} size={14} />
                  <div>
                    <div style={{ fontSize: 16, color: "var(--m-ink)" }}>{t.startsWith("+91") ? <a href="tel:+917827598051" style={{ color: "inherit" }}>{t}</a> : t}</div>
                    <div className="m-mono" style={{ fontSize: 11, color: "var(--m-ink-4)", marginTop: 2, letterSpacing: "0.06em", textTransform: "uppercase" }}>{sub}</div>
                  </div>
                </div>
              ))}
            </div>
            <div style={{ marginTop: 56, paddingTop: 24, borderTop: "1px solid var(--m-line)" }}>
              <span className="m-eyebrow">What happens next</span>
              <ol style={{ marginTop: 16, paddingLeft: 0, listStyle: "none", display: "flex", flexDirection: "column", gap: 12 }}>
                {([
                  ["01", "We read your note and reply with a short discovery call."],
                  ["02", "30 minutes to listen. We tell you honestly if we're the right fit."],
                  ["03", "If yes — a written diagnostic and scope, fixed-fee."],
                ] as [string, string][]).map(([n, s]) => (
                  <li key={n} style={{ display: "flex", gap: 16, fontSize: 14, color: "var(--m-ink-2)", lineHeight: 1.5 }}>
                    <span className="m-mono" style={{ color: "var(--m-ink-4)", minWidth: 28 }}>{n}</span>
                    <span>{s}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>

        {/* Right — form */}
        <div className="px-5 py-12 md:px-8 md:py-16 lg:px-14 lg:py-20" style={{ background: "var(--m-bg-raised)" }}>
          <ContactForm />
        </div>
      </section>

      {/* Reassurance */}
      <section className="py-16 md:py-20 lg:py-24" style={{ borderTop: "1px solid var(--m-line)" }}>
        <SectionHead
          kicker="Reassurance · For first conversations"
          title={<>What we <em style={{ fontStyle: "italic" }}>won&rsquo;t</em> do with your note.</>}
          lead="Sending a contact form to a consultancy can feel like signing up for a mailing list. Here's the floor we hold ourselves to."
        />
        <div className="mx-5 md:mx-8 lg:mx-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {REASSURANCE.map(([ic, t, d]) => (
            <article key={t} style={{ border: "1px solid var(--m-line)", padding: 28, background: "var(--m-bg-raised)", display: "flex", flexDirection: "column", gap: 14, minHeight: 180 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <Icon3D name={ic} size={18} accent />
                <span style={{ color: "var(--m-accent)" }}><Icon name="check" size={18} /></span>
              </div>
              <h3 className="m-display" style={{ fontSize: 26, letterSpacing: "-0.02em" }}>{t}</h3>
              <p style={{ fontSize: 14, color: "var(--m-ink-2)", lineHeight: 1.55 }}>{d}</p>
            </article>
          ))}
        </div>
      </section>
    </SiteFrame>
  );
}
