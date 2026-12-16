"use client";

import { animate, scroll } from "motion";
import { useEffect, useRef } from "react";

import { prefersReducedMotion } from "@/lib/motion";

// Curva decorativa na passagem entre duas seções, desenhada conforme a rolagem.
// Com movimento reduzido (ou sem JavaScript) ela aparece inteira e parada.
export function SmileLine() {
  const containerRef = useRef<HTMLDivElement>(null);
  const pathRef = useRef<SVGPathElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    const path = pathRef.current;
    if (!container || !path || prefersReducedMotion()) return;

    const drawing = animate(path, { pathLength: [0, 1] }, { ease: "linear" });
    const stopScroll = scroll(drawing, {
      target: container,
      offset: ["start 0.95", "start 0.45"],
    });

    return () => {
      stopScroll();
      drawing.stop();
    };
  }, []);

  return (
    <div ref={containerRef} aria-hidden className="pointer-events-none relative z-10 h-0">
      <svg
        viewBox="0 0 400 64"
        fill="none"
        className="absolute top-0 left-1/2 w-[min(70%,26rem)] -translate-x-1/2 -translate-y-1/2 stroke-primary"
      >
        <path ref={pathRef} d="M8 12C90 68 310 68 392 12" strokeWidth={2.5} strokeLinecap="round" />
      </svg>
    </div>
  );
}
