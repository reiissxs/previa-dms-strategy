"use client";
/**
 * Ferramenta interna (somente desenvolvimento) para gerar imagens ilustrativas
 * a partir do modelo procedural. Acesse /render-lab?scene=corridor
 */
import { Suspense, useEffect, useMemo } from "react";
import * as THREE from "three";
import { Canvas, useThree } from "@react-three/fiber";
import { ContactShadows, Environment, Lightformer } from "@react-three/drei";
import { BuswayModel } from "../BuswayModel";
import { StudioEnvironment } from "../StudioLights";

function concreteTexture(base = 120, spread = 26, size = 512) {
  const c = document.createElement("canvas");
  c.width = c.height = size;
  const ctx = c.getContext("2d")!;
  const img = ctx.createImageData(size, size);
  for (let i = 0; i < size * size; i++) {
    const n = base + (Math.random() - 0.5) * spread;
    img.data[i * 4] = img.data[i * 4 + 1] = img.data[i * 4 + 2] = n;
    img.data[i * 4 + 3] = 255;
  }
  ctx.putImageData(img, 0, 0);
  // manchas suaves
  for (let i = 0; i < 40; i++) {
    const g = ctx.createRadialGradient(Math.random() * size, Math.random() * size, 0, Math.random() * size, Math.random() * size, 40 + Math.random() * 120);
    const a = Math.random() * 0.08;
    g.addColorStop(0, `rgba(0,0,0,${a})`);
    g.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, size, size);
  }
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  return t;
}

function useMats() {
  return useMemo(() => {
    const conc = concreteTexture();
    const floor = new THREE.MeshStandardMaterial({ color: "#6d6a72", roughness: 0.35, metalness: 0.0, roughnessMap: conc, map: conc });
    floor.map!.repeat.set(6, 6);
    const wall = new THREE.MeshStandardMaterial({ color: "#c9c6cf", roughness: 0.85, map: conc });
    const dark = new THREE.MeshStandardMaterial({ color: "#2a2730", roughness: 0.7 });
    const steel = new THREE.MeshStandardMaterial({ color: "#9aa3ad", metalness: 0.9, roughness: 0.35 });
    const galv = new THREE.MeshStandardMaterial({ color: "#b8bec6", metalness: 0.8, roughness: 0.45 });
    const led = new THREE.MeshBasicMaterial({ color: new THREE.Color(4, 4, 4.2) });
    const ledViolet = new THREE.MeshBasicMaterial({ color: new THREE.Color(2.2, 0.9, 4.5) });
    const slab = new THREE.MeshStandardMaterial({ color: "#56535c", roughness: 0.8, map: conc });
    const grey = new THREE.MeshStandardMaterial({ color: "#8f8c95", roughness: 0.6, metalness: 0.2 });
    return { floor, wall, dark, steel, galv, led, ledViolet, grey, slab };
  }, []);
}

function Hanger({ x, y0, y1, z, mat }: { x: number; y0: number; y1: number; z: number; mat: THREE.Material }) {
  const h = y1 - y0;
  return (
    <group position={[x, 0, z]}>
      {[-0.55, 0.55].map((dz) => (
        <mesh key={dz} position={[0, y0 + h / 2, dz]} material={mat}>
          <cylinderGeometry args={[0.018, 0.018, h, 10]} />
        </mesh>
      ))}
      <mesh position={[0, y0 - 0.03, 0]} material={mat}>
        <boxGeometry args={[0.1, 0.06, 1.28]} />
      </mesh>
    </group>
  );
}

function Run({ count, gap = 5.24 }: { count: number; gap?: number }) {
  return (
    <>
      {Array.from({ length: count }).map((_, i) => (
        <group key={i} position={[i * gap, 0, 0]}>
          <BuswayModel quality="high" />
        </group>
      ))}
    </>
  );
}

function CameraSet({ pos, target, fov }: { pos: [number, number, number]; target: [number, number, number]; fov: number }) {
  const { camera } = useThree();
  useEffect(() => {
    camera.position.set(...pos);
    (camera as THREE.PerspectiveCamera).fov = fov;
    camera.lookAt(...target);
    camera.updateProjectionMatrix();
  }, [camera, pos, target, fov]);
  return null;
}

function Corridor() {
  // Linha horizontal suspensa — composição arquitetônica minimalista (escura)
  const m = useMats();
  return (
    <>
      <CameraSet pos={[-3.2, -0.9, 4.6]} target={[4, 0.6, -1.2]} fov={42} />
      <mesh position={[8, 2.2, -2]} material={m.dark}>
        <boxGeometry args={[60, 0.3, 14]} />
      </mesh>
      <group position={[-2.5, 0, 0]} rotation={[0, 0.32, 0]}>
        <Run count={5} />
        {Array.from({ length: 10 }).map((_, i) => (
          <Hanger key={i} x={-1.8 + i * 2.62} y0={-0.33} y1={2.1} z={0} mat={m.steel} />
        ))}
      </group>
      <mesh position={[8, -2.6, -6]} material={m.ledViolet}>
        <boxGeometry args={[60, 0.05, 0.05]} />
      </mesh>
      <pointLight position={[0, 1.4, 2.5]} intensity={8} distance={10} />
      <pointLight position={[3, -2, -3]} intensity={10} distance={10} color="#a855f7" />
      <fog attach="fog" args={["#141118", 8, 26]} />
    </>
  );
}

function Riser() {
  // Prumada vertical atravessando lajes
  const m = useMats();
  return (
    <>
      <CameraSet pos={[3.4, 0.4, 5.2]} target={[0, 0.6, 0]} fov={40} />
      {[-1.6, 2.6].map((y) => (
        <group key={y}>
          <mesh position={[1.2, y, -0.4]} material={m.slab} receiveShadow>
            <boxGeometry args={[7, 0.32, 5]} />
          </mesh>
          <mesh position={[0, y + 0.18, 0]} material={m.galv}>
            <boxGeometry args={[0.95, 0.04, 1.25]} />
          </mesh>
        </group>
      ))}
      <group rotation={[0, -0.5, Math.PI / 2]} position={[0, 0.4, 0]}>
        <group position={[-5.24 * 0.5, 0, 0]}>
          <Run count={2} />
        </group>
      </group>
      <mesh position={[0, 0.4, -2.9]} material={m.dark}>
        <boxGeometry args={[14, 14, 0.1]} />
      </mesh>
      <pointLight position={[2.4, 1.2, 2.4]} intensity={10} distance={10} />
      <pointLight position={[-1.6, -0.6, 1.2]} intensity={10} distance={6} color="#a855f7" />
      <spotLight position={[3, 6, 4]} angle={0.5} penumbra={0.9} intensity={20} castShadow />
    </>
  );
}

function Plant() {
  // Vista inferior de linha suspensa (galpão), escura com luz violeta
  const m = useMats();
  return (
    <>
      <CameraSet pos={[0.6, -2.4, 3.4]} target={[3.2, 0.4, -1.4]} fov={44} />
      <mesh position={[8, 2.6, -2]} material={m.dark}>
        <boxGeometry args={[60, 0.3, 14]} />
      </mesh>
      {Array.from({ length: 6 }).map((_, i) => (
        <mesh key={i} position={[i * 5 - 2, 2.35, -2]} material={m.grey}>
          <boxGeometry args={[0.22, 0.4, 14]} />
        </mesh>
      ))}
      <group position={[-2.5, 0, -0.4]} rotation={[0, 0.5, 0]}>
        <Run count={5} />
        {Array.from({ length: 10 }).map((_, i) => (
          <Hanger key={i} x={-1.8 + i * 2.62} y0={-0.33} y1={2.4} z={0} mat={m.steel} />
        ))}
        {[1.2, 6.4, 11.6].map((x) => (
          <group key={x} position={[x, -0.62, 0.62]}>
            <mesh material={m.grey}>
              <boxGeometry args={[0.55, 0.7, 0.4]} />
            </mesh>
            <mesh position={[0, -0.36, 0]} material={m.ledViolet}>
              <boxGeometry args={[0.3, 0.012, 0.012]} />
            </mesh>
          </group>
        ))}
      </group>
      <pointLight position={[1, -1.2, 2.5]} intensity={9} distance={10} />
      <pointLight position={[5, 1.6, -4]} intensity={14} distance={14} color="#a855f7" />
      <fog attach="fog" args={["#141118", 7, 24]} />
    </>
  );
}

function Exploded() {
  return (
    <>
      <CameraSet pos={[0.4, 1.4, 9.4]} target={[0, 0.15, 0]} fov={32} />
      <group rotation={[0.42, -0.78, 0]}>
        <BuswayModel quality="high" initial={{ explode: 1 }} />
      </group>
      <pointLight position={[0, 1.5, 3]} color="#a855f7" intensity={8} distance={14} decay={1.4} />
      <directionalLight position={[4, 6, 5]} intensity={1.2} />
    </>
  );
}

function Joint() {
  return (
    <>
      <CameraSet pos={[-2.2, 1.0, 1.7]} target={[-1.25, 0.1, 0]} fov={34} />
      <group position={[0, 0, 0]}>
        <BuswayModel quality="high" />
      </group>
      <group position={[-5.24, 0, 0]}>
        <BuswayModel quality="high" />
      </group>
      <pointLight position={[-2, 1.6, 2]} intensity={6} distance={6} />
      <pointLight position={[-0.5, -0.8, -1.2]} intensity={10} distance={6} color="#a855f7" />
      <mesh position={[0, -0.62, 0]} rotation-x={-Math.PI / 2}>
        <planeGeometry args={[30, 30]} />
        <meshStandardMaterial color="#131018" roughness={0.3} metalness={0.4} />
      </mesh>
    </>
  );
}

function Copper() {
  return (
    <>
      <CameraSet pos={[3.85, 0.62, 1.25]} target={[2.55, 0.02, -0.05]} fov={34} />
      <BuswayModel quality="high" />
      <pointLight position={[3.8, 1.4, 1.6]} intensity={7} distance={6} />
      <pointLight position={[3.2, -0.6, -1.6]} intensity={5} distance={6} color="#a855f7" />
      <mesh position={[0, -0.62, 0]} rotation-x={-Math.PI / 2}>
        <planeGeometry args={[30, 30]} />
        <meshStandardMaterial color="#0f0c13" roughness={0.25} metalness={0.5} />
      </mesh>
    </>
  );
}

function HeroPoster({ mobile }: { mobile: boolean }) {
  return (
    <>
      <CameraSet pos={[0, 0.55, mobile ? 11 : 8.4]} target={[0, -0.15, 0]} fov={30} />
      <group rotation={[0.3, -0.92, 0.02]}>
        <BuswayModel quality="high" />
      </group>
      <pointLight position={[0, 1.5, 3]} color="#a855f7" intensity={6} distance={14} decay={1.4} />
      <directionalLight position={[4, 6, 5]} intensity={1.1} />
      <directionalLight position={[-6, 2, -4]} intensity={1.6} color="#8b3fd1" />
      <ContactShadows position={[0, -1.15, 0]} opacity={0.38} scale={14} blur={2.6} far={3} resolution={1024} color="#2a1840" />
    </>
  );
}

function OG() {
  return (
    <>
      <CameraSet pos={[0, 0.6, 9.4]} target={[0, -0.1, 0]} fov={30} />
      <group position={[1.6, 0, 0]} rotation={[0.24, -0.7, 0.02]}>
        <BuswayModel quality="high" />
      </group>
      <pointLight position={[0, 1.5, 3]} color="#a855f7" intensity={10} distance={14} decay={1.4} />
      <directionalLight position={[-6, 2, -4]} intensity={2} color="#8b3fd1" />
    </>
  );
}

const SCENES: Record<string, { el: React.ReactNode; bg?: string; studio?: boolean }> = {
  corridor: { el: <Corridor />, bg: "#141118", studio: true },
  riser: { el: <Riser />, bg: "#121015", studio: true },
  exploded: { el: <Exploded />, bg: "#0f0c13", studio: true },
  joint: { el: <Joint />, bg: "#0f0c13", studio: true },
  copper: { el: <Copper />, bg: "#0b090e", studio: true },
  plant: { el: <Plant />, bg: "#141118", studio: true },
  hero: { el: <HeroPoster mobile={false} />, studio: true },
  og: { el: <OG />, bg: "#0f0c13", studio: true },
};

export default function RenderLab({ scene }: { scene: string }) {
  const s = SCENES[scene] ?? SCENES.corridor;
  useEffect(() => {
    document.documentElement.style.background = "transparent";
    document.body.style.background = "transparent";
  }, []);
  return (
    <div style={{ position: "fixed", inset: 0, background: s.bg ?? "transparent" }}>
      <Canvas
        shadows
        dpr={1}
        gl={{ antialias: true, alpha: !s.bg, preserveDrawingBuffer: true, toneMapping: THREE.ACESFilmicToneMapping, toneMappingExposure: 1.05 }}
        camera={{ fov: 40, near: 0.05, far: 200 }}
      >
        {s.bg && <color attach="background" args={[s.bg]} />}
        <Suspense fallback={null}>
          {s.studio ? (
            <StudioEnvironment resolution={512} tone={scene === "hero" ? "light" : "dark"} />
          ) : (
            <Environment resolution={256} frames={1}>
              <color attach="background" args={["#3a3640"]} />
              <Lightformer form="rect" intensity={2.2} position={[0, 6, 0]} rotation-x={Math.PI / 2} scale={[20, 4, 1]} />
              <Lightformer form="rect" intensity={1.6} position={[-6, 2, 0]} rotation-y={Math.PI / 2} scale={[20, 1, 1]} />
              <Lightformer form="rect" intensity={3} color="#a855f7" position={[0, 0, -8]} scale={[20, 1.2, 1]} />
              <Lightformer form="rect" intensity={1} position={[6, 1, 2]} rotation-y={-Math.PI / 2} scale={[20, 2, 1]} />
            </Environment>
          )}
          {s.el}
        </Suspense>
      </Canvas>
    </div>
  );
}
