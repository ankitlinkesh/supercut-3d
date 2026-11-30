import { useEffect, useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { story, range } from "./store";

const LIME = "#BED817";
const CORAL = "#F9486B";

/** Hollow ring along the Z axis with chamfered edges, so highlights catch every step. */
function ringGeometry(outer: number, inner: number, depth: number, bevel: number) {
  const h = depth / 2;
  const profile = [
    [inner, -h + bevel], [inner + bevel, -h], [outer - bevel, -h], [outer, -h + bevel],
    [outer, h - bevel], [outer - bevel, h], [inner + bevel, h], [inner, h - bevel], [inner, -h + bevel],
  ].map(([x, y]) => new THREE.Vector2(x, y));
  const lathe = new THREE.LatheGeometry(profile, 128);
  lathe.rotateX(Math.PI / 2);
  // Smooth around the barrel, hard between profile segments.
  const flat = lathe.toNonIndexed();
  lathe.dispose();
  const pos = flat.getAttribute("position");
  const normal = flat.getAttribute("normal");
  const a = new THREE.Vector3(), b = new THREE.Vector3(), c = new THREE.Vector3(), n = new THREE.Vector3();
  const v = new THREE.Vector3();
  for (let i = 0; i < pos.count; i += 3) {
    a.fromBufferAttribute(pos, i);
    b.fromBufferAttribute(pos, i + 1);
    c.fromBufferAttribute(pos, i + 2);
    n.subVectors(c, b).cross(v.subVectors(a, b)).normalize();
    if (n.lengthSq() === 0) continue;
    const radial = Math.hypot(n.x, n.y);
    for (let j = 0; j < 3; j++) {
      v.fromBufferAttribute(pos, i + j);
      const len = Math.hypot(v.x, v.y) || 1;
      const sign = Math.sign(n.x * v.x + n.y * v.y) || 1;
      normal.setXYZ(i + j, (sign * radial * v.x) / len, (sign * radial * v.y) / len, n.z);
    }
  }
  return flat;
}

/** Biconvex glass element along the Z axis. */
function glassGeometry(radius: number, front: number, back: number) {
  const pts: THREE.Vector2[] = [];
  const n = 24;
  for (let i = 0; i <= n; i++) {
    const r = (i / n) * radius;
    pts.push(new THREE.Vector2(r, -back * (1 - (r / radius) ** 2) - 0.02));
  }
  for (let i = n; i >= 0; i--) {
    const r = (i / n) * radius;
    pts.push(new THREE.Vector2(r, front * (1 - (r / radius) ** 2) + 0.02));
  }
  const g = new THREE.LatheGeometry(pts, 96);
  g.rotateX(Math.PI / 2);
  return g;
}

function engravingTexture(text: string) {
  const c = document.createElement("canvas");
  c.width = 4096;
  c.height = 128;
  const x = c.getContext("2d")!;
  x.font = "600 62px 'Geist Mono', ui-monospace, monospace";
  x.textBaseline = "middle";
  x.fillStyle = "#f4f2ea";
  const w = x.measureText(`${text}      `).width;
  const count = Math.max(1, Math.floor(c.width / w));
  for (let i = 0; i < count; i++) x.fillText(text, (i * c.width) / count, 66);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}

function Ring({ outer, inner, depth, z = 0, color = "#1b1920", rough = 0.34, metal = 0.9 }: {
  outer: number; inner: number; depth: number; z?: number; color?: string; rough?: number; metal?: number;
}) {
  const geo = useMemo(() => ringGeometry(outer, inner, depth, Math.min(0.035, depth / 4)), [outer, inner, depth]);
  useEffect(() => () => geo.dispose(), [geo]);
  return (
    <mesh geometry={geo} position-z={z}>
      <meshStandardMaterial color={color} roughness={rough} metalness={metal} />
    </mesh>
  );
}

/** Knurled grip: one instanced ridge repeated around the barrel. */
function Knurl({ radius, depth, count, z = 0 }: { radius: number; depth: number; count: number; z?: number }) {
  const ref = useRef<THREE.InstancedMesh>(null);
  useEffect(() => {
    const mesh = ref.current!;
    const o = new THREE.Object3D();
    for (let i = 0; i < count; i++) {
      const a = (i / count) * Math.PI * 2;
      o.position.set(Math.cos(a) * radius, Math.sin(a) * radius, 0);
      o.rotation.z = a;
      o.updateMatrix();
      mesh.setMatrixAt(i, o.matrix);
    }
    mesh.instanceMatrix.needsUpdate = true;
  }, [radius, count]);
  return (
    <instancedMesh ref={ref} args={[undefined, undefined, count]} position-z={z}>
      <boxGeometry args={[0.07, ((Math.PI * 2 * radius) / count) * 0.55, depth]} />
      <meshStandardMaterial color="#121116" roughness={0.55} metalness={0.7} />
    </instancedMesh>
  );
}

function Engraving({ radius, height, text, z = 0 }: { radius: number; height: number; text: string; z?: number }) {
  const map = useMemo(() => engravingTexture(text), [text]);
  useEffect(() => () => map.dispose(), [map]);
  return (
    <mesh rotation-x={Math.PI / 2} position-z={z}>
      <cylinderGeometry args={[radius, radius, height, 128, 1, true]} />
      <meshBasicMaterial map={map} transparent depthWrite={false} toneMapped={false} />
    </mesh>
  );
}

function Glass({ radius, front, back, tint }: { radius: number; front: number; back: number; tint: string }) {
  const geo = useMemo(() => glassGeometry(radius, front, back), [radius, front, back]);
  useEffect(() => () => geo.dispose(), [geo]);
  return (
    <mesh geometry={geo} renderOrder={2}>
      <meshPhysicalMaterial
        color={tint} metalness={0.25} roughness={0.04} transparent opacity={0.2} depthWrite={false}
        clearcoat={1} clearcoatRoughness={0.03} iridescence={1} iridescenceIOR={1.7}
        iridescenceThicknessMinimum={180} iridescenceThicknessMaximum={520} envMapIntensity={2.2}
      />
    </mesh>
  );
}

const BLADES = 9;

function Iris({ open }: { open: { current: number } }) {
  const blades = useRef<(THREE.Group | null)[]>([]);
  const shape = useMemo(() => {
    const s = new THREE.Shape();
    s.moveTo(0, 0);
    s.quadraticCurveTo(0.65, 0.28, 1.3, 0.04);
    s.quadraticCurveTo(1.05, 0.78, 0.2, 0.72);
    s.quadraticCurveTo(-0.08, 0.35, 0, 0);
    return s;
  }, []);
  useFrame(() => {
    // Each blade pivots on its outer pin, swinging the aperture open or closed.
    const swing = 2.05 + open.current * 0.62;
    blades.current.forEach((b) => b && (b.rotation.z = swing));
  });
  return (
    <group>
      {Array.from({ length: BLADES }, (_, i) => {
        const a = (i / BLADES) * Math.PI * 2;
        return (
          <group key={i} position={[Math.cos(a) * 1.18, Math.sin(a) * 1.18, i * 0.006]} rotation-z={a}>
            <group ref={(g) => { blades.current[i] = g; }}>
              <mesh>
                <shapeGeometry args={[shape, 16]} />
                <meshStandardMaterial color="#26232e" roughness={0.3} metalness={0.95} side={THREE.DoubleSide} />
              </mesh>
            </group>
          </group>
        );
      })}
    </group>
  );
}

/** Assembled and exploded position of each group along the optical axis. */
const AXIS: [number, number][] = [
  [1.55, 4.9], // hood
  [1.0, 3.5], // front element
  [0.42, 2.0], // focus ring
  [0.1, 0.55], // element two
  [-0.2, -0.55], // iris
  [-0.55, -2.0], // aperture ring
  [-1.05, -3.45], // rear element
  [-1.5, -4.6], // mount
];

export function Lens() {
  const root = useRef<THREE.Group>(null);
  const spin = useRef<THREE.Group>(null);
  const parts = useRef<(THREE.Group | null)[]>([]);
  const aperture = useRef(0.55);
  const size = useThree((s) => s.size);

  useFrame((state, dt) => {
    const g = root.current!;
    const inHero = story.active.hero;
    const inOffer = story.active.offer && !inHero;
    g.visible = inHero || inOffer;
    if (!g.visible) return;

    const narrow = size.width < 900;
    const t = state.clock.elapsedTime;
    const px = state.pointer.x, py = state.pointer.y;
    const p = inHero ? story.hero : 0;
    const explode = inOffer ? 0.45 * (1 - range(story.offer, 0.15, 0.55)) : range(p, 0.14, 0.46);
    const side = range(p, 0.1, 0.44);
    const dive = range(p, 0.72, 0.99);
    const align = range(p, 0.69, 0.82); // square up to the barrel before flying in

    // Hero pose beside the headline, then side-on exploded view, then straight down the barrel.
    const lerp = THREE.MathUtils.lerp;
    let x = lerp(lerp(narrow ? 0 : 2.55, 0, side), 0, dive);
    let y = lerp(lerp(narrow ? 1.5 : -0.15, narrow ? 0.4 : -0.35, side), 0, align);
    let ry = lerp(lerp(-0.62, -1.28, side), 0, align);
    let rx = lerp(lerp(0.2, 0.1, side), 0, align);
    let scale = lerp(narrow ? lerp(0.46, 0.36, side) : lerp(1, 0.72, side), 1.25, dive);

    if (inOffer) {
      x = narrow ? 0 : 3.1;
      y = narrow ? 1.7 : 0;
      ry = -1.1 + story.offer * 1.3;
      rx = 0.18;
      scale = narrow ? 0.42 : 0.78;
    }

    const k = 1 - Math.exp(-dt * 9);
    const calm = 1 - align;
    g.position.x += (x - g.position.x) * k;
    g.position.y += (y + Math.sin(t * 0.8) * 0.05 * calm - g.position.y) * k;
    g.position.z += (dive * 6.6 - g.position.z) * k;
    g.rotation.y += (ry + px * 0.22 * calm - g.rotation.y) * k;
    g.rotation.x += (rx - py * 0.14 * calm - g.rotation.x) * k;
    g.scale.setScalar(g.scale.x + (scale - g.scale.x) * k);

    parts.current.forEach((part, i) => {
      if (part) part.position.z = lerp(AXIS[i][0], AXIS[i][1], explode) * (1 + dive * 0.35);
    });
    spin.current!.rotation.z = p * Math.PI * 1.4 + Math.sin(t * 0.25) * 0.08;
    aperture.current = lerp(0.45 + Math.sin(t * 0.9) * 0.12, 1, Math.max(dive, explode * 0.6));
  });

  const part = (i: number) => (g: THREE.Group | null) => { parts.current[i] = g; };

  return (
    <group ref={root} position={[2.55, -0.15, 0]} rotation={[0.2, -0.62, 0]}>
      <group ref={part(0)} position-z={AXIS[0][0]}>
        <Ring outer={1.78} inner={1.58} depth={0.55} />
        <Ring outer={1.8} inner={1.7} depth={0.06} z={0.3} color="#4a4655" rough={0.22} />
        <Ring outer={1.6} inner={1.5} depth={0.1} z={0.12} color="#0c0b10" rough={0.7} />
        <Engraving radius={1.787} height={0.17} text="SUPERCUT STUDIOS  CINE PRIME  50mm T1.4" />
      </group>
      <group ref={part(1)} position-z={AXIS[1][0]}>
        <Ring outer={1.62} inner={1.36} depth={0.34} />
        <Ring outer={1.4} inner={1.3} depth={0.12} z={0.18} color={LIME} rough={0.28} metal={0.55} />
        <Glass radius={1.34} front={0.34} back={0.1} tint="#8f7bd6" />
      </group>
      <group ref={part(2)} position-z={AXIS[2][0]}>
        <group ref={spin}>
          <Ring outer={1.72} inner={1.38} depth={0.82} />
          <Knurl radius={1.735} depth={0.5} count={120} z={-0.1} />
          <Engraving radius={1.727} height={0.15} text="0.45  0.6  0.8  1  1.5  2  3  5  ∞  m" z={0.29} />
        </group>
      </group>
      <group ref={part(3)} position-z={AXIS[3][0]}>
        <Ring outer={1.45} inner={1.14} depth={0.18} color="#6d6878" rough={0.22} />
        <Glass radius={1.14} front={0.22} back={0.18} tint="#6fd6c2" />
      </group>
      <group ref={part(4)} position-z={AXIS[4][0]}>
        <Ring outer={1.58} inner={1.24} depth={0.16} />
        <Iris open={aperture} />
      </group>
      <group ref={part(5)} position-z={AXIS[5][0]}>
        <Ring outer={1.68} inner={1.3} depth={0.42} />
        <Ring outer={1.7} inner={1.6} depth={0.07} z={0.14} color={CORAL} rough={0.3} metal={0.6} />
        <Knurl radius={1.69} depth={0.16} count={64} z={-0.08} />
        <Glass radius={1.3} front={0.12} back={0.26} tint="#d6a46f" />
      </group>
      <group ref={part(6)} position-z={AXIS[6][0]}>
        <Ring outer={1.4} inner={1.0} depth={0.42} color="#5c5866" rough={0.25} />
        <Glass radius={1.0} front={0.2} back={0.28} tint="#7ba2e8" />
        <Engraving radius={1.407} height={0.14} text="MULTI-COATED  ·  Ø95  ·  MADE FOR STORIES" />
      </group>
      <group ref={part(7)} position-z={AXIS[7][0]}>
        <Ring outer={1.25} inner={0.95} depth={0.3} color="#b9b6c2" rough={0.2} metal={1} />
        <Ring outer={1.05} inner={0.9} depth={0.2} z={-0.22} color="#77737f" rough={0.35} />
        <mesh position={[0, 1.27, 0]}>
          <sphereGeometry args={[0.075, 20, 20]} />
          <meshBasicMaterial color={CORAL} toneMapped={false} />
        </mesh>
      </group>
    </group>
  );
}
