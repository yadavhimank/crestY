"use client";

import { useRef, useState } from "react";
import { Icon } from "@/components/icons";
import type { IconName } from "@/components/icons";

/** A glyph on a raised tile with a solid plate behind it. Leans toward a mouse, lifts on hover/focus,
 *  and toggles on tap for touch. Shrinks on phones (see .i3d in globals.css). */
export function Icon3D({ name, size = 24, accent = false, dark = false }: { name: IconName; size?: number; accent?: boolean; dark?: boolean }) {
  const el = useRef<HTMLSpanElement>(null);
  const [on, setOn] = useState(false);

  const move = (e: React.PointerEvent) => {
    const n = el.current;
    if (!n || e.pointerType !== "mouse") return;
    const r = n.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
    n.style.setProperty("--rx", `${-y * 22}deg`);
    n.style.setProperty("--ry", `${x * 22}deg`);
  };
  const leave = () => { el.current?.style.setProperty("--rx", "0deg"); el.current?.style.setProperty("--ry", "0deg"); };

  return (
    <span
      ref={el}
      className="i3d"
      data-accent={accent || undefined}
      data-dark={dark || undefined}
      data-on={on || undefined}
      style={{ "--s": `${Math.round(size * 1.9)}px` } as React.CSSProperties}
      onPointerMove={move}
      onPointerLeave={leave}
      onClick={() => setOn((v) => !v)}
      aria-hidden="true"
    >
      <span className="i3d-plate" />
      <span className="i3d-face"><span className="i3d-glyph"><Icon name={name} size={size} /></span></span>
    </span>
  );
}
