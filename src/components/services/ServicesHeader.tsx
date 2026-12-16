import Link from "next/link";
import { Icon } from "@/components/icons";
import { HeroBackdrop } from "@/components/site/HeroBackdrop";
import { Spatial } from "@/components/site/Spatial";

export function ServicesHeader() {
  return (
    <Spatial>
      <section style={{ position: "relative", marginTop: -76 }}>
        <HeroBackdrop />
        <div className="wrap relative grid grid-cols-1 md:grid-cols-[1.2fr_0.8fr] gap-8 md:gap-16 items-end pb-12 md:pb-20" style={{ paddingTop: 140 }}>
          <h1 className="m-display hero-title text-[42px] sm:text-[60px] md:text-[72px] lg:text-[88px]" style={{ lineHeight: 0.96 }}>
            We don&apos;t sell features. We solve <em>operational</em> problems.
          </h1>
          <div>
            <p className="lead" style={{ marginBottom: 24 }}>
              Each engagement begins with understanding. We diagnose the operating problem,
              then deploy the smallest combination of design, software and automation that fixes it for good.
            </p>
            <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
              <Link href="/contact" className="m-btn m-btn-primary">Brief us <Icon name="arrowUpRight" size={14} /></Link>
              <Link href="/how-we-work" className="m-btn m-btn-ghost">The method</Link>
            </div>
          </div>
        </div>
      </section>
    </Spatial>
  );
}
