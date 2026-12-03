"use client";

import dynamic from "next/dynamic";
import { Suspense, useSyncExternalStore } from "react";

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
          camera={{ position: [1.85, 0.35, 6.2], fov: 42, near: 0.1, far: 40 }}
          gl={{
            antialias: true,
            powerPreference: "high-performance",
            alpha: false,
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
