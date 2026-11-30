import { useEffect, useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { useTexture } from "@react-three/drei";
import * as THREE from "three";
import { story } from "./store";
import { services, serviceImageUrl } from "./services-data";

const vertex = /* glsl */ `
  uniform float uVelocity;
  uniform float uTime;
  varying vec2 vUv;
  void main() {
    vUv = uv;
    vec3 p = position;
    p.z -= pow(p.x / 3.0, 2.0) * 0.55;             // permanent screen curve
    p.z += sin(uv.y * 3.14159) * uVelocity * 0.9;  // bends with scroll speed
    p.y += sin(uv.x * 6.0 + uTime) * 0.012;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
  }
`;

const fragment = /* glsl */ `
  uniform sampler2D uMap;
  uniform float uAspect;
  uniform float uVelocity;
  uniform float uFocus;
  uniform float uOpacity;
  uniform float uTime;
  varying vec2 vUv;
  float box(vec2 p, vec2 b, float r) {
    vec2 q = abs(p) - b + r;
    return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
  }
  void main() {
    const float plane = 1.6;
    vec2 uv = vUv - 0.5;
    if (uAspect > plane) uv.x *= plane / uAspect; else uv.y *= uAspect / plane;
    uv = uv * (0.94 - 0.04 * uFocus) + 0.5;
    float shift = abs(uVelocity) * 0.02 + (1.0 - uFocus) * 0.004;
    vec3 col = vec3(texture2D(uMap, uv + vec2(shift, 0.0)).r, texture2D(uMap, uv).g, texture2D(uMap, uv - vec2(shift, 0.0)).b);
    float grey = dot(col, vec3(0.299, 0.587, 0.114));
    vec3 duotone = mix(vec3(0.015, 0.006, 0.03), vec3(0.34, 0.27, 0.55), grey);
    col = mix(duotone, col, uFocus);
    col *= 0.96 + 0.04 * sin(vUv.y * 520.0 + uTime * 2.0);
    float d = box((vUv - 0.5) * vec2(plane, 1.0), vec2(plane, 1.0) * 0.5, 0.035);
    float alpha = (1.0 - smoothstep(-0.004, 0.0, d)) * uOpacity;
    col = mix(col, vec3(0.515, 0.686, 0.009), smoothstep(-0.012, -0.008, d) * uFocus);
    gl_FragColor = vec4(col, alpha);
    #include <colorspace_fragment>
  }
`;

export function Screens() {
  const group = useRef<THREE.Group>(null);
  const meshes = useRef<(THREE.Mesh | null)[]>([]);
  const size = useThree((s) => s.size);
  const maps = useTexture(services.map((s) => serviceImageUrl(s.image)));

  const materials = useMemo(
    () =>
      maps.map((map) => {
        map.colorSpace = THREE.SRGBColorSpace;
        const img = map.image as HTMLImageElement;
        return new THREE.ShaderMaterial({
          vertexShader: vertex,
          fragmentShader: fragment,
          transparent: true,
          depthWrite: false,
          uniforms: {
            uMap: { value: map }, uAspect: { value: img.width / img.height }, uVelocity: { value: 0 },
            uFocus: { value: 0 }, uOpacity: { value: 0 }, uTime: { value: 0 },
          },
        });
      }),
    [maps],
  );
  useEffect(() => () => materials.forEach((m) => m.dispose()), [materials]);

  const current = useRef(0);
  useFrame((state, dt) => {
    const g = group.current!;
    g.visible = story.active.services && !story.active.hero;
    if (!g.visible) return;
    current.current += (story.service - current.current) * (1 - Math.exp(-dt * 7));

    const narrow = size.width < 900;
    const viewW = state.viewport.width;
    g.position.set(narrow ? 0 : viewW * 0.23, narrow ? 1.45 : -0.2, 0);
    g.scale.setScalar(narrow ? Math.min(0.75, viewW / 6.2) : Math.min(1, viewW / 11.8));
    g.rotation.y += ((narrow ? 0 : -0.18) + state.pointer.x * 0.08 - g.rotation.y) * 0.06;
    g.rotation.x += (-state.pointer.y * 0.05 - g.rotation.x) * 0.06;

    const R = 6.2;
    meshes.current.forEach((mesh, i) => {
      if (!mesh) return;
      const d = i - current.current;
      const a = d * 0.72;
      // Reel: neighbouring screens sit above and below on a cylinder.
      mesh.position.set(Math.abs(d) * 0.35, -Math.sin(a) * R * 0.82, (Math.cos(a) - 1) * R);
      mesh.rotation.set(a * 0.85, -d * 0.08, 0);
      const u = materials[i].uniforms;
      u.uVelocity.value = story.velocity;
      u.uTime.value = state.clock.elapsedTime;
      u.uFocus.value = Math.max(0, 1 - Math.abs(d));
      u.uOpacity.value = Math.max(0, 1 - Math.abs(d) * (narrow ? 0.95 : 0.55));
      mesh.visible = u.uOpacity.value > 0.001;
      mesh.renderOrder = 10 - Math.round(Math.abs(d));
    });
  });

  return (
    <group ref={group} visible={false}>
      {materials.map((m, i) => (
        <mesh key={i} ref={(el) => { meshes.current[i] = el; }} material={m}>
          <planeGeometry args={[5.6, 3.5, 64, 40]} />
        </mesh>
      ))}
    </group>
  );
}
