"use client";
import { forwardRef, useImperativeHandle, useMemo, useRef } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";
import { createMaterials, createPulseMaterial, roundedBox } from "./materials";

/**
 * Barramento blindado procedural (ilustrativo).
 * Cada componente é um grupo independente com posição-base e vetor de
 * explosão, permitindo a vista explodida controlada pelo scroll.
 * Não representa projeto executivo nem especificação de fabricante.
 */

export const BUSWAY = {
  L: 5.2, // comprimento do invólucro
  W: 0.86, // largura (z)
  H: 0.6, // altura (y)
  t: 0.045, // espessura das chapas
  jointX: -1.25,
};

export type BuswayControls = {
  explode: number; // 0..1
  energy: number; // 0..1
};

export type BuswayHandle = { controls: BuswayControls };

type V3 = [number, number, number];
type PartDef = { base: V3; off: V3; delay: number };

const smooth = (t: number) => t * t * (3 - 2 * t);
const clamp01 = (v: number) => Math.min(1, Math.max(0, v));

function Hex({ r = 0.035, h = 0.03, material }: { r?: number; h?: number; material: THREE.Material }) {
  return (
    <group>
      <mesh material={material} castShadow>
        <cylinderGeometry args={[r, r, h, 6]} />
      </mesh>
      <mesh material={material} position={[0, -h / 2 - 0.006, 0]}>
        <cylinderGeometry args={[r * 1.25, r * 1.25, 0.012, 24]} />
      </mesh>
    </group>
  );
}

type Props = {
  quality?: "high" | "low";
  initial?: Partial<BuswayControls>;
};

export const BuswayModel = forwardRef<BuswayHandle, Props>(function BuswayModel(
  { quality = "high", initial },
  ref,
) {
  const { L, W, H, t, jointX } = BUSWAY;
  const seg = quality === "high" ? 5 : 2;
  const m = useMemo(() => createMaterials(quality), [quality]);
  const controls = useRef<BuswayControls>({ explode: 0, energy: 0, ...initial });
  useImperativeHandle(ref, () => ({ controls: controls.current }), []);

  const partRefs = useRef<(THREE.Group | null)[]>([]);
  const parts: PartDef[] = [];
  const reg = (def: PartDef) => {
    const i = parts.length;
    parts.push(def);
    return {
      ref: (el: THREE.Group | null) => {
        partRefs.current[i] = el;
      },
      position: def.base,
    };
  };

  const bars = useMemo(() => [-0.255, -0.085, 0.085, 0.255], []);
  const barLen = L + 0.34; // de -L/2+0.02 até L/2+0.36 (expostos na frente)
  const barCenterX = 0.19;
  const pulseMats = useMemo(() => bars.map((_, i) => {
    const mat = createPulseMaterial(i % 2 ? "#a855f7" : "#8b3fd1");
    mat.uniforms.uOffset.value = i * 0.21;
    return mat;
  }), [bars]);

  useFrame((state) => {
    const { explode, energy } = controls.current;
    for (let i = 0; i < parts.length; i++) {
      const g = partRefs.current[i];
      if (!g) continue;
      const p = parts[i];
      const e = smooth(clamp01((explode - p.delay) / (1 - p.delay)));
      g.position.set(p.base[0] + p.off[0] * e, p.base[1] + p.off[1] * e, p.base[2] + p.off[2] * e);
    }
    const time = state.clock.elapsedTime;
    for (const mat of pulseMats) {
      mat.uniforms.uTime.value = time;
      mat.uniforms.uIntensity.value = energy;
    }
  });

  const plateLen = L;
  const halfT = t / 2;
  const sideH = H - 2 * t;
  const jw = 0.28; // largura da luva de junção
  const jt = 0.032;

  return (
    <group>
      {/* ── Estrutura metálica: tampa superior ── */}
      <group {...reg({ base: [0, H / 2 - halfT, 0], off: [0, 0.62, 0], delay: 0 })}>
        <mesh geometry={roundedBox(plateLen, t, W, 0.018, seg)} material={m.aluminum} castShadow receiveShadow />
        {[-0.22, 0.22].map((z) => (
          <mesh key={z} position={[0, t / 2 + 0.006, z]} geometry={roundedBox(plateLen - 0.12, 0.014, 0.05, 0.006, 2)} material={m.aluminum} />
        ))}
        {/* rebites de fixação ao longo das bordas */}
        {[-0.4, 0.4].flatMap((z) =>
          Array.from({ length: 10 }, (_, k) => -L / 2 + 0.25 + k * 0.52).filter((x) => Math.abs(x - jointX) > 0.25).map((x) => (
            <mesh key={`${z}${x}`} position={[x, t / 2 + 0.004, z]} material={m.steel}>
              <sphereGeometry args={[0.016, 12, 6, 0, Math.PI * 2, 0, Math.PI / 2]} />
            </mesh>
          )),
        )}
      </group>

      {/* tampa inferior */}
      <group {...reg({ base: [0, -H / 2 + halfT, 0], off: [0, -0.62, 0], delay: 0 })}>
        <mesh geometry={roundedBox(plateLen, t, W, 0.018, seg)} material={m.aluminum} receiveShadow castShadow />
      </group>

      {/* laterais: perfil extrudado com nervuras + janelas de derivação */}
      {[-1, 1].map((s) => (
        <group key={`side${s}`} {...reg({ base: [0, 0, s * (W / 2 - halfT)], off: [0, 0, s * 0.62], delay: 0.06 })}>
          <mesh geometry={roundedBox(plateLen - 0.004, sideH + 0.002, t, 0.016, seg)} material={m.aluminum} castShadow />
          {/* nervuras do perfil, separadas por canaletas sombreadas */}
          {[-0.2, -0.1, 0.1, 0.2].map((y) => (
            <mesh key={y} position={[0, y, s * (t / 2 + 0.012)]} geometry={roundedBox(plateLen - 0.06, 0.05, 0.024, 0.008, 2)} material={m.aluminum} />
          ))}
          {[-0.15, 0.15].map((y) => (
            <mesh key={`g${y}`} position={[0, y, s * (t / 2 + 0.002)]} geometry={roundedBox(plateLen - 0.06, 0.03, 0.004, 0.001, 1)} material={m.groove} />
          ))}
          {/* janelas de derivação (plug-in) com tampa, vedação e parafusos */}
          {[0.15, 1.35].map((x) => (
            <group key={`tap${x}`} position={[x, 0, s * (t / 2 + 0.026)]}>
              <mesh geometry={roundedBox(0.48, 0.27, 0.014, 0.012, 2)} material={m.rubber} />
              <mesh position={[0, 0, s * 0.012]} geometry={roundedBox(0.46, 0.25, 0.018, 0.02, 3)} material={m.paint} castShadow />
              {[-0.19, 0.19].map((sx) => (
                <group key={sx} position={[sx, 0, s * 0.024]} rotation={[s * Math.PI / 2, 0, 0]}>
                  <Hex r={0.016} h={0.012} material={m.steel} />
                </group>
              ))}
              {/* etiqueta de risco elétrico */}
              <mesh position={[-0.12, 0.04, s * 0.0225]} rotation={[0, s > 0 ? 0 : Math.PI, Math.PI / 2]}>
                <circleGeometry args={[0.042, 3]} />
                <primitive object={m.sticker} attach="material" />
              </mesh>
            </group>
          ))}
          {/* filete de identidade */}
          <mesh position={[L / 2 - 0.62, 0, s * (t / 2 + 0.026)]} geometry={roundedBox(0.5, 0.012, 0.006, 0.003, 1)} material={m.accent} />
        </group>
      ))}

      {/* tampa traseira */}
      <group {...reg({ base: [-L / 2 - 0.012, 0, 0], off: [-0.5, 0, 0], delay: 0.1 })}>
        <mesh geometry={roundedBox(0.03, H + 0.01, W + 0.01, 0.012, seg)} material={m.aluminumDark} />
      </group>

      {/* ── Moldura frontal + parafusos ── */}
      <group {...reg({ base: [L / 2 + 0.012, 0, 0], off: [0.58, 0, 0], delay: 0.12 })}>
        {[1, -1].map((s) => (
          <mesh key={`fh${s}`} position={[0, s * (H / 2 - 0.01), 0]} geometry={roundedBox(0.05, 0.075, W + 0.05, 0.016, seg)} material={m.aluminumDark} />
        ))}
        {[1, -1].map((s) => (
          <mesh key={`fv${s}`} position={[0, 0, s * (W / 2 - 0.01)]} geometry={roundedBox(0.05, H + 0.05, 0.075, 0.016, seg)} material={m.aluminumDark} />
        ))}
        {[
          [H / 2 - 0.012, W / 2 - 0.012],
          [H / 2 - 0.012, -W / 2 + 0.012],
          [-H / 2 + 0.012, W / 2 - 0.012],
          [-H / 2 + 0.012, -W / 2 + 0.012],
        ].map(([y, z], i) => (
          <group key={i} position={[0.035, y, z]} rotation={[0, 0, -Math.PI / 2]}>
            <Hex r={0.022} h={0.022} material={m.steel} />
          </group>
        ))}
      </group>

      {/* ── Luva de junção (elementos de fixação) ── */}
      <group {...reg({ base: [jointX, H / 2 + jt / 2, 0], off: [0, 1.0, 0], delay: 0.18 })}>
        <mesh geometry={roundedBox(jw, jt, W + 0.07, 0.012, seg)} material={m.aluminumDark} castShadow />
      </group>
      <group {...reg({ base: [jointX, -H / 2 - jt / 2, 0], off: [0, -1.0, 0], delay: 0.18 })}>
        <mesh geometry={roundedBox(jw, jt, W + 0.07, 0.012, seg)} material={m.aluminumDark} />
      </group>
      {[-1, 1].map((s) => (
        <group key={`js${s}`} {...reg({ base: [jointX, 0, s * (W / 2 + jt / 2)], off: [0, 0, s * 0.95], delay: 0.2 })}>
          <mesh geometry={roundedBox(jw, H + 0.005, jt, 0.012, seg)} material={m.aluminumDark} />
          {[-0.17, 0.17].map((y) => (
            <group key={y} position={[0, y, s * (jt / 2 + 0.012)]} rotation={[s * Math.PI / 2, 0, 0]}>
              <Hex r={0.026} h={0.024} material={m.steel} />
            </group>
          ))}
        </group>
      ))}
      {/* parafusos passantes da junção */}
      <group {...reg({ base: [jointX, H / 2 + jt + 0.012, 0], off: [0, 1.45, 0], delay: 0.24 })}>
        {[-0.07, 0.07].flatMap((x) =>
          [-0.3, -0.1, 0.1, 0.3].map((z) => (
            <group key={`${x}${z}`} position={[x, 0, z]}>
              <Hex r={0.028} h={0.026} material={m.steel} />
              <mesh position={[0, -0.25, 0]} material={m.steel}>
                <cylinderGeometry args={[0.012, 0.012, 0.46, 12]} />
              </mesh>
            </group>
          )),
        )}
      </group>

      {/* ── Condutores de cobre + isolamento ── */}
      {bars.map((z, i) => (
        <group key={`bar${i}`} {...reg({ base: [0, 0, z], off: [0.18, 0, z * 1.25], delay: 0.3 })}>
          {/* cobre */}
          <mesh position={[barCenterX, 0, 0]} geometry={roundedBox(barLen, 0.38, 0.044, 0.012, seg)} material={m.copper} castShadow />
          {/* furos de conexão na ponta exposta */}
          {[-0.09, 0.09].map((y) => (
            <mesh key={y} position={[L / 2 + 0.24, y, 0]} rotation={[Math.PI / 2, 0, 0]} material={m.hole}>
              <cylinderGeometry args={[0.028, 0.028, 0.047, 20]} />
            </mesh>
          ))}
          {/* fluxo de energia (conceitual) */}
          <mesh position={[barCenterX, 0, 0]} geometry={roundedBox(barLen + 0.01, 0.445, 0.08, 0.03, 2)} material={pulseMats[i]} renderOrder={2} />
        </group>
      ))}
      {bars.map((z, i) => (
        <group key={`ins${i}`} {...reg({ base: [0.03, 0, z], off: [-0.45, 0, z * 1.25], delay: 0.36 })}>
          <mesh geometry={roundedBox(L + 0.1, 0.41, 0.06, 0.02, seg)} material={m.insulation} />
        </group>
      ))}

      {/* espaçadores isolantes frontais */}
      <group {...reg({ base: [L / 2 - 0.04, 0, 0], off: [0.9, 0, 0], delay: 0.34 })}>
        {[-0.34, -0.17, 0, 0.17, 0.34].map((z) => (
          <mesh key={z} position={[0, 0, z]} geometry={roundedBox(0.06, H - 2 * t - 0.02, 0.07, 0.012, 2)} material={m.polymer} />
        ))}
      </group>
    </group>
  );
});
