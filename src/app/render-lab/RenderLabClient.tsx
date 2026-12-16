"use client";
import dynamic from "next/dynamic";
const RenderLab = dynamic(() => import("@/components/three/lab/RenderLab"), { ssr: false });
export default function RenderLabClient({ scene }: { scene: string }) {
  return <RenderLab scene={scene} />;
}
