"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

interface CinematicSceneProps {
  onReady?: () => void;
}

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));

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
  const count = 1900;
  const positions = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    const radius = 4.2 + rand() * 18.0;
    const theta = rand() * Math.PI * 2;
    const phi = Math.acos(2 * rand() - 1);
    positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
    positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta) * 0.78;
    positions[i * 3 + 2] = radius * Math.cos(phi);
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  return geo;
}

interface ShardDatum {
  angle: number;
  radius: number;
  yOffset: number;
  speed: number;
  scale: number;
  tilt: number;
}

function createShardData(): ShardDatum[] {
  const rand = createSeededRandom(9091);
  return Array.from({ length: 24 }, (_, i) => ({
    angle: (i / 24) * Math.PI * 2 + rand() * 0.25,
    radius: 2.3 + rand() * 2.1,
    yOffset: (rand() - 0.5) * 1.4,
    speed: (0.14 + rand() * 0.22) * (i % 2 === 0 ? 1 : -1),
    scale: 0.055 + rand() * 0.065,
    tilt: rand() * Math.PI,
  }));
}

export function CinematicScene({ onReady }: CinematicSceneProps) {
  const { gl } = useThree();

  const monumentRef = useRef<THREE.Group>(null);
  const coreRef = useRef<THREE.Mesh>(null);
  const innerCoreRef = useRef<THREE.Mesh>(null);
  const cageRef = useRef<THREE.Mesh>(null);
  const ring1Ref = useRef<THREE.Group>(null);
  const ring2Ref = useRef<THREE.Group>(null);
  const ring3Ref = useRef<THREE.Group>(null);
  const meridianRef = useRef<THREE.Mesh>(null);
  const shardGroupRef = useRef<THREE.Group>(null);
  const dustRef = useRef<THREE.Points>(null);
  const coreMatRef = useRef<THREE.MeshPhysicalMaterial>(null);

  const scrollRef = useRef({ target: 0, smooth: 0, lastY: 0, vel: 0 });
  const mouseRef = useRef({ x: 0, y: 0, smx: 0, smy: 0 });
  const introStartRef = useRef<number>(-1);
  const readyFiredRef = useRef(false);

  const camPosOutRef = useRef(new THREE.Vector3());
  const lookOutRef = useRef(new THREE.Vector3());
  const smoothLookRef = useRef(new THREE.Vector3(-2.3, 0, 0));

  // Continuous 3D Cinema Camera Dolly & LookAt splines (Hero -> About -> Experience -> Skills -> Projects -> Contact)
  const { posCurve, lookCurve } = useMemo(() => {
    const pos = new THREE.CatmullRomCurve3(
      [
        new THREE.Vector3(-3.35, 0.22, 10.2), // 0.00 Hero: monument sits crisply on the right
        new THREE.Vector3(2.8, 1.7, 13.4),    // 0.20 About: sweeps wide & diagonal behind portrait
        new THREE.Vector3(-2.4, -2.2, 9.0),   // 0.42 Experience: low worm's-eye dolly under rings
        new THREE.Vector3(0.4, 5.9, 7.8),     // 0.64 Skills: aerial zenith flyover looking into vortex
        new THREE.Vector3(3.6, 1.0, 13.5),    // 0.84 Projects: widescreen left-backdrop framing
        new THREE.Vector3(0.0, 0.12, 8.8),    // 1.00 Contact: symmetrical concentric convergence
      ],
      false,
      "catmullrom",
      0.5
    );

    const look = new THREE.CatmullRomCurve3(
      [
        new THREE.Vector3(-2.3, 0.0, 0.0),    // Hero: offset left so sculpture centers on right half
        new THREE.Vector3(0.55, 0.15, 0.0),   // About
        new THREE.Vector3(-0.35, 0.35, 0.0),  // Experience
        new THREE.Vector3(0.0, -0.35, 0.0),   // Skills
        new THREE.Vector3(1.15, -0.15, 0.0),  // Projects
        new THREE.Vector3(0.0, 0.0, 0.0),     // Contact: centered convergence
      ],
      false,
      "catmullrom",
      0.5
    );

    return { posCurve: pos, lookCurve: look };
  }, []);

  const particleGeometry = useMemo(() => createParticleGeometry(), []);
  const shardData = useMemo(() => createShardData(), []);

  useEffect(() => {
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

    const onScroll = () => {
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      scrollRef.current.target = maxScroll > 0 ? clamp01(window.scrollY / maxScroll) : 0;
    };

    const onMouseMove = (e: PointerEvent) => {
      mouseRef.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouseRef.current.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };

    const onPortfolioReady = () => {
      if (introStartRef.current < 0) {
        introStartRef.current = performance.now() / 1000;
      }
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("pointermove", onMouseMove, { passive: true });
    window.addEventListener("portfolio:ready", onPortfolioReady);
    const fallback = window.setTimeout(onPortfolioReady, 2500);

    return () => {
      window.clearTimeout(fallback);
      window.removeEventListener("scroll", onScroll);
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

    // Smooth scroll progress & scroll velocity
    const sc = scrollRef.current;
    sc.smooth = THREE.MathUtils.damp(sc.smooth, sc.target, 4.5, dt);

    const sy = window.scrollY;
    const instantVel = (sy - sc.lastY) / Math.max(dt, 0.001);
    sc.vel += (instantVel - sc.vel) * Math.min(1, dt * 8);
    sc.lastY = sy;
    const velNorm = THREE.MathUtils.clamp(sc.vel / 2200, -1, 1);

    // Smooth pointer parallax
    const m = mouseRef.current;
    m.smx += (m.x - m.smx) * Math.min(1, dt * 4);
    m.smy += (m.y - m.smy) * Math.min(1, dt * 4);

    // Zoom-out intro transition triggered when preloader slides away
    const introProgress =
      introStartRef.current < 0
        ? 0
        : 1 - Math.pow(1 - clamp01((nowSec - introStartRef.current) / 1.45), 3);

    const camPosOut = camPosOutRef.current;
    const lookOut = lookOutRef.current;
    const smoothLook = smoothLookRef.current;

    // Sample Catmull-Rom camera trajectory
    posCurve.getPointAt(sc.smooth, camPosOut);
    lookCurve.getPointAt(sc.smooth, lookOut);

    const perspCam = state.camera as THREE.PerspectiveCamera;
    const mobile = (perspCam.aspect || 1) < 0.88;
    if (mobile && sc.smooth < 0.15) {
      // On narrow mobile screens, keep hero sculpture closer to center-top behind text
      lookOut.x *= 0.25;
      lookOut.y -= 0.45;
      camPosOut.x *= 0.35;
      camPosOut.z += 2.2;
    }

    // Intro camera dolly zoom-out (starts close and settles back smoothly)
    const introPullback = (1 - introProgress) * -2.6;
    camPosOut.z += introPullback;
    camPosOut.x += m.smx * 0.55;
    camPosOut.y += m.smy * 0.38;

    perspCam.position.x = THREE.MathUtils.damp(perspCam.position.x, camPosOut.x, 4.2, dt);
    perspCam.position.y = THREE.MathUtils.damp(perspCam.position.y, camPosOut.y, 4.2, dt);
    perspCam.position.z = THREE.MathUtils.damp(perspCam.position.z, camPosOut.z, 4.2, dt);

    smoothLook.x = THREE.MathUtils.damp(smoothLook.x, lookOut.x, 4.6, dt);
    smoothLook.y = THREE.MathUtils.damp(smoothLook.y, lookOut.y, 4.6, dt);
    smoothLook.z = THREE.MathUtils.damp(smoothLook.z, lookOut.z, 4.6, dt);
    perspCam.lookAt(smoothLook);

    // Subtle cinema steadicam roll & FOV breathing during mid-page fly-through
    perspCam.rotateZ(velNorm * 0.045 + Math.sin(sc.smooth * Math.PI * 2) * 0.03);
    const targetFov = 40 + Math.sin(sc.smooth * Math.PI) * 6 + Math.abs(velNorm) * 2.5;
    if (Math.abs(perspCam.fov - targetFov) > 0.02) {
      perspCam.fov = THREE.MathUtils.damp(perspCam.fov, targetFov, 4, dt);
      perspCam.updateProjectionMatrix();
    }

    // Structural Astrolabe Morphing along Scroll
    const ringSpread = 1 + Math.sin(sc.smooth * Math.PI) * 0.48;

    if (monumentRef.current) {
      monumentRef.current.rotation.y =
        sc.smooth * Math.PI * 1.65 - (1 - introProgress) * 1.1 + m.smx * 0.18;
      monumentRef.current.rotation.x = m.smy * 0.14 + velNorm * 0.15;
      const monumentScale = (mobile ? 0.85 : 1.0) * (1.28 - 0.28 * introProgress);
      monumentRef.current.scale.setScalar(monumentScale);
    }

    if (coreRef.current) {
      coreRef.current.rotation.y = t * 0.2 + sc.smooth * 2.4;
      coreRef.current.rotation.x = Math.sin(t * 0.35) * 0.24;
      coreRef.current.scale.setScalar(1 + Math.sin(t * 1.2) * 0.03);
    }

    if (innerCoreRef.current) {
      innerCoreRef.current.rotation.y = -t * 0.4;
      innerCoreRef.current.rotation.z = t * 0.28;
      innerCoreRef.current.scale.setScalar(0.56 + Math.sin(t * 1.9) * 0.04);
    }

    if (cageRef.current) {
      cageRef.current.rotation.y = -t * 0.14 - sc.smooth * 1.5;
      cageRef.current.rotation.z = t * 0.1;
      cageRef.current.scale.setScalar(1 + Math.sin(sc.smooth * Math.PI) * 0.22);
    }

    if (ring1Ref.current) {
      ring1Ref.current.rotation.z = t * 0.3 + sc.smooth * 3.1;
      ring1Ref.current.rotation.x = Math.PI * 0.38 + sc.smooth * 1.2;
      ring1Ref.current.scale.setScalar(ringSpread);
    }

    if (ring2Ref.current) {
      ring2Ref.current.rotation.z = -t * 0.24;
      ring2Ref.current.rotation.y = Math.PI * 0.28 + sc.smooth * 4.0;
      ring2Ref.current.scale.setScalar(1 + (ringSpread - 1) * 0.85);
    }

    if (ring3Ref.current) {
      ring3Ref.current.rotation.x = -Math.PI * 0.44 + sc.smooth * 1.6;
      ring3Ref.current.rotation.z = t * 0.16 - sc.smooth * 2.2;
      ring3Ref.current.scale.setScalar(1 + (ringSpread - 1) * 1.15);
    }

    if (meridianRef.current) {
      meridianRef.current.rotation.y = t * 0.18 + sc.smooth * Math.PI * 2;
      meridianRef.current.rotation.z = sc.smooth * Math.PI * 0.5;
    }

    // Orbiting metallic shards
    if (shardGroupRef.current) {
      const children = shardGroupRef.current.children;
      const radialBoost = 1 + Math.sin(sc.smooth * Math.PI) * 0.7;
      for (let i = 0; i < children.length; i++) {
        const d = shardData[i];
        const mesh = children[i];
        const a = d.angle + t * d.speed + sc.smooth * 2.5 * (i % 2 === 0 ? 1 : -1);
        const r = d.radius * radialBoost;
        mesh.position.set(
          Math.cos(a) * r,
          d.yOffset * (1 + sc.smooth * 0.8) + Math.sin(t * 0.9 + i) * 0.15,
          Math.sin(a) * r
        );
        mesh.rotation.x = t * 0.7 + d.tilt;
        mesh.rotation.y = t * 0.9 + a;
      }
    }

    if (dustRef.current) {
      dustRef.current.rotation.y = t * 0.018 + sc.smooth * 0.5;
    }
  });

  return (
    <>
      <color attach="background" args={["#000000"]} />
      <fog attach="fog" args={["#000000", 13, 34]} />

      <ambientLight intensity={0.45} color="#ffffff" />
      <directionalLight position={[6, 8, 8]} intensity={3.2} color="#ffffff" />
      <directionalLight position={[-6, -4, 4]} intensity={1.7} color="#d4d4d4" />
      <pointLight position={[0, 1, 5]} intensity={32} distance={20} color="#ffffff" />

      <group ref={monumentRef}>
        {/* Faceted Chrome / Obsidian Sculpted Core */}
        <mesh ref={coreRef}>
          <icosahedronGeometry args={[1.18, 1]} />
          <meshPhysicalMaterial
            ref={coreMatRef}
            color="#d8d8d8"
            emissive="#181818"
            roughness={0.18}
            metalness={0.82}
            clearcoat={1}
            clearcoatRoughness={0.08}
            envMapIntensity={1.9}
            flatShading
          />
        </mesh>

        {/* Inner Luminous Crystal */}
        <mesh ref={innerCoreRef}>
          <octahedronGeometry args={[1.0, 0]} />
          <meshBasicMaterial color="#ffffff" wireframe transparent opacity={0.45} />
        </mesh>

        {/* Architectural Wireframe Cage */}
        <mesh ref={cageRef}>
          <icosahedronGeometry args={[1.52, 2]} />
          <meshBasicMaterial color="#ffffff" wireframe transparent opacity={0.22} />
        </mesh>

        {/* Precision Meridian Arc */}
        <mesh ref={meridianRef}>
          <torusGeometry args={[1.88, 0.008, 10, 160, Math.PI * 1.45]} />
          <meshBasicMaterial color="#ffffff" transparent opacity={0.38} />
        </mesh>

        {/* Orbital Ring 1 + Node */}
        <group ref={ring1Ref}>
          <mesh>
            <torusGeometry args={[2.22, 0.012, 12, 160]} />
            <meshBasicMaterial color="#ffffff" transparent opacity={0.42} />
          </mesh>
          <mesh position={[2.22, 0, 0]}>
            <sphereGeometry args={[0.055, 16, 16]} />
            <meshBasicMaterial color="#ffffff" />
          </mesh>
        </group>

        {/* Orbital Ring 2 + Node */}
        <group ref={ring2Ref}>
          <mesh>
            <torusGeometry args={[2.76, 0.009, 12, 180]} />
            <meshBasicMaterial color="#e5e5e5" transparent opacity={0.28} />
          </mesh>
          <mesh position={[-2.76, 0, 0]}>
            <sphereGeometry args={[0.045, 16, 16]} />
            <meshBasicMaterial color="#ffffff" />
          </mesh>
        </group>

        {/* Orbital Ring 3 */}
        <group ref={ring3Ref}>
          <mesh>
            <torusGeometry args={[3.35, 0.007, 12, 180]} />
            <meshBasicMaterial color="#a3a3a3" transparent opacity={0.16} />
          </mesh>
        </group>

        {/* 24 Orbiting Metallic Shards */}
        <group ref={shardGroupRef}>
          {shardData.map((d, i) => (
            <mesh key={i} scale={d.scale}>
              <octahedronGeometry args={[1, 0]} />
              <meshStandardMaterial
                color="#e5e5e5"
                metalness={0.85}
                roughness={0.2}
                flatShading
              />
            </mesh>
          ))}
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
        args={[52, 52, "#242424", "#0f0f0f"]}
        position={[0, -4.5, 0]}
      />
    </>
  );
}
