"use client";
import { Stage, link } from "@/components/site/Stage";
import type { Build } from "@/components/site/Stage";

const EMBER = 0xc73a0a, INK = 0x161616, PAPER = 0xfbf9f4, STEEL = 0x8d8a80;
const ease = (x: number) => { const c = Math.max(0, Math.min(1, x)); return c * c * (3 - 2 * c); };

/* 01 Observe: six stakeholders orbit an Ops core; tool pucks run along the wires. */
const observe: Build = ({ T, rig, hover, mat, shadow, label }) => {
  shadow(3.4, 0.22);
  const plate = new T.Mesh(new T.CylinderGeometry(3.1, 3.1, 0.1, 64), mat(0xeae6dc, { rough: 0.85 }));
  plate.position.y = -0.05; rig.add(plate);
  const core = new T.Mesh(new T.SphereGeometry(0.62, 48, 32), mat(INK, { rough: 0.2, metal: 0.35, coat: 1 }));
  core.position.y = 1.1; rig.add(core);
  const ops = label("OPS", "#ffffff"); ops.scale.set(0.9, 0.225, 1); ops.position.set(0, 1.1, 0.64); core.add(ops); ops.position.set(0, 0, 0.7);
  const ring = new T.Mesh(new T.TorusGeometry(0.95, 0.018, 12, 96), mat(EMBER, { emissive: 0.3 }));
  ring.rotation.x = Math.PI / 2; ring.position.y = 1.1; rig.add(ring);
  const names = ["FOUNDER", "FINANCE", "SUPPORT", "CUSTOMER", "FULFIL", "SALES"];
  const cp = core.position.clone();
  const nodes = names.map((n, i) => {
    const a = (i / 6) * Math.PI * 2, rr = 2.35;
    const g = new T.Group(); g.position.set(Math.cos(a) * rr, 0.75 + (i % 2) * 0.7, Math.sin(a) * rr);
    const s = new T.Mesh(new T.SphereGeometry(0.3, 32, 24), mat(EMBER, { rough: 0.28, coat: 1 }));
    g.add(s);
    const l = label(n); l.position.y = 0.62; g.add(l);
    const stem = new T.Mesh(new T.CylinderGeometry(1, 1, 1, 8), mat(STEEL));
    link(T, stem, new T.Vector3(g.position.x, 0, g.position.z), g.position.clone().setY(0), 0.012);
    rig.add(stem);
    rig.add(g);
    const wire = new T.Mesh(new T.CylinderGeometry(1, 1, 1, 8), mat(0x6b6860, { rough: 0.6 }));
    link(T, wire, cp, g.position, 0.022); rig.add(wire);
    return { g, s };
  });
  const pucks = [0, 1, 2, 3].map((i) => {
    const m = new T.Mesh(new T.BoxGeometry(0.16, 0.16, 0.16), mat(i % 2 ? PAPER : 0xe8a690, { coat: 1 }));
    rig.add(m); return m;
  });
  return {
    update(t) {
      core.rotation.y = t * 0.4; ring.rotation.z = t * 0.5;
      nodes.forEach((n, i) => {
        n.g.position.y = 0.75 + (i % 2) * 0.7 + Math.sin(t * 0.9 + i) * 0.06;
        n.s.scale.setScalar(1 + hover.v * (0.22 + 0.1 * Math.sin(t * 3 + i)));
      });
      pucks.forEach((p, i) => {
        const k = (i * 2) % 6, u = ((t * (0.28 + hover.v * 0.4) + i * 0.27) % 1);
        const to = nodes[k].g.position, f = u < 0.5 ? u * 2 : 2 - u * 2;
        p.position.lerpVectors(cp, to, f); p.rotation.set(t, t * 1.2, 0);
      });
    },
  };
};

/* 02 Simplify: a tangled run of 17 steps collapses onto the 6 load-bearing ones. */
const simplify: Build = ({ T, rig, hover, mat, shadow }) => {
  shadow(3.2, 0.2);
  const plate = new T.Mesh(new T.CylinderGeometry(3.1, 3.1, 0.1, 64), mat(0xeae6dc, { rough: 0.85 }));
  plate.position.y = -0.05; rig.add(plate);
  const clean = [[-2.4, 1.5], [-1.2, 1.5], [-1.2, 0.7], [0.4, 0.7], [0.4, 1.5], [2.4, 1.5]];
  const N = 17;
  const rnd = (i: number, k: number) => { const x = Math.sin(i * 12.9898 + k * 78.233) * 43758.5453; return x - Math.floor(x); };
  const tangled = Array.from({ length: N }, (_, i) => new T.Vector3((rnd(i, 1) - 0.5) * 4.8, 0.35 + rnd(i, 2) * 2.2, (rnd(i, 3) - 0.5) * 2.8));
  const cleanPos = Array.from({ length: N }, (_, i) => { const c = clean[Math.floor((i * 6) / N)]; return new T.Vector3(c[0], c[1], 0); });
  const nodeMat = mat(STEEL, { rough: 0.35, coat: 1 }), wireMat = mat(STEEL, { rough: 0.5 });
  const geo = new T.BoxGeometry(0.26, 0.26, 0.26);
  const nodes = tangled.map(() => { const m = new T.Mesh(geo, nodeMat); rig.add(m); return m; });
  const wires = Array.from({ length: N - 1 }, () => { const m = new T.Mesh(new T.CylinderGeometry(1, 1, 1, 8), wireMat); rig.add(m); return m; });
  const c0 = new T.Color(STEEL), c1 = new T.Color(EMBER), p = Array.from({ length: N }, () => new T.Vector3());
  return {
    update(t) {
      const auto = ease(0.5 + 0.7 * Math.sin(t * 0.55) - 0.1);
      const m = auto + (1 - auto) * hover.v;
      for (let i = 0; i < N; i++) {
        p[i].lerpVectors(tangled[i], cleanPos[i], m);
        nodes[i].position.copy(p[i]); nodes[i].rotation.set(t * 0.3 * (1 - m), t * 0.4 * (1 - m), 0);
        const first = i === 0 || Math.floor((i * 6) / N) !== Math.floor(((i - 1) * 6) / N);
        nodes[i].scale.setScalar(first ? 1 + m * 0.35 : 1 - m * 0.95 + 0.001);
      }
      for (let i = 0; i < N - 1; i++) link(T, wires[i], p[i], p[i + 1], 0.03 + 0.02 * m);
      nodeMat.color.copy(c0).lerp(c1, m); wireMat.color.copy(c0).lerp(c1, m);
      nodeMat.emissive.copy(c1); nodeMat.emissiveIntensity = 0.25 * m;
    },
  };
};

/* 03 Build: five modules go up slab by slab, week by week. */
const buildMod: Build = ({ T, rig, hover, mat, shadow }) => {
  shadow(3.6, 0.22);
  const slabs = [2, 4, 3, 5, 3];
  const baseGeo = new T.BoxGeometry(6.2, 0.2, 1.7);
  const base = new T.Mesh(baseGeo, mat(0xeae6dc, { rough: 0.8 })); base.position.y = -0.1; rig.add(base);
  for (let i = 0; i <= 10; i++) {
    const tick = new T.Mesh(new T.BoxGeometry(0.03, 0.02, i % 5 ? 0.12 : 0.24), mat(INK));
    tick.position.set(-2.75 + i * 0.55, 0.011, 0.72); rig.add(tick);
  }
  const A = mat(EMBER, { rough: 0.3, coat: 1 }), B = mat(INK, { rough: 0.3, metal: 0.3, coat: 1 }), G = mat(PAPER, { rough: 0.4, coat: 0.6 });
  const mods = slabs.map((k, i) => {
    const g = new T.Group(); g.position.x = -2.4 + i * 1.2; rig.add(g);
    const parts = Array.from({ length: k }, (_, j) => {
      const m = new T.Mesh(new T.BoxGeometry(0.9, 0.24, 0.9), j === k - 1 ? A : j % 2 ? G : B);
      g.add(m); return m;
    });
    return { g, parts, k };
  });
  return {
    update(t) {
      const loop = (t * 0.2 + 0.55) % 1.4, gt = loop + (1.4 - loop) * hover.v;
      mods.forEach((md, i) => {
        const local = Math.max(0, Math.min(1, (gt - i * 0.18) / 0.55));
        md.parts.forEach((m, j) => {
          const s = ease(local * md.k - j);
          m.scale.y = Math.max(s, 0.001);
          m.position.y = j * 0.28 + 0.12 * Math.max(s, 0.001) + (1 - s) * 0.5;
          m.visible = s > 0.01;
        });
      });
    },
  };
};

/* 04 Deploy: the system goes live and the keys cross to the client team. */
const deploy: Build = ({ T, rig, hover, mat, shadow, label }) => {
  shadow(3.6, 0.22);
  const mk = (x: number, c: number) => {
    const m = new T.Mesh(new T.CylinderGeometry(1.2, 1.25, 0.2, 56), mat(c, { rough: 0.5, coat: 0.4 }));
    m.position.set(x, 0.1, 0); rig.add(m);
  };
  mk(-2.35, 0xeae6dc); mk(2.35, 0xf3d6ca);
  const l1 = label("METTLE"); l1.position.set(-2.35, 0.55, 0); rig.add(l1);
  const l2 = label("CLIENT TEAM", "#a62e06"); l2.position.set(2.35, 0.55, 0); rig.add(l2);
  const sys = new T.Mesh(new T.BoxGeometry(0.85, 0.85, 0.85), mat(EMBER, { rough: 0.25, coat: 1 })); sys.position.y = 0.75; rig.add(sys);
  const lbl = label("SYSTEM", "#ffffff"); lbl.scale.set(0.7, 0.175, 1); lbl.position.z = 0.45; sys.add(lbl);
  const cubes = Array.from({ length: 6 }, () => { const m = new T.Mesh(new T.BoxGeometry(0.3, 0.3, 0.3), mat(INK, { rough: 0.3, coat: 1 })); rig.add(m); return m; });
  const c0 = new T.Color(INK), c1 = new T.Color(EMBER);
  return {
    update(t) {
      sys.rotation.y = t * 0.5; sys.position.y = 0.75 + Math.sin(t) * 0.05;
      cubes.forEach((c, i) => {
        const u = (t * (0.2 + hover.v * 0.25) + i / 6) % 1;
        c.position.set(-2.35 + 4.7 * u, 0.35 + Math.sin(u * Math.PI) * 1.75, (i - 2.5) * 0.3);
        c.rotation.set(u * 6, u * 5, 0);
        (c.material as import("three").MeshPhysicalMaterial).color.copy(c0).lerp(c1, ease((u - 0.45) / 0.15));
        c.scale.setScalar(0.85 + 0.3 * Math.sin(u * Math.PI));
      });
    },
  };
};

export const PHASES: Record<string, { build: Build; label: string }> = {
  "01": { build: observe, label: "Interactive 3D stakeholder map: six teams around an operations core, with tools running between them" },
  "02": { build: simplify, label: "Interactive 3D diagram: a tangled 17-step process collapsing into 6 load-bearing steps" },
  "03": { build: buildMod, label: "Interactive 3D diagram: five software modules built up slab by slab across eleven weeks" },
  "04": { build: deploy, label: "Interactive 3D diagram: the finished system and the keys passing to the client team" },
};

const PDIR: [number, number, number] = [0.8, 0.8, 1.15];
export function PhaseScene({ phase, title, note }: { phase: string; title: string; note: string }) {
  const p = PHASES[phase];
  return (
    <div className="phase-diagram" style={{ border: "1px solid var(--m-line)", borderRadius: 18, background: "var(--m-bg-raised)", position: "relative", overflow: "hidden", aspectRatio: "5/4" }}>
      <Stage build={p.build} label={p.label} fit={phase === "03" ? 3.3 : phase === "04" ? 3.2 : 2.8} dir={PDIR} target={[0, 0.8, 0]} />
      <div style={{ position: "absolute", left: 16, right: 16, top: 12, display: "flex", justifyContent: "space-between", pointerEvents: "none" }}>
        <span className="m-mono" style={{ fontSize: 10, color: "var(--m-ink-4)" }}>{title}</span>
        <span className="m-mono" style={{ fontSize: 10, color: "var(--m-accent-deep)" }}>{note}</span>
      </div>
      <span className="m-mono" style={{ position: "absolute", left: 16, bottom: 10, fontSize: 10, color: "var(--m-ink-4)", pointerEvents: "none" }}>Drag to turn · hover or tap to play</span>
    </div>
  );
}
