import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";

/** Textura procedural de alumínio escovado (estrias longitudinais). */
function createBrushedCanvas(size = 512, contrast = 1) {
  const c = document.createElement("canvas");
  c.width = 64;
  c.height = size;
  const ctx = c.getContext("2d")!;
  // Base média
  ctx.fillStyle = "rgb(128,128,128)";
  ctx.fillRect(0, 0, c.width, c.height);
  // Estrias: cada linha horizontal da textura recebe um tom aleatório
  for (let y = 0; y < size; y++) {
    const fine = (Math.random() - 0.5) * 70 * contrast;
    const coarse = Math.sin(y * 0.045) * 10 * contrast + Math.sin(y * 0.31) * 6 * contrast;
    const v = Math.round(128 + fine + coarse);
    ctx.fillStyle = `rgb(${v},${v},${v})`;
    ctx.fillRect(0, y, c.width, 1);
  }
  return c;
}

let _brushed: THREE.CanvasTexture | null = null;
export function getBrushedTexture() {
  if (_brushed) return _brushed;
  const tex = new THREE.CanvasTexture(createBrushedCanvas(1024));
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.NoColorSpace;
  tex.anisotropy = 8;
  _brushed = tex;
  return tex;
}

/** Gradiente para o pulso de energia (alfa ao longo do comprimento). */
export function createPulseMaterial(color = "#a855f7") {
  return new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    uniforms: {
      uTime: { value: 0 },
      uIntensity: { value: 0 },
      uOffset: { value: 0 },
      uColor: { value: new THREE.Color(color) },
    },
    vertexShader: /* glsl */ `
      varying vec3 vPos;
      varying vec3 vNormal;
      varying vec3 vView;
      void main() {
        vPos = position;
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        vNormal = normalize(normalMatrix * normal);
        vView = normalize(-mv.xyz);
        gl_Position = projectionMatrix * mv;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uTime;
      uniform float uIntensity;
      uniform float uOffset;
      uniform vec3 uColor;
      varying vec3 vPos;
      varying vec3 vNormal;
      varying vec3 vView;
      void main() {
        // vPos.x varia ao longo do condutor (-L/2..L/2)
        float x = vPos.x * 0.22 - uTime * 0.38 + uOffset;
        float band = pow(0.5 + 0.5 * sin(x * 6.2831), 18.0);
        float fres = pow(1.0 - abs(dot(vNormal, vView)), 2.0);
        float a = (band * 0.6 + 0.05 + fres * 0.18) * uIntensity;
        gl_FragColor = vec4(uColor * a, a);
      }
    `,
  });
}

/** RoundedBox com UV remapeado para estrias sempre no eixo X (comprimento). */
const geoCache = new Map<string, THREE.BufferGeometry>();
export function roundedBox(w: number, h: number, d: number, r: number, seg = 4, uvScale = 1) {
  const key = [w, h, d, r, seg, uvScale].join("|");
  const hit = geoCache.get(key);
  if (hit) return hit;
  const g = new RoundedBoxGeometry(w, h, d, seg, Math.min(r, Math.min(w, h, d) / 2 - 1e-4));
  const pos = g.attributes.position as THREE.BufferAttribute;
  const uv = g.attributes.uv as THREE.BufferAttribute;
  for (let i = 0; i < pos.count; i++) {
    uv.setXY(i, pos.getX(i) * 0.12 * uvScale, (pos.getY(i) + pos.getZ(i)) * 1.6 * uvScale);
  }
  uv.needsUpdate = true;
  geoCache.set(key, g);
  return g;
}

export type MaterialSet = ReturnType<typeof createMaterials>;

export function createMaterials(quality: "high" | "low" = "high") {
  const brushed = getBrushedTexture();
  const high = quality === "high";

  // Alumínio extrudado escovado: reflexos alongados (anisotropia) e leve variação
  const aluminum = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color("#dfe3e8"),
    metalness: 1,
    roughness: 0.3,
    roughnessMap: brushed,
    bumpMap: brushed,
    bumpScale: 0.12,
    clearcoat: high ? 0.15 : 0,
    clearcoatRoughness: 0.4,
    anisotropy: high ? 0.85 : 0.4,
    envMapIntensity: 1.25,
  });

  const aluminumDark = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color("#a7b0ba"),
    metalness: 1,
    roughness: 0.42,
    roughnessMap: brushed,
    bumpMap: brushed,
    bumpScale: 0.25,
    envMapIntensity: 0.95,
  });

  const copper = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color("#ee9a68"),
    metalness: 1,
    roughness: 0.26,
    roughnessMap: brushed,
    clearcoat: high ? 0.5 : 0,
    clearcoatRoughness: 0.18,
    envMapIntensity: 1.15,
  });

  const insulation = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color("#2b2433"),
    metalness: 0,
    roughness: 0.38,
    clearcoat: high ? 0.8 : 0.3,
    clearcoatRoughness: 0.25,
    sheen: high ? 0.4 : 0,
    sheenColor: new THREE.Color("#6d3fa0"),
  });

  const polymer = new THREE.MeshStandardMaterial({
    color: new THREE.Color("#15121a"),
    metalness: 0,
    roughness: 0.62,
  });

  const steel = new THREE.MeshStandardMaterial({
    color: new THREE.Color("#e3e6ea"),
    metalness: 1,
    roughness: 0.22,
    envMapIntensity: 1.2,
  });

  const accent = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color("#752cb9"),
    metalness: 0.35,
    roughness: 0.28,
    clearcoat: 1,
    clearcoatRoughness: 0.12,
  });

  // Frisos sombreados das nervuras (simula a oclusão das canaletas do perfil)
  const groove = new THREE.MeshStandardMaterial({ color: new THREE.Color("#59606a"), metalness: 0.9, roughness: 0.5, envMapIntensity: 0.6 });
  // Tampa pintada das janelas de derivação (pintura eletrostática cinza)
  const paint = new THREE.MeshPhysicalMaterial({ color: new THREE.Color("#a9aaa8"), metalness: 0.05, roughness: 0.62, clearcoat: high ? 0.2 : 0, clearcoatRoughness: 0.6, envMapIntensity: 0.35 });
  const rubber = new THREE.MeshStandardMaterial({ color: new THREE.Color("#111014"), metalness: 0, roughness: 0.85 });
  const sticker = new THREE.MeshStandardMaterial({ color: new THREE.Color("#f2c218"), metalness: 0, roughness: 0.55 });
  const hole = new THREE.MeshBasicMaterial({ color: new THREE.Color("#120b08") });

  return { aluminum, aluminumDark, copper, insulation, polymer, steel, accent, groove, paint, rubber, sticker, hole };
}
