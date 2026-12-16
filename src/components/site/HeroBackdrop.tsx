export function HeroBackdrop() {
  return (
    <div aria-hidden="true" style={{ position: "absolute", inset: 0, pointerEvents: "none", overflow: "hidden" }}>
      <div className="m-grid-bg spatial-plane" style={{ position: "absolute", inset: "-24px", ["--depth" as string]: -6 }} />
    </div>
  );
}
