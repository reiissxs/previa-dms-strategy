"use client";
import { Environment, Lightformer } from "@react-three/drei";

/** Estúdio fotográfico procedural (sem HDRs externos). */
export function StudioEnvironment({ resolution = 256, tone = "dark" }: { resolution?: number; tone?: "dark" | "light" }) {
  return (
    <Environment resolution={resolution} frames={1} background={false}>
      <color attach="background" args={[tone === "light" ? "#45424d" : "#18161d"]} />
      {/* softbox superior amplo */}
      <Lightformer form="rect" intensity={2.2} position={[0, 6, 0]} rotation-x={Math.PI / 2} scale={[14, 5, 1]} />
      {/* réguas laterais (reflexos longos e nítidos no alumínio) */}
      <Lightformer form="rect" intensity={4} position={[-6, 1.5, 1]} rotation-y={Math.PI / 2} scale={[12, 1.2, 1]} />
      <Lightformer form="rect" intensity={3} position={[6, 0.8, -1]} rotation-y={-Math.PI / 2} scale={[12, 0.8, 1]} />
      <Lightformer form="rect" intensity={1.6} position={[6, -1.2, 2]} rotation-y={-Math.PI / 2} scale={[12, 2.5, 1]} />
      {/* softboxes frontais em ângulo (reflexo nas faces laterais) */}
      <Lightformer form="rect" intensity={tone === "light" ? 3.4 : 1.8} position={[-7, 0.6, 2.4]} target={[0, 0, 0]} scale={[5, 2.2, 1]} />
      <Lightformer form="rect" intensity={tone === "light" ? 1.8 : 1.2} position={[6, 2, 5]} target={[0, 0, 0]} scale={[5, 2.4, 1]} />
      {/* preenchimento frontal */}
      <Lightformer form="rect" intensity={1.4} color="#f1eff6" position={[0, 1.5, 8]} scale={[12, 4, 1]} />
      {/* piso claro de estúdio (reflexo inferior) */}
      <Lightformer form="rect" intensity={0.8} color="#dcd8e4" position={[0, -6, 0]} rotation-x={-Math.PI / 2} scale={[16, 16, 1]} />
      {/* luz violeta indireta, controlada */}
      <Lightformer form="rect" intensity={2.2} color="#9b4ff0" position={[0, -0.5, -7]} scale={[12, 1, 1]} />
      <Lightformer form="rect" intensity={1.4} color="#752cb9" position={[-5, -2.5, 4]} rotation-y={Math.PI / 4} scale={[4, 1, 1]} />
    </Environment>
  );
}
