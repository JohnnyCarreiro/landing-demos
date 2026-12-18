"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import dynamic from "next/dynamic";
import { useRef } from "react";
import { colorways } from "../colorways";
import { useStage } from "../store";
import {
  CanvasBoundary,
  ProductPoster,
  useWebGLSupport,
} from "./canvas-fallback";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const StageCanvas = dynamic(() => import("./stage-canvas"), { ssr: false });

const moments = [
  {
    title: "Quiet, on your terms.",
    body: "Adaptive noise cancelling listens 48,000 times a second and lets in only the voices you choose.",
  },
  {
    title: "Forty hours. Then five more in ten minutes.",
    body: "A week of commutes on one charge, and a quick top-up when you forget.",
  },
  {
    title: "Light enough to forget.",
    body: "254 grams, slow-recovery foam and a band that spreads the weight instead of pinching.",
  },
];

/**
 * Pinned scroll story. GSAP owns scroll → progress (and caption timing); the store hands
 * progress to the 3D scene; this component only lays things out.
 */
export function Stage() {
  const root = useRef<HTMLElement>(null);
  const setProgress = useStage((s) => s.setProgress);

  useGSAP(
    () => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: root.current,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.6,
          onUpdate: (self) => setProgress(self.progress),
        },
      });
      tl.to("[data-intro]", { autoAlpha: 0, y: -40, duration: 1 });
      for (const el of gsap.utils.toArray<HTMLElement>("[data-moment]")) {
        tl.fromTo(
          el,
          { autoAlpha: 0, y: 40 },
          { autoAlpha: 1, y: 0, duration: 1 },
        ).to(el, { autoAlpha: 0, y: -40, duration: 1 }, "+=1");
      }
      tl.fromTo(
        "[data-finishes]",
        { autoAlpha: 0, y: 40 },
        { autoAlpha: 1, y: 0, duration: 1 },
      );
      tl.to({}, { duration: 0.6 }); // hold the last frame
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      className="relative h-[520svh]"
      aria-label="Halvane One"
    >
      <div className="sticky top-0 h-svh overflow-hidden">
        <div className="absolute inset-0">
          <ProductView />
        </div>

        <div
          data-intro
          className="pointer-events-none absolute inset-x-0 bottom-0 px-6 pt-16 pb-[8svh] text-center bg-gradient-to-t from-[var(--hv-mist)] from-55% to-transparent"
        >
          <h1 className="font-display text-[clamp(3.2rem,14vw,9.5rem)] leading-[0.9] tracking-[-0.02em]">
            Halvane One
          </h1>
          <p className="mt-4 text-lg text-[var(--hv-ink-soft)]">
            Wireless headphones. Silence, tuned to you.
          </p>
        </div>

        {moments.map((m, i) => (
          <div
            key={m.title}
            data-moment
            className={`invisible absolute top-1/2 max-w-sm -translate-y-1/2 px-6 max-lg:inset-x-0 max-lg:top-auto max-lg:bottom-0 max-lg:max-w-none max-lg:translate-y-0 max-lg:bg-gradient-to-t max-lg:from-[var(--hv-mist)] max-lg:from-70% max-lg:to-transparent max-lg:pt-16 max-lg:pb-[7svh] ${
              i % 2 === 0 ? "left-[6vw]" : "right-[6vw] lg:text-right"
            }`}
          >
            <h2 className="font-display text-[clamp(2.2rem,4vw,3.4rem)] leading-[1.02]">
              {m.title}
            </h2>
            <p className="mt-4 text-[17px] leading-relaxed text-[var(--hv-ink-soft)]">
              {m.body}
            </p>
          </div>
        ))}

        <div
          data-finishes
          className="invisible absolute inset-x-0 bottom-0 flex flex-col items-center gap-5 px-6 pt-16 pb-[7svh] text-center max-lg:bg-gradient-to-t max-lg:from-[var(--hv-mist)] max-lg:from-70% max-lg:to-transparent"
        >
          <h2 className="font-display text-[clamp(2.2rem,4vw,3.4rem)] leading-[1.02]">
            Three finishes. One copper line.
          </h2>
          <FinishPicker />
        </div>
      </div>
    </section>
  );
}

function FinishPicker() {
  const current = useStage((s) => s.colorway.id);
  const choose = useStage((s) => s.chooseColorway);
  return (
    <fieldset className="flex gap-3">
      <legend className="sr-only">Finish</legend>
      {colorways.map((c) => (
        <label
          key={c.id}
          className="relative flex cursor-pointer items-center gap-2.5 rounded-full border border-[var(--hv-ink)]/15 bg-white/60 py-2 pr-4 pl-2 text-[15px] backdrop-blur has-checked:border-[var(--hv-ink)] has-focus-visible:ring-2 has-focus-visible:ring-[var(--hv-copper)]"
        >
          <input
            type="radio"
            name="finish"
            value={c.id}
            checked={current === c.id}
            onChange={() => choose(c.id)}
            className="sr-only"
          />
          <span
            aria-hidden="true"
            className="size-6 rounded-full ring-1 ring-black/10"
            style={{ background: c.swatch }}
          />
          {c.name}
        </label>
      ))}
    </fieldset>
  );
}

/** 3D when the browser can draw it; the static poster otherwise (or if the renderer fails). */
function ProductView() {
  const webgl = useWebGLSupport();
  if (webgl === "checking") return null;
  if (webgl === "unsupported") return <ProductPoster />;
  return (
    <CanvasBoundary fallback={<ProductPoster />}>
      <StageCanvas />
    </CanvasBoundary>
  );
}
