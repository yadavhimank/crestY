"use client";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { Stage } from "@/components/site/Stage";
import type { Build } from "@/components/site/Stage";

const EMBER = 0xc73a0a, INK = 0x1a1a19, STEEL = 0x6f6c64, CREAM = 0xf1efe8;
const ease = (x: number) => x * x * (3 - 2 * x);

/* Dig cycle keyframes: boom, stick, bucket (radians) and swing of the upper structure. */
const KEYS = [
  [0.5, -1.95, -1.0, 0],     // travel pose
  [0.12, -0.95, -0.55, 0],   // reach out
  [-0.2, -0.55, -1.55, 0],   // dig and curl
  [0.55, -1.25, -1.6, 0.2],  // lift
  [0.5, -1.15, -0.15, 1.0],  // swing and dump
  [0.5, -1.95, -1.0, 0],     // back to travel
];
const CYCLE = 11;

const excavator: Build = ({ T, rig, hover, mat, shadow }) => {
  shadow(4.6, 0.3);
  const paint = mat(EMBER, { rough: 0.32, metal: 0.25, coat: 1 });
  const dark = mat(INK, { rough: 0.5, metal: 0.3 });
  const rubber = mat(0x101010, { rough: 0.9 });
  const steel = mat(STEEL, { rough: 0.38, metal: 0.8 });
  const chrome = mat(0xd9d9d6, { rough: 0.12, metal: 1 });
  const cream = mat(CREAM, { rough: 0.3, metal: 0.05, coat: 1 });
  const glass = mat(0x25343b, { rough: 0.05, metal: 0.9 });
  glass.transparent = true; glass.opacity = 0.62;

  const rb = (w: number, h: number, d: number, r: number, m: import("three").Material, x = 0, y = 0, z = 0) => {
    const o = new T.Mesh(new RoundedBoxGeometry(w, h, d, 4, r), m); o.position.set(x, y, z); return o;
  };
  const cyl = (rad: number, len: number, m: import("three").Material, axis: "x" | "y" | "z" = "y") => {
    const o = new T.Mesh(new T.CylinderGeometry(rad, rad, len, 28), m);
    if (axis === "x") o.rotation.z = Math.PI / 2;
    if (axis === "z") o.rotation.x = Math.PI / 2;
    return o;
  };
  /** a bar between two 2D points in a plane, thickness th, depth across Z */
  const bar = (ax: number, ay: number, bx: number, by: number, th: number, depth: number, m: import("three").Material) => {
    const len = Math.hypot(bx - ax, by - ay);
    const o = rb(len + th * 0.4, th, depth, Math.min(th, depth) * 0.3, m, (ax + bx) / 2, (ay + by) / 2, 0);
    o.rotation.z = Math.atan2(by - ay, bx - ax);
    return o;
  };

  /* ground */
  const ground = new T.Mesh(new T.CylinderGeometry(4.5, 4.5, 0.1, 72), mat(0xe6e1d5, { rough: 0.9 }));
  ground.position.y = -0.05; rig.add(ground);
  const ringG = new T.Mesh(new T.TorusGeometry(4.2, 0.012, 8, 120), mat(0xbdb7a8, { rough: 0.8 }));
  ringG.rotation.x = Math.PI / 2; ringG.position.y = 0.002; rig.add(ringG);

  /* undercarriage: stadium-shaped tracks with lugs, sprocket, idler, road wheels */
  const under = new T.Group(); rig.add(under);
  const TL = 3.5, TH = 0.82, TW = 0.66, TR = TH / 2, TY = TH / 2;
  const stadium = new T.Shape();
  const hx = TL / 2 - TR;
  stadium.moveTo(-hx, -TR); stadium.lineTo(hx, -TR); stadium.absarc(hx, 0, TR, -Math.PI / 2, Math.PI / 2, false);
  stadium.lineTo(-hx, TR); stadium.absarc(-hx, 0, TR, Math.PI / 2, (3 * Math.PI) / 2, false);
  const trackGeo = new T.ExtrudeGeometry(stadium, { depth: TW, bevelEnabled: true, bevelSize: 0.03, bevelThickness: 0.03, bevelSegments: 2, curveSegments: 24 });
  trackGeo.translate(0, 0, -TW / 2);
  const per = 2 * (2 * hx) + 2 * Math.PI * TR, LUGS = 64;
  const lugGeo = new T.BoxGeometry(0.13, 0.075, TW + 0.05);
  for (const side of [-1, 1]) {
    const z = side * 1.0;
    const tr = new T.Mesh(trackGeo, rubber); tr.position.set(0, TY, z); under.add(tr);
    const lugs = new T.InstancedMesh(lugGeo, dark, LUGS);
    const dummy = new T.Object3D();
    for (let i = 0; i < LUGS; i++) {
      let d = (i / LUGS) * per, x = 0, y = 0, a = 0;
      if (d < 2 * hx) { x = -hx + d; y = -TR - 0.035; a = 0; }
      else if ((d -= 2 * hx) < Math.PI * TR) { const th = -Math.PI / 2 + d / TR; x = hx + Math.cos(th) * (TR + 0.035); y = Math.sin(th) * (TR + 0.035); a = th + Math.PI / 2; }
      else if ((d -= Math.PI * TR) < 2 * hx) { x = hx - d; y = TR + 0.035; a = Math.PI; }
      else { d -= 2 * hx; const th = Math.PI / 2 + d / TR; x = -hx + Math.cos(th) * (TR + 0.035); y = Math.sin(th) * (TR + 0.035); a = th + Math.PI / 2; }
      dummy.position.set(x, TY + y, z); dummy.rotation.set(0, 0, a); dummy.updateMatrix(); lugs.setMatrixAt(i, dummy.matrix);
    }
    under.add(lugs);
    const zf = z + side * (TW / 2 + 0.02);
    for (const [wx, wr] of [[-hx, 0.3], [hx, 0.32]] as [number, number][]) {
      const w = cyl(wr, 0.07, steel, "z"); w.position.set(wx, TY, zf); under.add(w);
      const hub = cyl(wr * 0.4, 0.1, chrome, "z"); hub.position.set(wx, TY, zf + side * 0.02); under.add(hub);
    }
    for (let k = 0; k < 4; k++) { const w = cyl(0.14, 0.07, steel, "z"); w.position.set(-hx + 0.55 + k * 0.62, TY - 0.2, zf); under.add(w); }
    for (let k = 0; k < 2; k++) { const w = cyl(0.08, 0.07, steel, "z"); w.position.set(-0.5 + k * 1.0, TY + 0.36, zf); under.add(w); }
    under.add(rb(2.6, 0.06, TW + 0.06, 0.03, steel, 0, TH + 0.01, z));
  }
  under.add(rb(2.7, 0.36, 1.6, 0.08, dark, 0, 0.85, 0));
  const ringS = cyl(0.86, 0.14, steel); ringS.position.y = 1.08; under.add(ringS);

  /* upper structure on the slew ring */
  const upper = new T.Group(); upper.position.y = 1.15; rig.add(upper);
  upper.add(rb(3.1, 0.24, 1.8, 0.07, dark, -0.15, 0.12, 0));
  upper.add(rb(1.65, 0.78, 1.7, 0.16, paint, -1.0, 0.63, 0));            // engine cover
  upper.add(rb(0.62, 0.74, 1.7, 0.14, dark, -1.98, 0.55, 0));            // counterweight
  upper.add(rb(1.15, 0.44, 0.5, 0.1, paint, 0.32, 0.46, 0.62));          // tool box
  for (let i = 0; i < 4; i++) upper.add(rb(0.04, 0.5, 0.05, 0.01, dark, -1.4 + i * 0.28, 0.68, 0.87)); // vents
  const exhaust = cyl(0.05, 0.55, steel); exhaust.position.set(-0.45, 1.25, 0.55); upper.add(exhaust);
  const cab = new T.Group(); cab.position.set(0.42, 0, -0.56); upper.add(cab);
  cab.add(rb(1.05, 1.18, 0.76, 0.14, cream, 0, 0.83, 0));
  cab.add(rb(1.16, 0.07, 0.86, 0.03, dark, 0, 1.46, 0));
  cab.add(rb(0.03, 0.72, 0.56, 0.01, glass, 0.53, 0.92, 0));
  cab.add(rb(0.74, 0.6, 0.03, 0.01, glass, 0.02, 0.95, -0.39));
  cab.add(rb(0.74, 0.6, 0.03, 0.01, glass, 0.02, 0.95, 0.39));
  const beacon = new T.Mesh(new T.SphereGeometry(0.06, 16, 12), mat(0xffb020, { emissive: 1.2 })); beacon.position.set(-0.35, 1.54, 0); cab.add(beacon);
  upper.add(rb(0.62, 0.62, 0.54, 0.09, paint, 1.0, 0.5, 0));            // boom foot

  /* boom -> stick -> bucket; every link and joint lives in its own pivot group */
  const boomP = new T.Group(); boomP.position.set(1.08, 0.64, 0); upper.add(boomP);
  const P1: [number, number] = [1.95, 1.2], P2: [number, number] = [3.9, 0.78];
  boomP.add(bar(0, 0, P1[0], P1[1], 0.42, 0.42, paint));
  boomP.add(bar(P1[0], P1[1], P2[0], P2[1], 0.32, 0.38, paint));
  for (const [x, y, rad] of [[0, 0, 0.19], [P1[0], P1[1], 0.2]] as [number, number, number][]) {
    const pin = cyl(rad, 0.5, steel, "z"); pin.position.set(x, y, 0); boomP.add(pin);
    const cap = cyl(rad * 0.45, 0.54, chrome, "z"); cap.position.set(x, y, 0); boomP.add(cap);
  }
  const stickP = new T.Group(); stickP.position.set(P2[0], P2[1], 0); boomP.add(stickP);
  const SL = 2.25;
  stickP.add(bar(0, 0, SL, 0, 0.3, 0.32, dark));
  stickP.add(bar(0, 0, 0.7, 0.12, 0.42, 0.32, dark));
  stickP.add(cyl(0.17, 0.46, steel, "z"));
  { const pin2 = cyl(0.15, 0.42, steel, "z"); pin2.position.set(SL, 0, 0); stickP.add(pin2); }
  const bucketP = new T.Group(); bucketP.position.set(SL, 0, 0); stickP.add(bucketP);
  const prof = new T.Shape();
  prof.moveTo(-0.14, 0.2); prof.lineTo(0.3, 0.26); prof.quadraticCurveTo(0.95, 0.0, 1.0, -0.55);
  prof.lineTo(0.66, -0.66); prof.quadraticCurveTo(0.32, -0.62, -0.04, -0.26); prof.closePath();
  const bg = new T.ExtrudeGeometry(prof, { depth: 0.84, bevelEnabled: true, bevelSize: 0.03, bevelThickness: 0.03, bevelSegments: 2 });
  bg.translate(0, 0, -0.42);
  bucketP.add(new T.Mesh(bg, steel));
  for (let k = 0; k < 4; k++) { const tooth = rb(0.2, 0.09, 0.1, 0.02, chrome, 0.92, -0.63, -0.3 + k * 0.2); tooth.rotation.z = -0.35; bucketP.add(tooth); }
  const tip = new T.Object3D(); tip.position.set(1.02, -0.66, 0); bucketP.add(tip);

  /* hydraulic cylinders: two anchors each, re-aimed every frame so they can never separate */
  const anchor = (parent: import("three").Object3D, x: number, y: number, z = 0) => { const a = new T.Object3D(); a.position.set(x, y, z); parent.add(a); return a; };
  const cylinder = (a: import("three").Object3D, b: import("three").Object3D, rad: number) => {
    const g = new T.Group();
    const barrel = new T.Mesh(new T.CylinderGeometry(1, 1, 1, 20), dark);
    const rod = new T.Mesh(new T.CylinderGeometry(1, 1, 1, 16), chrome);
    g.add(barrel, rod); rig.add(g);
    const pa = new T.Vector3(), pb = new T.Vector3(), d = new T.Vector3(), up = new T.Vector3(0, 1, 0);
    return () => {
      a.getWorldPosition(pa); b.getWorldPosition(pb); rig.worldToLocal(pa); rig.worldToLocal(pb);
      d.subVectors(pb, pa);
      const L = d.length();
      g.position.copy(pa);
      g.quaternion.setFromUnitVectors(up, d.divideScalar(L || 1));
      barrel.scale.set(rad, L * 0.56, rad); barrel.position.y = L * 0.28;
      rod.scale.set(rad * 0.55, L * 0.56, rad * 0.55); rod.position.y = L * 0.72;
    };
  };
  const aim = [
    ...[-0.3, 0.3].map((z) => cylinder(anchor(upper, 0.52, 0.5, z), anchor(boomP, 0.95, 0.3, z), 0.075)),
    cylinder(anchor(boomP, 0.85, 0.9), anchor(stickP, 0.28, 0.3), 0.08),
    cylinder(anchor(stickP, 1.0, 0.22), anchor(bucketP, -0.02, 0.2), 0.065),
  ];

  const pose = (t: number) => {
    const u = ((t % CYCLE) / CYCLE) * (KEYS.length - 1), i = Math.min(Math.floor(u), KEYS.length - 2), f = ease(u - i);
    return KEYS[i].map((v, k) => v + (KEYS[i + 1][k] - v) * f);
  };
  const tmp = new T.Vector3();
  return {
    update(t) {
      const [bo, st, bu, sw] = pose(t * (1 + hover.v * 0.9));
      upper.rotation.y = sw;
      boomP.rotation.z = bo; stickP.rotation.z = st; bucketP.rotation.z = bu;
      for (let n = 0; n < 6; n++) { // keep the teeth above the ground for any pose
        rig.updateMatrixWorld(true);
        tip.getWorldPosition(tmp); rig.worldToLocal(tmp);
        const deficit = 0.1 - tmp.y;
        if (deficit <= 0) break;
        boomP.rotation.z += deficit / 3.2;
      }
      rig.updateMatrixWorld(true);
      aim.forEach((f) => f());
      (beacon.material as import("three").MeshPhysicalMaterial).emissiveIntensity = 0.4 + 0.8 * (0.5 + 0.5 * Math.sin(t * 5));
    },
  };
};

const DIR: [number, number, number] = [1, 0.5, 1.15];
const TGT: [number, number, number] = [0.5, 1.0, 0];

export function EquipmentScene() {
  return (
    <div style={{ position: "relative", width: "100%", height: "100%", minHeight: 220 }}>
      <Stage build={excavator} label="An interactive 3D excavator: drag to turn it, hover to speed up its dig cycle" fit={4.5} dir={DIR} target={TGT} still={2.2} spin={0.0018} />
      <div style={{ position: "absolute", left: 10, bottom: 10, display: "flex", gap: 6, flexWrap: "wrap", pointerEvents: "none" }}>
        {[["Available now", "#256B47", "#DCEFE4"], ["On rent", "#A62E06", "#F6DCCF"], ["Under maintenance", "#7A5612", "#F4E7C8"]].map(([t, c, b]) => (
          <span key={t} style={{ fontSize: 11, fontWeight: 600, color: c, background: b, borderRadius: 999, padding: "3px 10px" }}>{t}</span>
        ))}
      </div>
    </div>
  );
}
