"use client";

import { Center, useGLTF } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import { Color, type Group, type Mesh, MeshStandardMaterial } from "three";
import { debugFinish, type Part, parts } from "../colorways";
import { useStage } from "../store";

const MODEL = "/models/headphone.glb";

/**
 * Where the product sits along the scroll story, so it never sits under a caption.
 * Keyframes match the caption timeline in stage.tsx: intro, left, right, left captions, finishes.
 */
const xKeys: [number, number][] = [
  [0, 0],
  [0.1, 0],
  [0.216, 1.7],
  [0.474, -1.7],
  [0.733, 1.7],
  [0.86, 0],
  [1, 0],
];
const yKeys: [number, number][] = [
  [0, 0.75],
  [0.1, 0],
  [0.8, 0],
  [0.92, 0.5],
  [1, 0.5],
];

function at(keys: [number, number][], p: number) {
  for (let i = 1; i < keys.length; i++) {
    const [p1, v1] = keys[i];
    const [p0, v0] = keys[i - 1];
    if (p <= p1) {
      const t = (p - p0) / (p1 - p0 || 1);
      const eased = t * t * (3 - 2 * t); // smoothstep
      return v0 + (v1 - v0) * eased;
    }
  }
  return keys[keys.length - 1][1];
}
const DEBUG =
  typeof window !== "undefined" && window.location.search.includes("debug");

export function Headphone() {
  const { scene } = useGLTF(MODEL);
  const group = useRef<Group>(null);
  const colorway = useStage((s) => s.colorway);

  // One material per part, owned by us (the GLB ones are replaced).
  const materials = useMemo(() => {
    const m = {} as Record<Part, MeshStandardMaterial>;
    for (const part of Object.keys(parts) as Part[])
      m[part] = new MeshStandardMaterial();
    return m;
  }, []);

  useEffect(() => {
    const byName = Object.fromEntries(
      (Object.entries(parts) as [Part, string][]).map(([part, name]) => [
        name,
        part,
      ]),
    );
    scene.traverse((o) => {
      const mesh = o as Mesh;
      if (!mesh.isMesh) return;
      const name = (mesh.material as { name?: string }).name ?? "";
      const part = byName[name];
      if (part) mesh.material = materials[part];
    });
  }, [scene, materials]);

  // Colorway changes ease in over a few frames instead of snapping.
  const target = useMemo(() => new Color(), []);
  useFrame(({ size }, dt) => {
    const finish = DEBUG ? debugFinish : colorway.finish;
    const k = Math.min(1, dt * 6);
    for (const part of Object.keys(parts) as Part[]) {
      const mat = materials[part];
      const f = finish[part];
      mat.color.lerp(target.set(f.color), k);
      mat.roughness += (f.roughness - mat.roughness) * k;
      mat.metalness += (f.metalness - mat.metalness) * k;
    }
    const g = group.current;
    if (!g) return;
    const p = useStage.getState().progress;
    // Scroll story: three-quarter view → side profile → back to front, easing toward target.
    const targetY = -0.6 + p * Math.PI * 1.6;
    const targetX = 0.15 - p * 0.35;
    g.rotation.y += (targetY - g.rotation.y) * Math.min(1, dt * 4);
    g.rotation.x += (targetX - g.rotation.x) * Math.min(1, dt * 4);
    // Narrow/portrait screens: captions live in the lower half, so the product shrinks to the
    // screen width and stays in the upper half instead of sliding sideways.
    const wide = size.width >= 1024; // tablets in portrait use the phone layout
    const aspect = size.width / size.height;
    const scale = wide ? 1 : Math.min(1, Math.max(0.45, aspect * 1.05));
    const follow = Math.min(1, dt * 4);
    g.scale.setScalar(g.scale.x + (scale - g.scale.x) * follow);
    g.position.x += ((wide ? at(xKeys, p) : 0) - g.position.x) * follow;
    g.position.y += ((wide ? at(yKeys, p) : 1.05) - g.position.y) * follow;
  });

  return (
    <group ref={group}>
      {/* Centered inside the rotating group, so it spins around its own middle. */}
      <Center>
        <primitive object={scene} />
      </Center>
    </group>
  );
}

useGLTF.preload(MODEL);
