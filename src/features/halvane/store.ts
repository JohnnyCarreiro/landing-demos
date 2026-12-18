"use client";

import { create } from "zustand";
import { type Colorway, colorways } from "./colorways";

type StageState = {
  colorway: Colorway;
  /** Scroll progress of the pinned stage, 0..1. Read in useFrame via getState(), never rendered. */
  progress: number;
  chooseColorway: (id: Colorway["id"]) => void;
  setProgress: (p: number) => void;
};

export const useStage = create<StageState>()((set) => ({
  colorway: colorways[0],
  progress: 0,
  chooseColorway: (id) =>
    set({ colorway: colorways.find((c) => c.id === id) ?? colorways[0] }),
  setProgress: (progress) => set({ progress }),
}));
