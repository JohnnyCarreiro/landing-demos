"use client";

import {
  Center,
  ContactShadows,
  Environment,
  Lightformer,
} from "@react-three/drei";
import { Canvas } from "@react-three/fiber";
import { Suspense } from "react";
import { Headphone } from "./headphone";

/** The 3D stage. Loaded client-only (three reads window); lighting is local, no CDN HDRs. */
export default function StageCanvas() {
  return (
    <Canvas
      camera={{ position: [0, 0.4, 14], fov: 30 }}
      dpr={[1, 2]}
      gl={{ antialias: true, alpha: true }}
    >
      <ambientLight intensity={0.6} />
      <directionalLight position={[4, 6, 5]} intensity={2.2} />
      <directionalLight
        position={[-5, 2, -4]}
        intensity={1.1}
        color="#ffe2c4"
      />
      <Environment resolution={256}>
        <Lightformer
          form="rect"
          intensity={3}
          position={[0, 4, -6]}
          scale={[10, 3, 1]}
        />
        <Lightformer
          form="rect"
          intensity={1.2}
          position={[-6, 1, 2]}
          scale={[3, 8, 1]}
        />
        <Lightformer
          form="rect"
          intensity={1}
          position={[6, 0, 2]}
          scale={[3, 8, 1]}
        />
      </Environment>
      <Suspense fallback={null}>
        <Center>
          <Headphone />
        </Center>
      </Suspense>
      <ContactShadows
        position={[0, -2.6, 0]}
        opacity={0.35}
        scale={12}
        blur={2.8}
        far={5}
      />
    </Canvas>
  );
}
