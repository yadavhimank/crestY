"use client";

import { useRef } from "react";

/** Glass card that leans toward the pointer (max 8deg). Resting angle is the design; hover adds to it. */
export function TiltCard({ children, rest = "", className = "", style }: { children: React.ReactNode; rest?: string; className?: string; style?: React.CSSProperties }) {
  const el = useRef<HTMLDivElement>(null);
  const move = (e: React.PointerEvent) => {
    const n = el.current; if (!n || e.pointerType !== "mouse") return;
    const r = n.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
    n.style.transform = `${rest} rotateX(${-y * 8}deg) rotateY(${x * 8}deg)`;
  };
  const leave = () => { if (el.current) el.current.style.transform = rest; };
  return (
    <div ref={el} onPointerMove={move} onPointerLeave={leave} className={className}
      style={{ ...style, transform: rest, transition: "transform 250ms var(--ease-out-fine)" }}>
      {children}
    </div>
  );
}
