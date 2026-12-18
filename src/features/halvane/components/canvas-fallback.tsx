"use client";

import Image from "next/image";
import { Component, type ReactNode, useEffect, useState } from "react";

type Support = "checking" | "supported" | "unsupported";

/**
 * Probe WebGL after mount (never during render: the server can't know, and the first client
 * render must match it). GPUs on a blocklist or hardware acceleration turned off report none.
 */
export function useWebGLSupport(): Support {
  const [support, setSupport] = useState<Support>("checking");
  useEffect(() => {
    const canvas = document.createElement("canvas");
    const ok = Boolean(
      canvas.getContext("webgl2") ?? canvas.getContext("webgl"),
    );
    setSupport(ok ? "supported" : "unsupported");
  }, []);
  return support;
}

/** Catches renderer failures (e.g. context creation) so the page keeps working. */
export class CanvasBoundary extends Component<
  { fallback: ReactNode; children: ReactNode },
  { failed: boolean }
> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}

/** Static render of the product, used when 3D isn't available. */
export function ProductPoster() {
  return (
    <div className="flex h-full items-start justify-center pt-[12svh] lg:items-center lg:pt-0">
      <Image
        src="/images/halvane-poster.webp"
        alt="Halvane One headphones in Basalt with a copper ring"
        width={900}
        height={859}
        priority
        className="h-[55svh] w-auto object-contain [mask-image:radial-gradient(closest-side,black_86%,transparent)] lg:h-[62svh]"
      />
    </div>
  );
}
