"use client";
import { useEffect, useRef } from "react";
import type * as THREE from "three";

export type TT = typeof THREE;
export type MatOpts = { rough?: number; metal?: number; coat?: number; emissive?: number };
export type Api = {
  T: TT;
  scene: THREE.Scene;
  rig: THREE.Group;
  /** 0..1, eases toward 1 while the pointer is over the stage or after a tap */
  hover: { v: number };
  reduce: boolean;
  mat: (color: number, o?: MatOpts) => THREE.MeshPhysicalMaterial;
  /** soft contact shadow under the rig */
  shadow: (radius: number, opacity?: number) => void;
  label: (text: string, color?: string) => THREE.Sprite;
};
export type Built = { update: (t: number, dt: number) => void };
export type Build = (a: Api) => Built;

/** Place a unit-height cylinder (or any mesh with unit Y length) between two points. */
export function link(T: TT, m: THREE.Object3D, a: THREE.Vector3, b: THREE.Vector3, r: number) {
  const d = new T.Vector3().subVectors(b, a);
  const len = d.length();
  m.position.copy(a).addScaledVector(d, 0.5);
  m.scale.set(r, Math.max(len, 1e-4), r);
  if (len > 1e-4) m.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), d.divideScalar(len));
}

type Props = {
  build: Build;
  label: string;
  /** radius of the sphere that must stay in frame */
  fit?: number;
  /** camera direction from the target */
  dir?: [number, number, number];
  target?: [number, number, number];
  fov?: number;
  spin?: number;
  /** time (s) used for the single still frame under reduced motion */
  still?: number;
};

/** Shared three.js stage: image-based lighting, drag to orbit, hover/tap state, pauses off-screen.
 *  three loads lazily; if WebGL is missing the box simply stays empty. */
const DIR: [number, number, number] = [1, 0.62, 1.25];
const TARGET: [number, number, number] = [0, 0.9, 0];
export function Stage({ build, label, fit = 4, dir = DIR, target = TARGET, fov = 30, spin = 0.0022, still = 3 }: Props) {
  const host = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = host.current;
    if (!el) return;
    let stop = () => {};
    let dead = false;
    (async () => {
      const [T, { RoomEnvironment }] = await Promise.all([
        import("three"),
        import("three/examples/jsm/environments/RoomEnvironment.js"),
      ]);
      if (dead) return;
      const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
      let r: THREE.WebGLRenderer;
      try {
        r = new T.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
      } catch {
        return;
      }
      r.setPixelRatio(Math.min(devicePixelRatio, 2));
      r.toneMapping = T.ACESFilmicToneMapping;
      r.toneMappingExposure = 1.05;
      r.shadowMap.enabled = true;
      r.shadowMap.type = T.PCFSoftShadowMap;
      el.appendChild(r.domElement);
      const cv = r.domElement;
      cv.style.cssText = "width:100%;height:100%;display:block;touch-action:pan-y;cursor:grab";

      const scene = new T.Scene();
      const pm = new T.PMREMGenerator(r);
      const envTex = pm.fromScene(new RoomEnvironment(), 0.04).texture;
      scene.environment = envTex;
      scene.environmentIntensity = 0.62;
      const sun = new T.DirectionalLight(0xffffff, 2.6);
      sun.position.set(4.5, 9, 5.5);
      sun.castShadow = true;
      sun.shadow.mapSize.set(1536, 1536);
      Object.assign(sun.shadow.camera, { left: -6, right: 6, top: 6, bottom: -6, near: 1, far: 30 });
      sun.shadow.bias = -0.0004; sun.shadow.normalBias = 0.03; sun.shadow.radius = 4;
      scene.add(sun);

      const cam = new T.PerspectiveCamera(fov, 1, 0.1, 80);
      const tgt = new T.Vector3(...target);
      const base = new T.Vector3(...dir).normalize();
      const rig = new T.Group();
      scene.add(rig);

      const hover = { v: 0 };
      let hoverGoal = 0, tap = false, inside = false;
      const mats: THREE.Material[] = [];
      const mat = (color: number, o: MatOpts = {}) => {
        const m = new T.MeshPhysicalMaterial({
          color, roughness: o.rough ?? 0.42, metalness: o.metal ?? 0.1,
          clearcoat: o.coat ?? 0, clearcoatRoughness: 0.18,
          emissive: o.emissive ? color : 0x000000, emissiveIntensity: o.emissive ?? 0,
        });
        mats.push(m);
        return m;
      };
      const shadow = (radius: number, opacity = 0.28) => {
        const c = document.createElement("canvas");
        c.width = c.height = 128;
        const g = c.getContext("2d")!;
        const gr = g.createRadialGradient(64, 64, 4, 64, 64, 62);
        gr.addColorStop(0, `rgba(20,18,14,${opacity})`);
        gr.addColorStop(1, "rgba(20,18,14,0)");
        g.fillStyle = gr; g.fillRect(0, 0, 128, 128);
        const tex = new T.CanvasTexture(c);
        const m = new T.Mesh(new T.PlaneGeometry(radius * 2, radius * 2), new T.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false }));
        m.rotation.x = -Math.PI / 2; m.position.y = 0.005;
        rig.add(m);
      };
      const label = (text: string, color = "#161616") => {
        const c = document.createElement("canvas");
        c.width = 320; c.height = 80;
        const g = c.getContext("2d")!;
        g.font = "600 30px ui-monospace, SFMono-Regular, Menlo, monospace";
        g.textAlign = "center"; g.textBaseline = "middle";
        g.fillStyle = color; g.fillText(text, 160, 42);
        const s = new T.Sprite(new T.SpriteMaterial({ map: new T.CanvasTexture(c), transparent: true, depthWrite: false, depthTest: false }));
        s.scale.set(1.5, 0.375, 1);
        s.renderOrder = 10;
        return s;
      };

      const built = build({ T, scene, rig, hover, reduce, mat, shadow, label });

      rig.traverse((o) => {
        const m = o as THREE.Mesh;
        if (!m.isMesh || m.material instanceof T.MeshBasicMaterial) return;
        const isGround = m.geometry.type === "CylinderGeometry" && m.position.y < 0 && (m.geometry as THREE.CylinderGeometry).parameters.height <= 0.2;
        m.castShadow = !isGround; m.receiveShadow = true;
      });

      let yaw = 0.35, pitch = 0, dist = 10;
      const place = () => {
        const dir2 = base.clone().applyAxisAngle(new T.Vector3(1, 0, 0), 0).setY(base.y + pitch).normalize();
        cam.position.copy(tgt).addScaledVector(dir2, dist);
        cam.lookAt(tgt);
      };
      const size = () => {
        const w = el.clientWidth || 1, h = el.clientHeight || 1;
        r.setSize(w, h, false);
        cam.aspect = w / h; cam.updateProjectionMatrix();
        const vf = (fov * Math.PI) / 180, hf = 2 * Math.atan(Math.tan(vf / 2) * cam.aspect);
        dist = fit / Math.sin(Math.min(vf, hf) / 2);
        place();
      };
      size();
      const ro = new ResizeObserver(() => { size(); if (reduce) draw(still, 0); });
      ro.observe(el);

      let drag = false, lastX = 0, lastY = 0, moved = 0, visible = true, raf = 0, last = performance.now();
      const down = (e: PointerEvent) => { drag = true; moved = 0; lastX = e.clientX; lastY = e.clientY; cv.style.cursor = "grabbing"; cv.setPointerCapture(e.pointerId); };
      const move = (e: PointerEvent) => {
        if (!drag) return;
        moved += Math.abs(e.clientX - lastX) + Math.abs(e.clientY - lastY);
        yaw += (e.clientX - lastX) * 0.009;
        pitch = Math.max(-0.35, Math.min(0.55, pitch + (e.clientY - lastY) * 0.004));
        lastX = e.clientX; lastY = e.clientY;
        place();
        if (reduce) draw(still, 0);
      };
      const up = (e: PointerEvent) => {
        drag = false; cv.style.cursor = "grab";
        if (moved < 6 && e.pointerType !== "mouse") { tap = !tap; sync(); }
      };
      const enter = (e: PointerEvent) => { if (e.pointerType === "mouse") { inside = true; sync(); } };
      const leave = (e: PointerEvent) => { if (e.pointerType === "mouse") { inside = false; sync(); } };
      const sync = () => { hoverGoal = inside || tap ? 1 : 0; if (reduce) { hover.v = hoverGoal; draw(still, 0); } };
      cv.addEventListener("pointerdown", down);
      cv.addEventListener("pointermove", move);
      cv.addEventListener("pointerup", up);
      cv.addEventListener("pointercancel", up);
      cv.addEventListener("pointerenter", enter);
      cv.addEventListener("pointerleave", leave);
      const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; });
      io.observe(el);

      const draw = (t: number, dt: number) => {
        rig.rotation.y = yaw;
        built.update(t, dt);
        r.render(scene, cam);
      };
      const t0 = performance.now();
      const loop = () => {
        raf = requestAnimationFrame(loop);
        const now = performance.now();
        const dt = Math.min(0.05, (now - last) / 1000); last = now;
        if (!visible) return;
        if (!drag) yaw += spin;
        hover.v += (hoverGoal - hover.v) * 0.09;
        draw((now - t0) / 1000, dt);
      };
      draw(still, 0);
      if (!reduce) loop();

      stop = () => {
        cancelAnimationFrame(raf); ro.disconnect(); io.disconnect();
        cv.removeEventListener("pointerdown", down); cv.removeEventListener("pointermove", move);
        cv.removeEventListener("pointerup", up); cv.removeEventListener("pointercancel", up);
        cv.removeEventListener("pointerenter", enter); cv.removeEventListener("pointerleave", leave);
        scene.traverse((o) => {
          const m = o as THREE.Mesh;
          if (m.geometry) m.geometry.dispose();
          const mm = m.material as THREE.Material | THREE.Material[] | undefined;
          if (mm) (Array.isArray(mm) ? mm : [mm]).forEach((x) => { (x as THREE.MeshBasicMaterial).map?.dispose(); x.dispose(); });
        });
        mats.forEach((m) => m.dispose());
        envTex.dispose(); pm.dispose(); r.dispose(); cv.remove();
      };
    })();
    return () => { dead = true; stop(); };
  }, [build, fit, dir, target, fov, spin, still]);

  return <div ref={host} role="img" aria-label={label} style={{ position: "absolute", inset: 0 }} />;
}
