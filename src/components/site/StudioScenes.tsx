"use client";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { Stage } from "@/components/site/Stage";
import type { Build } from "@/components/site/Stage";

const EMBER = 0xc73a0a, INK = 0x1a1a19, PAPER = 0xfbf9f4;
const ease = (x: number) => { const c = Math.max(0, Math.min(1, x)); return c * c * (3 - 2 * c); };

/* About: ten towers, one per live system, rising in the order they shipped. */
const skyline: Build = ({ T, rig, hover, reduce, mat, shadow }) => {
  shadow(3.6, 0.25);
  const plate = new T.Mesh(new T.CylinderGeometry(3.2, 3.3, 0.14, 72), mat(0xeae6dc, { rough: 0.8 }));
  plate.position.y = -0.07; rig.add(plate);
  const ring = new T.Mesh(new T.TorusGeometry(2.95, 0.012, 8, 120), mat(EMBER, { emissive: 0.5 }));
  ring.rotation.x = Math.PI / 2; ring.position.y = 0.005; rig.add(ring);
  const H = [1.0, 1.5, 1.1, 1.9, 1.3, 1.7, 2.2, 1.4, 2.0, 2.6];
  const dark = mat(INK, { rough: 0.22, metal: 0.55, coat: 1 }), hot = mat(EMBER, { rough: 0.25, coat: 1 }), glass = mat(PAPER, { rough: 0.2, coat: 1 });
  const towers = H.map((h, i) => {
    const a = (i / 10) * Math.PI * 2, r = i === 9 ? 0 : 2.05;
    const g = new T.Group(); g.position.set(Math.cos(a) * r, 0, Math.sin(a) * r);
    const body = new T.Mesh(new RoundedBoxGeometry(0.62, 1, 0.62, 3, 0.06), i > 6 ? hot : i % 3 === 0 ? glass : dark);
    const cap = new T.Mesh(new RoundedBoxGeometry(0.7, 0.07, 0.7, 2, 0.03), i > 6 ? dark : hot);
    g.add(body, cap); rig.add(g);
    return { g, body, cap, h };
  });
  return {
    update(t) {
      towers.forEach((tw, i) => {
        const rise = reduce ? 1 : ease((t - 0.2 - i * 0.18) / 0.9);
        const h = Math.max(0.001, tw.h * rise * (1 + 0.08 * hover.v * Math.sin(t * 3 - i)));
        tw.body.scale.y = h; tw.body.position.y = h / 2;
        tw.cap.position.y = h + 0.035; tw.cap.visible = rise > 0.02;
      });
    },
  };
};

/* Contact: an envelope opens and lifts the letter out. */
const envelope: Build = ({ T, rig, hover, mat, shadow, label }) => {
  shadow(2.4, 0.22);
  const paper = mat(0xf4efe3, { rough: 0.7, coat: 0.15 });
  const body = new T.Mesh(new RoundedBoxGeometry(2.7, 1.7, 0.1, 3, 0.03), paper);
  body.position.y = 1.0; rig.add(body);
  const stamp = label("GURUGRAM · IN", "#a62e06"); stamp.scale.set(1.9, 0.475, 1); stamp.position.set(0.45, -0.4, 0.07); body.add(stamp);
  const tex = (() => {
    const c = document.createElement("canvas"); c.width = 512; c.height = 340;
    const g = c.getContext("2d")!; g.fillStyle = "#fff"; g.fillRect(0, 0, 512, 340);
    g.fillStyle = "#161616"; g.fillRect(36, 40, 190, 20);
    g.fillStyle = "#c73a0a"; g.fillRect(36, 84, 120, 12);
    g.fillStyle = "#d8d3c6"; for (let i = 0; i < 6; i++) g.fillRect(36, 130 + i * 32, 440 - (i % 3) * 70, 10);
    const t0 = new T.CanvasTexture(c); t0.colorSpace = T.SRGBColorSpace; return t0;
  })();
  const letterEdge = mat(0xffffff, { rough: 0.8 });
  const letter = new T.Mesh(new RoundedBoxGeometry(2.4, 1.55, 0.02, 2, 0.01), [letterEdge, letterEdge, letterEdge, letterEdge, new T.MeshStandardMaterial({ map: tex, roughness: 0.8 }), letterEdge]);
  letter.position.set(0, 1.0, 0.02); rig.add(letter);
  const shape = new T.Shape(); shape.moveTo(-1.35, 0); shape.lineTo(1.35, 0); shape.lineTo(0, -0.95); shape.closePath();
  const hinge = new T.Group(); hinge.position.set(0, 1.85, 0.06); rig.add(hinge);
  const flap = new T.Mesh(new T.ExtrudeGeometry(shape, { depth: 0.03, bevelEnabled: false }), mat(0xe9e2d2, { rough: 0.7 }));
  hinge.add(flap);
  const seal = new T.Mesh(new T.CylinderGeometry(0.17, 0.17, 0.05, 32), mat(EMBER, { rough: 0.3, coat: 1 }));
  seal.rotation.x = Math.PI / 2; seal.position.set(0, -0.8, 0.06); hinge.add(seal);
  return {
    update(t) {
      const auto = ease(Math.sin(t * 0.7) * 1.6 + 0.35);
      const o = Math.max(auto, hover.v);
      hinge.rotation.x = -o * 2.9;
      hinge.position.z = 0.06 + (o > 0.5 ? -0.02 : 0);
      letter.position.y = 1.0 + ease((o - 0.35) / 0.65) * 1.0;
      letter.rotation.z = Math.sin(t * 0.9) * 0.03 * o;
      seal.visible = o < 0.4;
      body.position.y = 1.0 + Math.sin(t * 1.1) * 0.04; 
    },
  };
};

const DIRA: [number, number, number] = [0.8, 0.75, 1.15];
const DIRE: [number, number, number] = [0.25, 0.3, 1];
export function SkylineScene() {
  return <Stage build={skyline} label="Interactive 3D skyline: ten towers, one for each system we have shipped" fit={3.3} dir={DIRA} target={[0, 0.9, 0]} spin={0.003} still={6} />;
}
export function EnvelopeScene() {
  return <Stage build={envelope} label="An interactive 3D envelope that opens and lifts a letter out" fit={1.95} dir={DIRE} target={[0, 1.55, 0]} spin={0} still={4} />;
}
