"use client";

import { useEffect, useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface CinematicSceneProps {
  onReady?: () => void;
}

const CAMERA_KEYFRAMES = [
  { t: 0.0, pos: new THREE.Vector3(1.85, 0.35, 6.2), look: new THREE.Vector3(-1.05, 0.05, 0) },
  { t: 0.24, pos: new THREE.Vector3(-2.15, 0.75, 7.1), look: new THREE.Vector3(0.45, 0.0, 0) },
  { t: 0.5, pos: new THREE.Vector3(0.45, 2.55, 6.9), look: new THREE.Vector3(0.0, -0.25, 0) },
  { t: 0.76, pos: new THREE.Vector3(-1.4, -0.45, 8.2), look: new THREE.Vector3(0.35, 0.0, 0) },
  { t: 1.0, pos: new THREE.Vector3(0.0, 0.3, 8.8), look: new THREE.Vector3(0.0, 0.0, 0) },
];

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
    gradient.addColorStop(0.35, "rgba(255, 255, 255, 0.55)");
    gradient.addColorStop(1, "rgba(255, 255, 255, 0)");
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, size, size);
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
}

function createParticleGeometry(): THREE.BufferGeometry {
  const rand = createSeededRandom(20261203);
  const count = 1600;
  const positions = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    const radius = 3.2 + rand() * 11.5;
    const theta = rand() * Math.PI * 2;
    const phi = Math.acos(2 * rand() - 1);
    positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
    positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta) * 0.72;
    positions[i * 3 + 2] = radius * Math.cos(phi);
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  return geo;
}

function sampleCameraPose(scrollProgress: number, outPos: THREE.Vector3, outLook: THREE.Vector3) {
  const clamped = Math.max(0, Math.min(1, scrollProgress));
  for (let i = 0; i < CAMERA_KEYFRAMES.length - 1; i++) {
    const a = CAMERA_KEYFRAMES[i];
    const b = CAMERA_KEYFRAMES[i + 1];
    if (clamped >= a.t && clamped <= b.t) {
      const localT = (clamped - a.t) / (b.t - a.t);
      const eased = localT * localT * (3 - 2 * localT);
      outPos.lerpVectors(a.pos, b.pos, eased);
      outLook.lerpVectors(a.look, b.look, eased);
      return;
    }
  }
  const last = CAMERA_KEYFRAMES[CAMERA_KEYFRAMES.length - 1];
  outPos.copy(last.pos);
  outLook.copy(last.look);
}

export function CinematicScene({ onReady }: CinematicSceneProps) {
  const rigRef = useRef<THREE.Group>(null);
  const coreRef = useRef<THREE.Mesh>(null);
  const cageRef = useRef<THREE.Mesh>(null);
  const ring1Ref = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);
  const ring3Ref = useRef<THREE.Mesh>(null);
  const dustRef = useRef<THREE.Points>(null);

  const scrollRef = useRef(0);
  const mouseRef = useRef({ x: 0, y: 0 });
  const targetPosRef = useRef(new THREE.Vector3());
  const targetLookRef = useRef(new THREE.Vector3());
  const smoothLookRef = useRef(new THREE.Vector3(-1.05, 0.05, 0));
  const readyFired = useRef(false);

  const particleTextureRef = useRef<THREE.CanvasTexture | null>(null);
  const [particleGeometry] = useState<THREE.BufferGeometry>(createParticleGeometry);

  useEffect(() => {
    const texture = createSoftParticleTexture();
    particleTextureRef.current = texture;
    if (dustRef.current) {
      const mat = dustRef.current.material as THREE.PointsMaterial;
      mat.map = texture;
      mat.needsUpdate = true;
    }

    const handleScroll = () => {
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      scrollRef.current = maxScroll > 0 ? window.scrollY / maxScroll : 0;
    };

    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouseRef.current.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("mousemove", handleMouseMove, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("mousemove", handleMouseMove);
      texture.dispose();
      particleGeometry.dispose();
    };
  }, [particleGeometry]);

  useFrame((state, delta) => {
    if (!readyFired.current) {
      readyFired.current = true;
      onReady?.();
    }

    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;
    const scroll = scrollRef.current;

    const targetPos = targetPosRef.current;
    const targetLook = targetLookRef.current;
    const smoothLook = smoothLookRef.current;

    sampleCameraPose(scroll, targetPos, targetLook);

    targetPos.x += mouseRef.current.x * 0.42;
    targetPos.y += mouseRef.current.y * 0.28;

    const cam = state.camera;
    const nx = THREE.MathUtils.damp(cam.position.x, targetPos.x, 3.2, dt);
    const ny = THREE.MathUtils.damp(cam.position.y, targetPos.y, 3.2, dt);
    const nz = THREE.MathUtils.damp(cam.position.z, targetPos.z, 3.2, dt);
    cam.position.set(nx, ny, nz);

    smoothLook.x = THREE.MathUtils.damp(smoothLook.x, targetLook.x, 3.5, dt);
    smoothLook.y = THREE.MathUtils.damp(smoothLook.y, targetLook.y, 3.5, dt);
    smoothLook.z = THREE.MathUtils.damp(smoothLook.z, targetLook.z, 3.5, dt);
    cam.lookAt(smoothLook);

    if (rigRef.current) {
      rigRef.current.rotation.y = THREE.MathUtils.damp(
        rigRef.current.rotation.y,
        mouseRef.current.x * 0.22 + scroll * Math.PI * 0.85,
        2.5,
        dt
      );
      rigRef.current.rotation.x = THREE.MathUtils.damp(
        rigRef.current.rotation.x,
        mouseRef.current.y * 0.14,
        2.5,
        dt
      );
    }

    if (coreRef.current) {
      coreRef.current.rotation.y = t * 0.14;
      coreRef.current.rotation.x = Math.sin(t * 0.22) * 0.25;
      const pulse = 1 + Math.sin(t * 0.8) * 0.02;
      coreRef.current.scale.setScalar(pulse);
    }

    if (cageRef.current) {
      cageRef.current.rotation.y = -t * 0.1;
      cageRef.current.rotation.z = t * 0.07;
      const expansion = 1.28 + Math.sin(scroll * Math.PI) * 0.18;
      cageRef.current.scale.setScalar(expansion);
    }

    if (ring1Ref.current) {
      ring1Ref.current.rotation.z = t * 0.12;
      ring1Ref.current.rotation.x = Math.PI * 0.38 + Math.sin(t * 0.3) * 0.06;
    }

    if (ring2Ref.current) {
      ring2Ref.current.rotation.z = -t * 0.09;
      ring2Ref.current.rotation.y = Math.PI * 0.25 + scroll * 1.4;
    }

    if (ring3Ref.current) {
      ring3Ref.current.rotation.x = -Math.PI * 0.44;
      ring3Ref.current.rotation.z = t * 0.05 - scroll * 0.8;
    }

    if (dustRef.current) {
      dustRef.current.rotation.y = t * 0.022 + scroll * 0.35;
      dustRef.current.rotation.x = Math.sin(t * 0.08) * 0.05;
    }
  });

  return (
    <>
      <color attach="background" args={["#000000"]} />
      <fog attach="fog" args={["#000000", 6.5, 19]} />

      <ambientLight intensity={0.22} color="#ffffff" />
      <directionalLight position={[6, 7, 5]} intensity={2.4} color="#ffffff" />
      <directionalLight position={[-6, -4, -3]} intensity={1.1} color="#a3a3a3" />
      <pointLight position={[0, 0, 3.5]} intensity={1.5} distance={10} color="#ffffff" />

      <group ref={rigRef} position={[0, 0, 0]}>
        <mesh ref={coreRef}>
          <icosahedronGeometry args={[1.18, 1]} />
          <meshStandardMaterial
            color="#0d0d0d"
            roughness={0.22}
            metalness={0.92}
            flatShading
          />
        </mesh>

        <mesh ref={cageRef}>
          <icosahedronGeometry args={[1.38, 2]} />
          <meshBasicMaterial
            color="#ffffff"
            wireframe
            transparent
            opacity={0.14}
          />
        </mesh>

        <mesh ref={ring1Ref}>
          <torusGeometry args={[2.15, 0.008, 12, 140]} />
          <meshBasicMaterial color="#ffffff" transparent opacity={0.26} />
        </mesh>

        <mesh ref={ring2Ref}>
          <torusGeometry args={[2.75, 0.006, 12, 160]} />
          <meshBasicMaterial color="#d4d4d4" transparent opacity={0.16} />
        </mesh>

        <mesh ref={ring3Ref}>
          <torusGeometry args={[3.45, 0.005, 12, 180]} />
          <meshBasicMaterial color="#a3a3a3" transparent opacity={0.1} />
        </mesh>
      </group>

      <points ref={dustRef} geometry={particleGeometry}>
        <pointsMaterial
          size={0.075}
          color="#ffffff"
          transparent
          opacity={0.55}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
          sizeAttenuation
        />
      </points>

      <gridHelper
        args={[36, 36, "#2a2a2a", "#121212"]}
        position={[0, -3.5, 0]}
      />
    </>
  );
}
