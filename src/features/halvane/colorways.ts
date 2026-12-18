/** Model material names (from the GLB) → the part of the headphone they paint. */
export const parts = {
  shell: "Material.003",
  cushion: "Material.006",
  band: "Material.002",
  accent: "Material.004",
} as const;

export type Part = keyof typeof parts;

export type Finish = { color: string; roughness: number; metalness: number };

export type Colorway = {
  id: "basalt" | "glacier" | "copper";
  name: string;
  swatch: string;
  finish: Record<Part, Finish>;
};

export const colorways: Colorway[] = [
  {
    id: "basalt",
    name: "Basalt",
    swatch: "#3a3f44",
    finish: {
      shell: { color: "#3a3f44", roughness: 0.45, metalness: 0.25 },
      cushion: { color: "#2a2e32", roughness: 0.85, metalness: 0 },
      band: { color: "#33373c", roughness: 0.6, metalness: 0.15 },
      accent: { color: "#b87333", roughness: 0.3, metalness: 0.9 },
    },
  },
  {
    id: "glacier",
    name: "Glacier",
    swatch: "#e9ecee",
    finish: {
      shell: { color: "#e9ecee", roughness: 0.35, metalness: 0.05 },
      cushion: { color: "#8e959b", roughness: 0.9, metalness: 0 },
      band: { color: "#d4d9dc", roughness: 0.6, metalness: 0.05 },
      accent: { color: "#b87333", roughness: 0.3, metalness: 0.9 },
    },
  },
  {
    id: "copper",
    name: "Copper",
    swatch: "#9a5b2e",
    finish: {
      shell: { color: "#9a5b2e", roughness: 0.3, metalness: 0.85 },
      cushion: { color: "#3a2a22", roughness: 0.9, metalness: 0 },
      band: { color: "#4a3428", roughness: 0.65, metalness: 0.1 },
      accent: { color: "#e2b48a", roughness: 0.25, metalness: 0.95 },
    },
  },
];

/** Temporary: distinct colors to identify which material is which part. */
export const debugFinish: Record<Part, Finish> = {
  shell: { color: "#e11d48", roughness: 0.5, metalness: 0 },
  cushion: { color: "#16a34a", roughness: 0.5, metalness: 0 },
  band: { color: "#2563eb", roughness: 0.5, metalness: 0 },
  accent: { color: "#eab308", roughness: 0.5, metalness: 0 },
};
