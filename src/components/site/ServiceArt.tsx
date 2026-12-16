import { ServiceScene } from "@/components/site/ServiceScenes";

export function ServiceArtCard({ kind }: { kind: "map" | "tool" | "agent" }) {
  return (
    <div className="svc-art" style={{ height: "clamp(170px, 22vw, 260px)", position: "relative", background: "var(--m-bg-raised)", border: "1px solid var(--m-line)", borderRadius: 18, overflow: "hidden" }}>
      <ServiceScene kind={kind} />
    </div>
  );
}
