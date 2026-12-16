"use client";
import { Stage, link } from "@/components/site/Stage";
import type { Build } from "@/components/site/Stage";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";

const EMBER = 0xc73a0a, INK = 0x161616, PAPER = 0xfbf9f4, STEEL = 0x8d8a80;
const ease = (x: number) => { const c = Math.max(0, Math.min(1, x)); return c * c * (3 - 2 * c); };

/* System design: an operating map. A pulse walks the highlighted route node to node. */
const map: Build = ({ T, rig, hover, mat, shadow }) => {
  shadow(2.8, 0.2);
  const plate = new T.Mesh(new RoundedBoxGeometry(5.6, 0.16, 3.6, 3, 0.07), mat(0xeae6dc, { rough: 0.8 }));
  plate.position.y = -0.08; rig.add(plate);
  const pts: [number, number][] = [[-2.2, -1.2], [-0.8, -1.2], [-0.8, 0.1], [0.7, 0.1], [0.7, 1.2], [2.2, 1.2], [-2.2, 1.0], [2.0, -0.9]];
  const V = pts.map(([x, z]) => new T.Vector3(x, 0.14, z));
  const nodeM = mat(INK, { rough: 0.25, metal: 0.3, coat: 1 }), hot = mat(EMBER, { rough: 0.25, coat: 1 });
  V.forEach((v, i) => { const m = new T.Mesh(new T.CylinderGeometry(0.24, 0.27, 0.28, 32), i < 6 ? (i === 5 ? hot : nodeM) : mat(STEEL, { coat: 1 })); m.position.copy(v); rig.add(m); });
  const wire = (a: number, b: number, c: number, r: number) => { const m = new T.Mesh(new T.CylinderGeometry(1, 1, 1, 8), mat(c, { rough: 0.5 })); link(T, m, V[a], V[b], r); rig.add(m); };
  for (let i = 0; i < 5; i++) wire(i, i + 1, EMBER, 0.045);
  wire(6, 0, STEEL, 0.025); wire(2, 7, STEEL, 0.025);
  const pulse = new T.Mesh(new T.SphereGeometry(0.13, 20, 16), mat(0xffd2c2, { emissive: 1 })); rig.add(pulse);
  return {
    update(t) {
      const u = ((t * (0.22 + 0.3 * hover.v)) % 1) * 5, i = Math.min(4, Math.floor(u));
      pulse.position.lerpVectors(V[i], V[i + 1], ease(u - i)); pulse.position.y = 0.45;
      pulse.scale.setScalar(1 + 0.2 * Math.sin(t * 8));
    },
  };
};

/* Custom software: a three-layer interface that explodes apart on hover. */
const tool: Build = ({ T, rig, hover, mat, shadow }) => {
  shadow(2.6, 0.2);
  const tex = (kind: number) => {
    const c = document.createElement("canvas"); c.width = 512; c.height = 320;
    const g = c.getContext("2d")!;
    g.fillStyle = "#fbf9f4"; g.fillRect(0, 0, 512, 320);
    g.fillStyle = "#161616"; g.fillRect(0, 0, 512, 44);
    ["#e5604a", "#e8b44a", "#59b77c"].forEach((col, i) => { g.fillStyle = col; g.beginPath(); g.arc(26 + i * 22, 22, 7, 0, 7); g.fill(); });
    for (let r = 0; r < 5; r++) {
      const y = 70 + r * 46, hotRow = r === 1 + kind;
      g.fillStyle = hotRow ? "#c73a0a" : "#e6e1d5"; g.fillRect(24, y, 120 + ((r * 53 + kind * 31) % 90), 18);
      g.fillStyle = hotRow ? "#f6dccf" : "#eeeae0"; g.fillRect(300, y, 150 - ((r * 29) % 60), 18);
    }
    const t0 = new T.CanvasTexture(c); t0.colorSpace = T.SRGBColorSpace; t0.anisotropy = 4; return t0;
  };
  const layers = [0, 1, 2].map((i) => {
    const edge = mat(i === 2 ? INK : 0xdcd7cb, { rough: 0.4, coat: 0.6 });
    const top = new T.MeshPhysicalMaterial({ map: tex(i), roughness: 0.35, clearcoat: 0.8 });
    const m = new T.Mesh(new RoundedBoxGeometry(3.2, 0.1, 2.0, 3, 0.04), [edge, edge, top, edge, edge, edge]);
    rig.add(m); return m;
  });
  return {
    update(t) {
      const k = 0.35 + 0.65 * Math.max(hover.v, 0.5 + 0.5 * Math.sin(t * 0.8));
      layers.forEach((m, i) => { m.position.set((i - 1) * 0.18 * k, 0.3 + i * 0.7 * k, (1 - i) * 0.12 * k); m.rotation.y = -0.18 + i * 0.05; });
    },
  };
};

/* Automation and AI: inputs feed an agent core; results come out checked. */
const agent: Build = ({ T, rig, hover, mat, shadow }) => {
  shadow(2.8, 0.2);
  const core = new T.Mesh(new T.IcosahedronGeometry(0.7, 3), mat(INK, { rough: 0.15, metal: 0.5, coat: 1 })); core.position.y = 1.0; rig.add(core);
  const eye = new T.Mesh(new T.SphereGeometry(0.2, 24, 16), mat(EMBER, { emissive: 1.1 })); eye.position.set(0, 1.0, 0.55); rig.add(eye);
  const ring = new T.Mesh(new T.TorusGeometry(1.05, 0.02, 12, 96), mat(EMBER, { emissive: 0.4 })); ring.position.y = 1.0; rig.add(ring);
  const ins = [0, 1, 2].map((i) => new T.Vector3(-2.3, 0.45 + i * 0.6, (i - 1) * 0.9));
  const out = new T.Vector3(2.3, 1.0, 0), c = new T.Vector3(0, 1.0, 0);
  const boxM = mat(PAPER, { rough: 0.3, coat: 1 });
  const inBoxes = ins.map((v) => { const m = new T.Mesh(new RoundedBoxGeometry(0.42, 0.3, 0.42, 3, 0.05), boxM); m.position.copy(v); rig.add(m);
    const w = new T.Mesh(new T.CylinderGeometry(1, 1, 1, 8), mat(STEEL)); link(T, w, v, c, 0.018); rig.add(w); return m; });
  const done = new T.Mesh(new RoundedBoxGeometry(0.6, 0.6, 0.6, 3, 0.1), mat(EMBER, { rough: 0.25, coat: 1 })); done.position.copy(out); rig.add(done);
  const w2 = new T.Mesh(new T.CylinderGeometry(1, 1, 1, 8), mat(EMBER)); link(T, w2, c, out, 0.025); rig.add(w2);
  const chips = ins.map(() => { const m = new T.Mesh(new T.SphereGeometry(0.09, 16, 12), mat(0xffd2c2, { emissive: 1 })); rig.add(m); return m; });
  return {
    update(t) {
      core.rotation.y = t * 0.6; core.rotation.x = t * 0.3; ring.rotation.set(Math.PI / 2 + Math.sin(t) * 0.25, t * 0.7, 0);
      eye.scale.setScalar(1 + hover.v * 0.5 + 0.12 * Math.sin(t * 4));
      chips.forEach((ch, i) => { const u = (t * (0.3 + hover.v * 0.4) + i / 3) % 1; ch.position.lerpVectors(ins[i], c, u); ch.visible = u < 0.98; });
      done.rotation.y = t * 0.8; done.position.y = 1 + Math.sin(t * 1.5) * 0.08;
      inBoxes.forEach((b, i) => { b.rotation.y = Math.sin(t + i) * 0.3; });
    },
  };
};

const SC = {
  map: { build: map, label: "Interactive 3D operating map with a pulse walking the route" },
  tool: { build: tool, label: "Interactive 3D interface layers that spread apart on hover" },
  agent: { build: agent, label: "Interactive 3D diagram: inputs flow into an agent core and out as a finished result" },
};
const DIR: [number, number, number] = [0.7, 0.85, 1.1];

export function ServiceScene({ kind }: { kind: "map" | "tool" | "agent" }) {
  return <Stage build={SC[kind].build} label={SC[kind].label} fit={kind === "tool" ? 2.6 : kind === "map" ? 3.5 : 3.0} dir={DIR} target={[0, 0.7, 0]} spin={0.003} />;
}
