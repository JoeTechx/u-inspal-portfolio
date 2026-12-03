"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { PROFILE } from "@/data/portfolio";

interface PreloaderProps {
  sceneReady: boolean;
}

export function Preloader({ sceneReady }: PreloaderProps) {
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const start = performance.now();
    const minDuration = 850;
    let rafId = 0;

    const tick = (now: number) => {
      const elapsed = now - start;
      const base = Math.min(92, (elapsed / minDuration) * 92);
      const target = sceneReady ? Math.min(100, (elapsed / minDuration) * 100) : base;
      setProgress(Math.round(target));

      if (elapsed >= minDuration && sceneReady) {
        setProgress(100);
        setTimeout(() => setVisible(false), 260);
        return;
      }

      // Safety cap so slow GPUs never stall the entrance
      if (elapsed >= 2200) {
        setProgress(100);
        setTimeout(() => setVisible(false), 200);
        return;
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [sceneReady]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="preloader"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] },
          }}
          className="fixed inset-0 z-50 flex flex-col justify-between bg-black px-6 py-8 md:px-12 md:py-10"
        >
          <div className="flex items-center justify-between border-b border-white/10 pb-4 font-mono-tech text-[11px] uppercase tracking-[0.25em] text-neutral-400">
            <span>{PROFILE.monogram} {"//"} ARCHIVE</span>
            <span>LAGOS · NG</span>
          </div>

          <div className="mx-auto flex w-full max-w-md flex-col items-center gap-6">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="flex items-baseline gap-2"
            >
              <span className="font-heading text-5xl font-extrabold tracking-tight text-white md:text-6xl">
                {String(progress).padStart(3, "0")}
              </span>
              <span className="font-mono-tech text-xs text-neutral-500">%</span>
            </motion.div>

            <div className="h-[1px] w-full overflow-hidden bg-neutral-900">
              <motion.div
                className="h-full bg-white"
                style={{ width: `${progress}%` }}
                transition={{ ease: "linear", duration: 0.08 }}
              />
            </div>

            <p className="font-mono-tech text-[11px] uppercase tracking-[0.28em] text-neutral-500">
              Initializing WebGL Scene
            </p>
          </div>

          <div className="flex items-center justify-between border-t border-white/10 pt-4 font-mono-tech text-[11px] uppercase tracking-[0.25em] text-neutral-500">
            <span>{PROFILE.shortName}</span>
            <span>{PROFILE.role}</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
