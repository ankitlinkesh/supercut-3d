import { Suspense, useEffect, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Lightformer, Sparkles } from "@react-three/drei";
import { EffectComposer, Bloom, Vignette, Noise } from "@react-three/postprocessing";
import * as THREE from "three";
import { story } from "./store";
import { Lens } from "./Lens";
import { Screens } from "./Screens";
import { FilmStrip } from "./FilmStrip";

const BG = "#0d0915";

function Dust() {
  const ref = useRef<THREE.Group>(null);
  useFrame(() => {
    ref.current!.visible = !story.active.process;
  });
  return (
    <group ref={ref}>
      <Sparkles count={160} scale={[16, 9, 8]} size={1.6} speed={0.25} opacity={0.5} color="#d9d2ff" />
    </group>
  );
}

/** The one persistent WebGL canvas behind the homepage. Rendering stops while no 3D chapter is on screen. */
export default function Stage() {
  const [running, setRunning] = useState(true);
  const lite = window.matchMedia("(max-width: 900px), (pointer: coarse)").matches;

  useEffect(() => {
    const timer = window.setInterval(() => {
      setRunning(!document.hidden && Object.values(story.active).some(Boolean));
    }, 120);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <div className="fx-stage" aria-hidden="true" data-testid="scene-stage">
      <Canvas
        frameloop={running ? "always" : "never"}
        dpr={[1, lite ? 1.4 : 1.75]}
        camera={{ position: [0, 0, 10], fov: 35, near: 0.1, far: 60 }}
        gl={{ antialias: lite, powerPreference: "high-performance" }}
        eventSource={document.getElementById("root")!}
        eventPrefix="client"
      >
        <color attach="background" args={[BG]} />
        <fog attach="fog" args={[BG, 13, 30]} />
        <ambientLight intensity={0.25} />
        <directionalLight position={[4, 6, 6]} intensity={1.4} />
        <pointLight position={[-6, -1, 2]} intensity={60} color="#F9486B" />
        <pointLight position={[6, 3, -3]} intensity={70} color="#BED817" />
        <pointLight position={[0, 4, -4]} intensity={80} color="#7650c8" />
        {/* Studio softboxes rendered locally into the reflection map: no HDR download. */}
        <Environment resolution={256} frames={1}>
          <Lightformer intensity={3.2} position={[0, 5, 2]} scale={[10, 1.4, 1]} rotation-x={Math.PI / 2} />
          <Lightformer intensity={2.4} position={[-6, 1, 3]} scale={[1, 7, 1]} rotation-y={Math.PI / 2} color="#cdbbff" />
          <Lightformer intensity={2.2} position={[6, 0, 2]} scale={[0.6, 8, 1]} rotation-y={-Math.PI / 2} />
          <Lightformer intensity={1.6} position={[3, -4, 3]} scale={[5, 0.6, 1]} color="#ff8aa3" />
          <Lightformer intensity={1.4} form="ring" position={[-2, 2, 8]} scale={2.4} color="#e8ff8a" />
        </Environment>
        <Lens />
        <Suspense fallback={null}>
          <Screens />
        </Suspense>
        <FilmStrip />
        <Dust />
        {!lite && (
          <EffectComposer multisampling={4}>
            <Bloom mipmapBlur intensity={0.55} luminanceThreshold={0.85} luminanceSmoothing={0.2} />
            <Noise opacity={0.025} />
            <Vignette offset={0.25} darkness={0.7} />
          </EffectComposer>
        )}
      </Canvas>
    </div>
  );
}
