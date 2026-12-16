"use client";
import { useEffect, useRef } from "react";

/* Four floating slabs that settle into a stack: the "operating system" as layers.
   three.js is imported lazily; reduced motion gets one still frame. */
export function Scene3D({ height = 360 }: { height?: number }) {
  const host = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = host.current;
    if (!el) return;
    let stop = () => {};
    let dead = false;
    (async () => {
      const T = await import("three");
      if (dead) return;
      const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
      const r = new T.WebGLRenderer({ antialias: true, alpha: true });
      r.setPixelRatio(Math.min(devicePixelRatio, 2));
      el.appendChild(r.domElement);
      r.domElement.style.cssText = "width:100%;height:100%;display:block";
      const scene = new T.Scene();
      const cam = new T.PerspectiveCamera(32, 1, 0.1, 50);
      cam.position.set(5.2, 4.2, 7);
      cam.lookAt(0, 0.2, 0);
      scene.add(new T.AmbientLight(0xffffff, 1.5));
      const sun = new T.DirectionalLight(0xffffff, 2.2);
      sun.position.set(4, 8, 5);
      scene.add(sun);

      const cols = [0x111111, 0xdcd6c8, 0xfbf9f4, 0xc73a0a];
      const slabs = cols.map((c, i) => {
        const m = new T.Mesh(
          new T.BoxGeometry(3.4, 0.28, 3.4),
          new T.MeshStandardMaterial({ color: c, roughness: 0.55, metalness: 0.05 }),
        );
        m.position.y = i * 0.62 - 0.9;
        scene.add(m);
        return m;
      });
      const group = new T.Group();
      slabs.forEach((s) => { scene.remove(s); group.add(s); });
      scene.add(group);

      const size = () => {
        const w = el.clientWidth, h = el.clientHeight;
        r.setSize(w, h, false);
        cam.aspect = w / h;
        cam.updateProjectionMatrix();
      };
      size();
      const ro = new ResizeObserver(size);
      ro.observe(el);

      let raf = 0, visible = true;
      const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; });
      io.observe(el);
      const t0 = performance.now();
      const draw = () => {
        const t = (performance.now() - t0) / 1000;
        if (!reduce) {
          group.rotation.y = t * 0.25 + 0.4;
          slabs.forEach((s, i) => { s.position.y = i * 0.62 - 0.9 + Math.sin(t * 0.9 + i) * 0.08; });
        } else group.rotation.y = 0.6;
        r.render(scene, cam);
        if (!reduce) raf = requestAnimationFrame(loop);
      };
      const loop = () => { if (visible) draw(); else raf = requestAnimationFrame(loop); if (!visible) return; };
      draw();
      if (!reduce) raf = requestAnimationFrame(loop);
      stop = () => {
        cancelAnimationFrame(raf); ro.disconnect(); io.disconnect();
        slabs.forEach((s) => { s.geometry.dispose(); (s.material as import("three").Material).dispose(); });
        r.dispose(); r.domElement.remove();
      };
    })();
    return () => { dead = true; stop(); };
  }, []);

  return <div ref={host} role="img" aria-label="Four layers stacked: the operating system we build" style={{ width: "100%", height }} />;
}
