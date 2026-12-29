"use client";
import { Suspense, useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { Canvas, useFrame, useThree } from "@react-three/fiber";

/** Em dispositivos móveis, renderiza a ~30 fps para poupar bateria e CPU. */
function FrameLimiter({ fps }: { fps: number }) {
  const invalidate = useThree((s) => s.invalidate);
  useEffect(() => {
    const id = setInterval(() => invalidate(), 1000 / fps);
    return () => clearInterval(id);
  }, [invalidate, fps]);
  return null;
}
import { ContactShadows } from "@react-three/drei";
import { BuswayModel, BUSWAY, type BuswayHandle } from "./BuswayModel";
import { StudioEnvironment } from "./StudioLights";
import { Callout } from "./Callout";
import { story, easeInOut, lerp } from "@/lib/story";

type Key = {
  p: number;
  pos: [number, number, number];
  rot: [number, number, number];
  cam: [number, number, number];
  tgt: [number, number, number];
  explode: number;
  energy: number;
};

/* Roteiro de câmera — desktop */
const DESKTOP: Key[] = [
  { p: 0.0, pos: [1.55, -0.15, 0], rot: [0.3, -0.92, 0.02], cam: [0, 0.55, 11.2], tgt: [0, 0, 0], explode: 0, energy: 0 },
  { p: 0.14, pos: [0, 0, 0], rot: [0.24, -0.38, 0], cam: [0, 0.5, 9.2], tgt: [0, 0, 0], explode: 0, energy: 0 },
  { p: 0.26, pos: [0, 0, 0], rot: [0.42, 0.5, 0.04], cam: [0, 0.65, 8.4], tgt: [0, 0, 0], explode: 0, energy: 0 },
  { p: 0.36, pos: [0, 0, 0], rot: [0.46, 0.66, 0.04], cam: [0, 0.7, 8.0], tgt: [0, 0, 0], explode: 0, energy: 0 },
  { p: 0.44, pos: [0.3, -0.25, 0], rot: [0.44, -0.62, 0], cam: [0, 0.7, 8.6], tgt: [0, 0.1, 0], explode: 0.05, energy: 0 },
  { p: 0.58, pos: [0.55, -0.55, 0], rot: [0.5, -0.8, 0], cam: [0, 0.8, 9.2], tgt: [0, 0.15, 0], explode: 1, energy: 0 },
  { p: 0.64, pos: [0.55, -0.55, 0], rot: [0.5, -0.86, 0], cam: [0, 0.8, 9.0], tgt: [0, 0.15, 0], explode: 1, energy: 0 },
  { p: 0.68, pos: [-1.25, 0.8, 0], rot: [0.3, -1.02, 0], cam: [0.5, 0.45, 8.0], tgt: [0.4, 0, 0], explode: 0.62, energy: 0.6 },
  { p: 0.72, pos: [-1.25, 0.8, 0], rot: [0.3, -1.02, 0], cam: [0.5, 0.45, 8.0], tgt: [0.4, 0, 0], explode: 0.62, energy: 1 },
  { p: 0.8, pos: [-1.25, 0.8, 0], rot: [0.26, -1.08, 0], cam: [0.2, 0.4, 7.6], tgt: [0.2, 0, 0], explode: 0.6, energy: 1 },
  { p: 0.9, pos: [0, -0.05, 0], rot: [0.22, -0.55, 0], cam: [0, 0.5, 8.2], tgt: [0, 0, 0], explode: 0, energy: 0.25 },
  { p: 1.0, pos: [0, -0.25, 0], rot: [0.16, -0.36, 0], cam: [0, 0.9, 11.5], tgt: [0, -0.1, 0], explode: 0, energy: 0 },
];

/* Roteiro reduzido — mobile */
const MOBILE: Key[] = [
  { p: 0.0, pos: [-0.05, -2.85, 0], rot: [0.36, -0.86, 0.02], cam: [0, 0.6, 13.5], tgt: [0, -0.3, 0], explode: 0, energy: 0 },
  { p: 0.18, pos: [0, 0, 0], rot: [0.32, -0.7, 0], cam: [0, 0.6, 12], tgt: [0, 0, 0], explode: 0, energy: 0 },
  { p: 0.34, pos: [0, 0, 0], rot: [0.5, 0.75, 0], cam: [0, 0.7, 11], tgt: [0, 0, 0], explode: 0, energy: 0 },
  { p: 0.56, pos: [0, -2.1, 0], rot: [0.6, -0.95, 0], cam: [0, 0.8, 14.5], tgt: [0, 0.1, 0], explode: 1, energy: 0 },
  { p: 0.76, pos: [0, 1.05, 0], rot: [0.4, -1.12, 0], cam: [0, 0.5, 11], tgt: [0.2, 0, 0], explode: 0.6, energy: 1 },
  { p: 0.9, pos: [0, 0, 0], rot: [0.3, -0.7, 0], cam: [0, 0.6, 12.5], tgt: [0, 0, 0], explode: 0, energy: 0.2 },
  { p: 1.0, pos: [0, -0.2, 0], rot: [0.22, -0.6, 0], cam: [0, 0.8, 15], tgt: [0, -0.1, 0], explode: 0, energy: 0 },
];

function sample(keys: Key[], p: number) {
  let i = 0;
  while (i < keys.length - 2 && p > keys[i + 1].p) i++;
  const a = keys[i];
  const b = keys[i + 1];
  const t = easeInOut(Math.min(1, Math.max(0, (p - a.p) / (b.p - a.p))));
  const mix3 = (x: number[], y: number[]) => [lerp(x[0], y[0], t), lerp(x[1], y[1], t), lerp(x[2], y[2], t)] as const;
  return {
    pos: mix3(a.pos, b.pos),
    rot: mix3(a.rot, b.rot),
    cam: mix3(a.cam, b.cam),
    tgt: mix3(a.tgt, b.tgt),
    explode: lerp(a.explode, b.explode, t),
    energy: lerp(a.energy, b.energy, t),
  };
}

/** Janela de opacidade (fade in/out) para os callouts. */
const windowFade = (p: number, a: number, b: number, f = 0.025) =>
  Math.min(Math.min(1, Math.max(0, (p - a) / f)), Math.min(1, Math.max(0, (b - p) / f)));

function Rig({ mobile, showCallouts }: { mobile: boolean; showCallouts: boolean }) {
  const model = useRef<BuswayHandle>(null);
  const outer = useRef<THREE.Group>(null);
  const inner = useRef<THREE.Group>(null);
  const violet = useRef<THREE.PointLight>(null);
  const { camera, size } = useThree();
  const target = useMemo(() => new THREE.Vector3(), []);
  const smoothP = useRef(story.progress);
  const pointer = useRef({ x: 0, y: 0 });
  const calloutRefs = useRef<(HTMLDivElement | null)[]>([]);
  const keys = mobile ? MOBILE : DESKTOP;
  const { H, L, jointX } = BUSWAY;

  const callouts = useMemo(
    () => [
      // Etapa 02 — estrutura
      { pos: [-0.6, H / 2 + 0.03, -0.25] as [number, number, number], label: "Invólucro em alumínio", index: "A", win: [0.25, 0.38], side: "right" as const },
      { pos: [jointX, H / 2 + 0.05, 0.35] as [number, number, number], label: "Junção parafusada", index: "B", win: [0.27, 0.38], side: "left" as const },
      // Etapa 03 — vista explodida
      { pos: [0.6, H / 2 + 0.66, -0.2] as [number, number, number], label: "Estrutura metálica", index: "01", win: [0.54, 0.66], side: "right" as const },
      { pos: [L / 2 + 0.5, 0.2, 0.32] as [number, number, number], label: "Condutores de cobre", index: "02", win: [0.55, 0.66], side: "right" as const },
      { pos: [-1.9, 0.22, 0.32] as [number, number, number], label: "Isolamento", index: "03", win: [0.56, 0.66], side: "left" as const },
      { pos: [jointX, H / 2 + 1.5, 0.3] as [number, number, number], label: "Elementos de fixação", index: "04", win: [0.57, 0.66], side: "left" as const },
    ],
    [H, L, jointX],
  );

  useFrame((state, delta) => {
    const dt = Math.min(delta, 1 / 30);
    // progresso suavizado (amortece saltos de wheel em mouses discretos)
    smoothP.current = THREE.MathUtils.damp(smoothP.current, story.progress, 7, dt);
    const p = smoothP.current;
    const k = sample(keys, p);

    // compensação de enquadramento por proporção de tela
    const aspect = size.width / Math.max(1, size.height);
    const fit = mobile ? Math.max(1, 0.62 / aspect) : Math.max(1, 1.55 / aspect);

    camera.position.set(k.cam[0], k.cam[1], k.cam[2] * fit);
    target.set(k.tgt[0], k.tgt[1], k.tgt[2]);
    camera.lookAt(target);

    pointer.current.x = THREE.MathUtils.damp(pointer.current.x, story.pointer.x, 3, dt);
    pointer.current.y = THREE.MathUtils.damp(pointer.current.y, story.pointer.y, 3, dt);
    const t = state.clock.elapsedTime;

    if (outer.current) {
      outer.current.position.set(k.pos[0], k.pos[1] + Math.sin(t * 0.6) * 0.025, k.pos[2]);
      outer.current.rotation.set(k.rot[0], k.rot[1], k.rot[2]);
    }
    if (inner.current) {
      inner.current.rotation.x = pointer.current.y * 0.06 + Math.sin(t * 0.35) * 0.008;
      inner.current.rotation.y = pointer.current.x * 0.12;
    }
    if (violet.current) {
      violet.current.position.set(pointer.current.x * 4, 1.5 + pointer.current.y * 2, 3);
      violet.current.intensity = 6 + k.energy * 10;
    }
    if (model.current) {
      model.current.controls.explode = k.explode;
      model.current.controls.energy = k.energy;
    }
    if (showCallouts) {
      callouts.forEach((c, i) => {
        const el = calloutRefs.current[i];
        if (el) el.style.opacity = String(windowFade(p, c.win[0], c.win[1]));
      });
    }
  });

  return (
    <>
      <pointLight ref={violet} color="#a855f7" intensity={6} distance={14} decay={1.4} />
      <directionalLight position={[4, 6, 5]} intensity={1.1} color="#ffffff" />
      <directionalLight position={[-6, 2, -4]} intensity={1.6} color="#8b3fd1" />
      <group ref={outer}>
        <group ref={inner} scale={mobile ? 0.8 : 1}>
          <BuswayModel ref={model} quality={mobile ? "low" : "high"} />
          {showCallouts &&
            callouts.map((c, i) => (
              <Callout
                key={c.label}
                ref={(el) => {
                  calloutRefs.current[i] = el;
                }}
                position={c.pos}
                label={c.label}
                index={c.index}
                side={c.side}
              />
            ))}
        </group>
      </group>
    </>
  );
}

function ReadySignal({ onReady }: { onReady?: () => void }) {
  const done = useRef(false);
  const fire = () => {
    if (done.current) return;
    done.current = true;
    requestAnimationFrame(() => onReady?.());
  };
  useFrame(fire);
  // Garantia: se o primeiro quadro atrasar, o pôster estático sai mesmo assim
  useEffect(() => {
    const id = setTimeout(fire, 1200);
    return () => clearTimeout(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return null;
}

type SceneProps = { mobile: boolean; active: boolean; onReady?: () => void };

export default function BuswayScene({ mobile, active, onReady }: SceneProps) {
  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      story.pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
      story.pointer.y = -((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  return (
    <Canvas
      dpr={mobile ? [1, 1.5] : [1, 2]}
      frameloop={!active ? "never" : mobile ? "demand" : "always"}
      camera={{ fov: 30, near: 0.1, far: 60, position: [0, 0.5, 9] }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance", toneMapping: THREE.ACESFilmicToneMapping, toneMappingExposure: 1.05 }}
      style={{ position: "absolute", inset: 0 }}
      aria-hidden="true"
    >
      <Suspense fallback={null}>
        <StudioEnvironment resolution={mobile ? 128 : 256} tone="light" />
        <Rig mobile={mobile} showCallouts={!mobile} />
        {!mobile && (
          <ContactShadows position={[0, -1.15, 0]} opacity={0.32} scale={11} blur={2.6} far={3} resolution={512} color="#24123a" frames={Infinity} />
        )}
        <ReadySignal onReady={onReady} />
        {mobile && active && <FrameLimiter fps={30} />}
      </Suspense>
    </Canvas>
  );
}
