"use client";

import { useGLTF } from "@react-three/drei";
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
  [0, 0.55],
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
  useFrame((_, dt) => {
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
    // Narrow screens put captions below the product, so it only needs to move vertically.
    const wide = window.innerWidth >= 768;
    g.position.x +=
      ((wide ? at(xKeys, p) : 0) - g.position.x) * Math.min(1, dt * 4);
    g.position.y += (at(yKeys, p) - g.position.y) * Math.min(1, dt * 4);
  });

  return (
    <group ref={group}>
      <primitive object={scene} />
    </group>
  );
}

useGLTF.preload(MODEL);
