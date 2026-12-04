"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

interface CinematicSceneProps {
  onReady?: () => void;
}

type Pose = {
  x: number; // fraction of half viewport width (-1..1)
  y: number; // fraction of half viewport height (-1..1)
  z: number;
  s: number;
  rx: number;
  ry: number;
  rz: number;
  opacity: number;
};

const TAU = Math.PI * 2;

const POSES: Record<string, Pose> = {
  hero:       { x: 0.48,  y: 0.02,  z: 0.0,  s: 1.05, rx: 0.14,  ry: 0.0,        rz: 0.08,  opacity: 1.0 },
  about:      { x: -0.46, y: 0.12,  z: -1.6, s: 0.88, rx: 0.28,  ry: TAU * 0.45, rz: -0.1,  opacity: 0.55 },
  experience: { x: -0.54, y: -0.06, z: -1.2, s: 0.92, rx: -0.18, ry: TAU * 0.95, rz: 0.12,  opacity: 0.65 },
  skills:     { x: 0.0,   y: 0.04,  z: -2.8, s: 1.22, rx: 0.34,  ry: TAU * 1.45, rz: 0.0,   opacity: 0.48 },
  projects:   { x: 0.5,   y: 0.24,  z: -2.0, s: 0.82, rx: -0.22, ry: TAU * 1.95, rz: -0.08, opacity: 0.52 },
  contact:    { x: 0.0,   y: 0.0,   z: -1.8, s: 1.05, rx: 0.1,   ry: TAU * 2.45, rz: 0.04,  opacity: 0.55 },
};

const POSE_KEYS = Object.keys(POSES.hero) as (keyof Pose)[];

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));

const smoothstep = (a: number, b: number, v: number) => {
  const t = clamp01((v - a) / (b - a));
  return t * t * (3 - 2 * t);
};

function mixPose(a: Pose, b: Pose, k: number): Pose {
  const out = {} as Pose;
  for (const key of POSE_KEYS) {
    out[key] = a[key] + (b[key] - a[key]) * k;
  }
  return out;
}

function samplePose(): Pose {
  const els = Array.from(document.querySelectorAll<HTMLElement>("[data-scene]"));
  if (!els.length) return POSES.hero;
  const mid = window.innerHeight * 0.5;
  let i = 0;
  for (let k = 0; k < els.length; k++) {
    if (els[k].getBoundingClientRect().top <= mid) i = k;
  }
  const rect = els[i].getBoundingClientRect();
  const t = rect.height > 0 ? clamp01((mid - rect.top) / rect.height) : 0;
  const a = POSES[els[i].dataset.scene ?? "hero"] ?? POSES.hero;
  const next = els[i + 1];
  if (!next) return a;
  const b = POSES[next.dataset.scene ?? "hero"] ?? a;
  return mixPose(a, b, smoothstep(0.48, 1, t));
}

function createSeededRandom(seed: number) {
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function createSoftParticleTexture(): THREE.CanvasTexture {
  const size = 64;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    const gradient = ctx.createRadialGradient(
      size / 2,
      size / 2,
      0,
      size / 2,
      size / 2,
      size / 2
    );
    gradient.addColorStop(0, "rgba(255, 255, 255, 1)");
    gradient.addColorStop(0.35, "rgba(255, 255, 255, 0.6)");
    gradient.addColorStop(1, "rgba(255, 255, 255, 0)");
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, size, size);
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
}

function createParticleGeometry(): THREE.BufferGeometry {
  const rand = createSeededRandom(20261204);
  const count = 1800;
  const positions = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    positions[i * 3] = (rand() - 0.5) * 34;
    positions[i * 3 + 1] = (rand() - 0.5) * 26;
    positions[i * 3 + 2] = (rand() - 0.5) * 20 - 2;
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  return geo;
}

export function CinematicScene({ onReady }: CinematicSceneProps) {
  const { gl, camera } = useThree();

  const pivotRef = useRef<THREE.Group>(null);
  const coreRef = useRef<THREE.Mesh>(null);
  const innerCoreRef = useRef<THREE.Mesh>(null);
  const cageRef = useRef<THREE.Mesh>(null);
  const ring1Ref = useRef<THREE.Group>(null);
  const ring2Ref = useRef<THREE.Group>(null);
  const ring3Ref = useRef<THREE.Group>(null);
  const dustRef = useRef<THREE.Points>(null);

  const coreMatRef = useRef<THREE.MeshPhysicalMaterial>(null);
  const cageMatRef = useRef<THREE.MeshBasicMaterial>(null);
  const ring1MatRef = useRef<THREE.MeshBasicMaterial>(null);
  const ring2MatRef = useRef<THREE.MeshBasicMaterial>(null);
  const ring3MatRef = useRef<THREE.MeshBasicMaterial>(null);

  const mouseRef = useRef({ x: 0, y: 0, smx: 0, smy: 0 });
  const curPoseRef = useRef<Pose>({ ...POSES.hero });
  const scrollStateRef = useRef({ lastY: 0, vel: 0 });
  const introStartRef = useRef<number>(-1);
  const readyFiredRef = useRef(false);

  const particleGeometry = useMemo(() => createParticleGeometry(), []);

  useEffect(() => {
    // Studio environment reflections for crisp chrome & obsidian contrast
    const pmrem = new THREE.PMREMGenerator(gl);
    const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    if (coreMatRef.current) {
      coreMatRef.current.envMap = envTex;
      coreMatRef.current.needsUpdate = true;
    }

    const particleTex = createSoftParticleTexture();
    if (dustRef.current) {
      const mat = dustRef.current.material as THREE.PointsMaterial;
      mat.map = particleTex;
      mat.needsUpdate = true;
    }

    const onMouseMove = (e: PointerEvent) => {
      mouseRef.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouseRef.current.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };

    const onPortfolioReady = () => {
      if (introStartRef.current < 0) {
        introStartRef.current = performance.now() / 1000;
      }
    };

    window.addEventListener("pointermove", onMouseMove, { passive: true });
    window.addEventListener("portfolio:ready", onPortfolioReady);
    const fallback = window.setTimeout(onPortfolioReady, 2500);

    return () => {
      window.clearTimeout(fallback);
      window.removeEventListener("pointermove", onMouseMove);
      window.removeEventListener("portfolio:ready", onPortfolioReady);
      envTex.dispose();
      pmrem.dispose();
      particleTex.dispose();
      particleGeometry.dispose();
    };
  }, [gl, particleGeometry]);

  useFrame((state, delta) => {
    if (!readyFiredRef.current) {
      readyFiredRef.current = true;
      onReady?.();
    }

    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;
    const nowSec = performance.now() / 1000;

    // Interpolate pose toward current section
    const target = samplePose();
    const cur = curPoseRef.current;
    const k = 1 - Math.exp(-dt * 4.8);
    for (const key of POSE_KEYS) {
      cur[key] += (target[key] - cur[key]) * k;
    }

    // Scroll velocity tilt
    const sy = window.scrollY;
    const sState = scrollStateRef.current;
    const instantVel = (sy - sState.lastY) / Math.max(dt, 0.001);
    sState.vel += (instantVel - sState.vel) * Math.min(1, dt * 8);
    sState.lastY = sy;
    const velTilt = THREE.MathUtils.clamp(sState.vel * 0.00028, -0.42, 0.42);

    // Smooth mouse parallax
    const m = mouseRef.current;
    m.smx += (m.x - m.smx) * Math.min(1, dt * 4);
    m.smy += (m.y - m.smy) * Math.min(1, dt * 4);

    // Zoom-out settle on intro (starts slightly closer/larger and zooms out smoothly into its right-hand spot)
    const introProgress =
      introStartRef.current < 0
        ? 0
        : 1 - Math.pow(1 - clamp01((nowSec - introStartRef.current) / 1.45), 3);

    const perspCam = camera as THREE.PerspectiveCamera;
    const aspect = perspCam.aspect || 1;
    const mobile = aspect < 0.9;
    const vh = 2 * Math.tan(THREE.MathUtils.degToRad(perspCam.fov / 2)) * perspCam.position.z;
    const vw = vh * aspect;

    const worldX = cur.x * (mobile ? 0.25 : 1) * (vw / 2) + m.smx * 0.28;
    const mobileLift = mobile && cur.opacity > 0.8 ? 0.26 : 0;
    const worldY = (cur.y + mobileLift) * (vh / 2) + m.smy * 0.2;

    if (pivotRef.current) {
      pivotRef.current.position.set(worldX, worldY, cur.z);

      // Zoom-out settle: starts at 1.38x and eases down to 1.0x as preloader exits
      const zoomSettle = 1.38 - 0.38 * introProgress;
      const baseScale = mobile ? cur.s * 0.72 : cur.s;
      pivotRef.current.scale.setScalar(baseScale * zoomSettle);

      pivotRef.current.rotation.set(
        cur.rx + velTilt - m.smy * 0.22,
        cur.ry - (1 - introProgress) * Math.PI * 0.9 + m.smx * 0.32,
        cur.rz
      );
    }

    const op = cur.opacity * (0.2 + 0.8 * introProgress);
    if (coreMatRef.current) coreMatRef.current.opacity = op;
    if (cageMatRef.current) cageMatRef.current.opacity = 0.26 * op;
    if (ring1MatRef.current) ring1MatRef.current.opacity = 0.45 * op;
    if (ring2MatRef.current) ring2MatRef.current.opacity = 0.3 * op;
    if (ring3MatRef.current) ring3MatRef.current.opacity = 0.18 * op;

    if (coreRef.current) {
      coreRef.current.rotation.y = t * 0.22;
      coreRef.current.rotation.x = Math.sin(t * 0.35) * 0.24;
      const pulse = 1 + Math.sin(t * 1.1) * 0.025;
      coreRef.current.scale.setScalar(pulse);
    }

    if (innerCoreRef.current) {
      innerCoreRef.current.rotation.y = -t * 0.35;
      innerCoreRef.current.rotation.z = t * 0.25;
      const innerPulse = 0.56 + Math.sin(t * 1.8) * 0.04;
      innerCoreRef.current.scale.setScalar(innerPulse);
    }

    if (cageRef.current) {
      cageRef.current.rotation.y = -t * 0.14;
      cageRef.current.rotation.z = t * 0.1;
    }

    if (ring1Ref.current) {
      ring1Ref.current.rotation.z = t * 0.32;
      ring1Ref.current.rotation.x = Math.PI * 0.38 + Math.sin(t * 0.4) * 0.08;
    }

    if (ring2Ref.current) {
      ring2Ref.current.rotation.z = -t * 0.24;
      ring2Ref.current.rotation.y = Math.PI * 0.28 + Math.cos(t * 0.3) * 0.12;
    }

    if (ring3Ref.current) {
      ring3Ref.current.rotation.x = -Math.PI * 0.44;
      ring3Ref.current.rotation.z = t * 0.16;
    }

    if (dustRef.current) {
      dustRef.current.rotation.y = t * 0.02 + sy * 0.00025;
      dustRef.current.rotation.x = sy * 0.0001;
    }
  });

  return (
    <>
      <color attach="background" args={["#000000"]} />
      <fog attach="fog" args={["#000000", 11, 28]} />

      <ambientLight intensity={0.45} color="#ffffff" />
      <directionalLight position={[6, 7, 8]} intensity={3.2} color="#ffffff" />
      <directionalLight position={[-6, -4, 4]} intensity={1.8} color="#d4d4d4" />
      <pointLight position={[2, 1, 6]} intensity={35} distance={18} color="#ffffff" />

      <group ref={pivotRef}>
        {/* Faceted Chrome / Obsidian Sculpted Core */}
        <mesh ref={coreRef}>
          <icosahedronGeometry args={[1.22, 1]} />
          <meshPhysicalMaterial
            ref={coreMatRef}
            color="#d4d4d4"
            emissive="#1a1a1a"
            roughness={0.2}
            metalness={0.78}
            clearcoat={1}
            clearcoatRoughness={0.08}
            envMapIntensity={1.9}
            flatShading
            transparent
          />
        </mesh>

        {/* Inner Luminous Core */}
        <mesh ref={innerCoreRef}>
          <octahedronGeometry args={[1.0, 0]} />
          <meshBasicMaterial color="#ffffff" wireframe transparent opacity={0.45} />
        </mesh>

        {/* Outer Architectural Wireframe Lattice */}
        <mesh ref={cageRef}>
          <icosahedronGeometry args={[1.55, 2]} />
          <meshBasicMaterial
            ref={cageMatRef}
            color="#ffffff"
            wireframe
            transparent
            opacity={0.26}
          />
        </mesh>

        {/* Ring 1 + Orbital Node */}
        <group ref={ring1Ref}>
          <mesh>
            <torusGeometry args={[2.12, 0.012, 12, 160]} />
            <meshBasicMaterial ref={ring1MatRef} color="#ffffff" transparent opacity={0.45} />
          </mesh>
          <mesh position={[2.12, 0, 0]}>
            <sphereGeometry args={[0.055, 16, 16]} />
            <meshBasicMaterial color="#ffffff" />
          </mesh>
        </group>

        {/* Ring 2 + Orbital Node */}
        <group ref={ring2Ref}>
          <mesh>
            <torusGeometry args={[2.62, 0.009, 12, 180]} />
            <meshBasicMaterial ref={ring2MatRef} color="#e5e5e5" transparent opacity={0.3} />
          </mesh>
          <mesh position={[-2.62, 0, 0]}>
            <sphereGeometry args={[0.045, 16, 16]} />
            <meshBasicMaterial color="#ffffff" />
          </mesh>
        </group>

        {/* Ring 3 */}
        <group ref={ring3Ref}>
          <mesh>
            <torusGeometry args={[3.15, 0.007, 12, 180]} />
            <meshBasicMaterial ref={ring3MatRef} color="#a3a3a3" transparent opacity={0.18} />
          </mesh>
        </group>
      </group>

      {/* Atmospheric Starfield Dust */}
      <points ref={dustRef} geometry={particleGeometry}>
        <pointsMaterial
          size={0.085}
          color="#ffffff"
          transparent
          opacity={0.55}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
          sizeAttenuation
        />
      </points>

      <gridHelper
        args={[44, 44, "#242424", "#101010"]}
        position={[0, -4.4, 0]}
      />
    </>
  );
}
