"use client";
import { Html } from "@react-three/drei";
import { forwardRef } from "react";

type Props = {
  position: [number, number, number];
  label: string;
  index?: string;
  side?: "left" | "right";
};

/** Ponto de identificação técnica com linha fina, ancorado ao modelo 3D. */
export const Callout = forwardRef<HTMLDivElement, Props>(function Callout(
  { position, label, index, side = "right" },
  ref,
) {
  return (
    <Html position={position} zIndexRange={[20, 0]} style={{ pointerEvents: "none" }}>
      <div ref={ref} className="callout" data-side={side} style={{ opacity: 0 }} aria-hidden="true">
        <span className="callout-dot" />
        <span className="callout-line" />
        <span className="callout-text">
          {index && <span className="callout-index">{index}</span>}
          {label}
        </span>
      </div>
    </Html>
  );
});
