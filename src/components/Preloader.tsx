"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { PROFILE } from "@/data/portfolio";

export function Preloader() {
  const [show, setShow] = useState(true);

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const timer = window.setTimeout(() => {
      window.dispatchEvent(new Event("portfolio:ready"));
      document.body.style.overflow = prevOverflow;
      setShow(false);
    }, 2150);

    return () => {
      window.clearTimeout(timer);
      document.body.style.overflow = prevOverflow;
    };
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          key="portfolio-preloader"
          initial={{ y: 0 }}
          exit={{ y: "-100%" }}
          transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden bg-black px-6"
          style={{
            background:
              "radial-gradient(ellipse at 50% 45%, rgba(255,255,255,0.08), transparent 62%), #000000",
          }}
        >
          {/* SVG Stroke-Draw Monogram ("OJ") */}
          <svg
            viewBox="0 0 240 100"
            className="h-20 w-48 sm:h-24 sm:w-56"
            fill="none"
            aria-label={PROFILE.monogram}
          >
            {/* O */}
            <motion.circle
              cx="68"
              cy="50"
              r="32"
              stroke="#ffffff"
              strokeWidth="4.5"
              initial={{ pathLength: 0, opacity: 0.4 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 1.05, ease: [0.16, 1, 0.3, 1] }}
            />
            <motion.circle
              cx="68"
              cy="50"
              r="20"
              stroke="rgba(255,255,255,0.35)"
              strokeWidth="1.5"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.9, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
            />

            {/* J */}
            <motion.path
              d="M158 18 L158 60 C158 75 147 83 134 83 C122 83 114 76 112 66"
              stroke="#ffffff"
              strokeWidth="4.5"
              strokeLinecap="round"
              initial={{ pathLength: 0, opacity: 0.4 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 1.05, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            />
            <motion.path
              d="M138 18 L178 18"
              stroke="#ffffff"
              strokeWidth="4.5"
              strokeLinecap="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.65, delay: 0.45, ease: [0.16, 1, 0.3, 1] }}
            />
            <motion.circle
              cx="188"
              cy="76"
              r="4"
              fill="#ffffff"
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.4, delay: 0.95, ease: [0.16, 1, 0.3, 1] }}
            />
          </svg>

          {/* Brand Name Display */}
          <div className="mt-4 overflow-hidden text-center">
            <motion.h1
              initial={{ y: "110%", opacity: 0 }}
              animate={{ y: "0%", opacity: 1 }}
              transition={{ duration: 0.75, delay: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="font-heading text-lg font-extrabold uppercase tracking-[0.22em] text-white sm:text-3xl sm:tracking-[0.28em] md:text-4xl"
            >
              Oyinloye{" "}
              <span className="bg-gradient-to-r from-white via-neutral-300 to-neutral-500 bg-clip-text text-transparent">
                Joseph
              </span>
            </motion.h1>
          </div>

          {/* Signature line draws out underneath */}
          <motion.div
            className="mt-5 h-[2px] w-28 origin-center rounded-full bg-white/85 sm:w-32"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: 0.9, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          />

          {/* Role & Location tagline */}
          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.15, duration: 0.6 }}
            className="mt-4 text-center font-mono-tech text-[9px] uppercase tracking-[0.28em] text-neutral-400 sm:mt-5 sm:text-[11px] sm:tracking-[0.38em]"
          >
            {PROFILE.role} · Lagos
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
