"use client";

import { useRef, type ReactNode } from "react";

/* Sets --px/--py (-1..1) on the wrapper from the pointer; children with
   .spatial-plane and a --depth drift by it. Fine pointers only; CSS kills it for reduced motion. */
export function Spatial({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const move = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    const el = ref.current; if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--px", String(((e.clientX - r.left) / r.width - 0.5) * 2));
    el.style.setProperty("--py", String(((e.clientY - r.top) / r.height - 0.5) * 2));
  };
  const leave = () => { ref.current?.style.setProperty("--px", "0"); ref.current?.style.setProperty("--py", "0"); };
  return <div ref={ref} className={`spatial ${className ?? ""}`} onPointerMove={move} onPointerLeave={leave}>{children}</div>;
}
