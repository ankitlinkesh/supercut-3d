import { useEffect, useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { story } from "./store";

const FRAMES = ["corporate-manufacturing", "explainer-fintech", "industrial-healthcare", "training-retail", "animation-bank", "beverage-launch"];
const TEX_W = 480 * FRAMES.length;
const TEX_H = 420;

/** Draws a seamless strip of film (sprocket holes plus stills) onto a canvas texture. */
function useFilmTexture() {
  const { canvas, texture } = useMemo(() => {
    const canvas = document.createElement("canvas");
    canvas.width = TEX_W;
    canvas.height = TEX_H;
    const x = canvas.getContext("2d")!;
    x.fillStyle = "#1c1329";
    x.fillRect(0, 0, TEX_W, TEX_H);
    x.globalCompositeOperation = "destination-out";
    for (let i = 0; i < TEX_W; i += 48) {
      x.fillRect(i + 12, 14, 24, 30);
      x.fillRect(i + 12, TEX_H - 44, 24, 30);
    }
    x.globalCompositeOperation = "source-over";
    const texture = new THREE.CanvasTexture(canvas);
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.wrapS = THREE.RepeatWrapping;
    texture.anisotropy = 8;
    return { canvas, texture };
  }, []);

  useEffect(() => {
    const x = canvas.getContext("2d")!;
    FRAMES.forEach((name, i) => {
      const img = new Image();
      img.onload = () => {
        const w = 456, h = 300, s = Math.max(w / img.width, h / img.height);
        x.drawImage(img, (img.width - w / s) / 2, (img.height - h / s) / 2, w / s, h / s, i * 480 + 12, 60, w, h);
        texture.needsUpdate = true;
      };
      img.src = `${import.meta.env.BASE_URL}images/case-studies/${name}.webp`;
    });
    return () => texture.dispose();
  }, [canvas, texture]);

  return texture;
}

/** A ribbon swept along a curve with a gentle twist. */
function ribbonGeometry(curve: THREE.CatmullRomCurve3, width: number, segments = 400) {
  const pos: number[] = [], uv: number[] = [], index: number[] = [];
  const length = curve.getLength();
  const up = new THREE.Vector3(0, 1, 0);
  for (let i = 0; i <= segments; i++) {
    const t = i / segments;
    const p = curve.getPointAt(t);
    const tangent = curve.getTangentAt(t);
    const side = new THREE.Vector3().crossVectors(tangent, up).cross(tangent).normalize();
    side.applyAxisAngle(tangent, Math.sin(t * Math.PI * 2) * 0.55);
    for (const v of [-0.5, 0.5]) {
      const q = p.clone().addScaledVector(side, v * width);
      pos.push(q.x, q.y, q.z);
      uv.push((t * length) / (width * (TEX_W / TEX_H)), v + 0.5);
    }
    if (i < segments) {
      const a = i * 2;
      index.push(a, a + 2, a + 1, a + 1, a + 2, a + 3);
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(index);
  return g;
}

export function FilmStrip() {
  const group = useRef<THREE.Group>(null);
  const map = useFilmTexture();
  const width = useThree((s) => s.size.width);
  const geometry = useMemo(
    () =>
      ribbonGeometry(
        new THREE.CatmullRomCurve3([
          new THREE.Vector3(-13, 0.9, -5), new THREE.Vector3(-6, -0.4, 0), new THREE.Vector3(-1.5, 0.8, -3.5),
          new THREE.Vector3(2.5, 0, 0.8), new THREE.Vector3(7, 1.1, -2), new THREE.Vector3(13, -0.6, -4),
        ]),
        1.7,
      ),
    [],
  );
  useEffect(() => () => geometry.dispose(), [geometry]);

  useFrame((state) => {
    const g = group.current!;
    g.visible = story.active.process;
    if (!g.visible) return;
    map.offset.x = story.process * 1.6 + state.clock.elapsedTime * 0.012;
    g.position.y = (width < 900 ? 1.4 : 0.55) + (story.process - 0.5) * 1.4;
    g.rotation.y = (story.process - 0.5) * 0.5 + state.pointer.x * 0.06;
    g.scale.setScalar(width < 900 ? 0.55 : 0.92);
  });

  return (
    <group ref={group} visible={false}>
      <mesh geometry={geometry}>
        <meshBasicMaterial map={map} side={THREE.DoubleSide} transparent alphaTest={0.05} />
      </mesh>
    </group>
  );
}
