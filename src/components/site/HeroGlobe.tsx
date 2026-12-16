"use client";

import { useEffect, useRef } from "react";
import createGlobe from "cobe";

// Studio in Gurugram, then the places we have shipped to.
const HOME: [number, number] = [28.46, 77.03];
const EMBER: [number, number, number] = [0.78, 0.23, 0.04];

export function HeroGlobe() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const size = canvas.offsetWidth;
    let phi = 1.2, visible = true, raf = 0, drag = 0, last = 0;

    const globe = createGlobe(canvas, {
      devicePixelRatio: Math.min(window.devicePixelRatio || 1, 2),
      width: size * 2, height: size * 2,
      phi, theta: 0.28, dark: 0, diffuse: 1.3,
      mapSamples: 22000, mapBrightness: 2.4,
      baseColor: [0.97, 0.95, 0.91], markerColor: EMBER, glowColor: [0.93, 0.9, 0.84],
      markers: [{ location: HOME, size: 0.1 }],
    });

    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; });
    io.observe(canvas);
    const tick = (t: number) => {
      raf = requestAnimationFrame(tick);
      if (!visible || reduce) return;
      const dt = last ? Math.min(t - last, 50) : 16; last = t;
      phi += dt * 0.00018 + drag; drag *= 0.92;
      globe.update({ phi });
    };
    raf = requestAnimationFrame(tick);
    let x = 0;
    const down = (e: PointerEvent) => { x = e.clientX; canvas.setPointerCapture(e.pointerId); };
    const move = (e: PointerEvent) => { if (e.buttons) { drag = (e.clientX - x) * 0.0004; x = e.clientX; } };
    canvas.addEventListener("pointerdown", down);
    canvas.addEventListener("pointermove", move);
    return () => { cancelAnimationFrame(raf); io.disconnect(); canvas.removeEventListener("pointerdown", down); canvas.removeEventListener("pointermove", move); globe.destroy(); };
  }, []);

  return (
    <canvas
      ref={ref}
      role="img"
      aria-label="Globe marking our studio in Gurugram, India"
      style={{ width: "100%", aspectRatio: "1", touchAction: "pan-y", cursor: "grab" }}
    />
  );
}
