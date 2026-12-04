"use client";

import dynamic from "next/dynamic";
import { Suspense, useSyncExternalStore } from "react";
import * as THREE from "three";

const Canvas = dynamic(
  () => import("@react-three/fiber").then((mod) => mod.Canvas),
  { ssr: false }
);

const CinematicScene = dynamic(
  () => import("./CinematicScene").then((mod) => mod.CinematicScene),
  { ssr: false }
);

const emptySubscribe = () => () => {};

function useIsClient() {
  return useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
}

interface CinematicCanvasProps {
  onReady?: () => void;
}

export function CinematicCanvas({ onReady }: CinematicCanvasProps) {
  const isClient = useIsClient();

  return (
    <div
      className="pointer-events-none fixed inset-0 z-0"
      aria-hidden="true"
    >
      {isClient && (
        <Canvas
          dpr={[1, 1.75]}
          camera={{ position: [0, 0, 12], fov: 40, near: 0.1, far: 80 }}
          gl={{
            antialias: true,
            powerPreference: "high-performance",
            alpha: false,
            toneMapping: THREE.ACESFilmicToneMapping,
            toneMappingExposure: 1.25,
          }}
        >
          <Suspense fallback={null}>
            <CinematicScene onReady={onReady} />
          </Suspense>
        </Canvas>
      )}
    </div>
  );
}
