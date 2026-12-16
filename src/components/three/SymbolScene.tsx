"use client";
import { Suspense, useMemo, useRef } from "react";
import * as THREE from "three";
import { Canvas, useFrame } from "@react-three/fiber";
import { SVGLoader } from "three/examples/jsm/loaders/SVGLoader.js";
import { BRAND_PATHS as P } from "@/components/brand/paths";
import { StudioEnvironment } from "./StudioLights";
import { getBrushedTexture } from "./materials";
import { story } from "@/lib/story";

function extrude(d: string, depth: number) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg"><path d="${d}"/></svg>`;
  const data = new SVGLoader().parse(svg);
  const shapes = data.paths.flatMap((p) => SVGLoader.createShapes(p));
  const geo = new THREE.ExtrudeGeometry(shapes, {
    depth,
    bevelEnabled: true,
    bevelThickness: 3.2,
    bevelSize: 2.6,
    bevelOffset: -2.6,
    bevelSegments: 4,
    curveSegments: 24,
  });
  // UV para estrias horizontais (alumínio escovado)
  const pos = geo.attributes.position as THREE.BufferAttribute;
  const uv = geo.attributes.uv as THREE.BufferAttribute;
  for (let i = 0; i < pos.count; i++) uv.setXY(i, pos.getX(i) * 0.004, (pos.getY(i) + pos.getZ(i)) * 0.012);
  uv.needsUpdate = true;
  geo.computeVertexNormals();
  return geo;
}

function Symbol3D({ progress }: { progress: { current: number } }) {
  const group = useRef<THREE.Group>(null);
  const tri = useRef<THREE.Mesh>(null);
  const smoothP = useRef(0);
  const ptr = useRef({ x: 0, y: 0 });

  const { mGeo, tGeo } = useMemo(() => {
    const mGeo = extrude(P.M, 34);
    const tGeo = extrude(P.T, 30);
    // centraliza no espaço do símbolo (viewBox 204..429 × 0..150)
    const cx = 316.5;
    const cy = 75;
    mGeo.translate(-cx, -cy, -17);
    tGeo.translate(-cx, -cy, -15);
    return { mGeo, tGeo };
  }, []);

  const mats = useMemo(() => {
    const brushed = getBrushedTexture();
    return {
      metal: new THREE.MeshPhysicalMaterial({
        color: "#dfe3e8",
        metalness: 1,
        roughness: 0.3,
        roughnessMap: brushed,
        bumpMap: brushed,
        bumpScale: 0.3,
        clearcoat: 0.4,
        clearcoatRoughness: 0.2,
        anisotropy: 0.6,
      }),
      violet: new THREE.MeshPhysicalMaterial({
        color: "#752cb9",
        metalness: 0.55,
        roughness: 0.22,
        clearcoat: 1,
        clearcoatRoughness: 0.08,
        envMapIntensity: 1.3,
      }),
    };
  }, []);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 1 / 30);
    smoothP.current = THREE.MathUtils.damp(smoothP.current, progress.current, 6, dt);
    ptr.current.x = THREE.MathUtils.damp(ptr.current.x, story.pointer.x, 3, dt);
    ptr.current.y = THREE.MathUtils.damp(ptr.current.y, story.pointer.y, 3, dt);
    const p = smoothP.current;
    const t = state.clock.elapsedTime;
    if (group.current) {
      group.current.rotation.y = THREE.MathUtils.lerp(-0.62, 0.42, p) + ptr.current.x * 0.12;
      group.current.rotation.x = THREE.MathUtils.lerp(0.18, -0.06, p) - ptr.current.y * 0.06;
      group.current.position.y = Math.sin(t * 0.5) * 0.04;
    }
    if (tri.current) {
      // o triângulo se encaixa no topo do símbolo conforme o scroll
      const e = THREE.MathUtils.smootherstep(p, 0.0, 0.45);
      tri.current.position.y = -(1 - e) * 55;
      tri.current.position.z = (1 - e) * 30;
      tri.current.rotation.z = (1 - e) * -0.25;
    }
  });

  return (
    <group ref={group} scale={[0.021, -0.021, 0.021]}>
      <mesh geometry={mGeo} material={mats.metal} />
      <mesh ref={tri} geometry={tGeo} material={mats.violet} />
    </group>
  );
}

export default function SymbolScene({ progress, active, mobile }: { progress: { current: number }; active: boolean; mobile: boolean }) {
  return (
    <Canvas
      dpr={mobile ? [1, 1.5] : [1, 2]}
      frameloop={active ? "always" : "never"}
      camera={{ fov: 28, position: [0, 0.2, mobile ? 13 : 14] }}
      gl={{ antialias: true, alpha: true, toneMapping: THREE.ACESFilmicToneMapping, toneMappingExposure: 1.1 }}
      aria-hidden="true"
    >
      <Suspense fallback={null}>
        <StudioEnvironment resolution={mobile ? 128 : 256} tone="light" />
        <directionalLight position={[-5, 3, -3]} intensity={2.2} color="#a855f7" />
        <directionalLight position={[4, 5, 6]} intensity={0.8} />
        <Symbol3D progress={progress} />
      </Suspense>
    </Canvas>
  );
}
