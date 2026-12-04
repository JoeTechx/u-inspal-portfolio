"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { ArrowDownRight, ArrowUpRight, Sparkles } from "lucide-react";
import { PROFILE } from "@/data/portfolio";

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [introReady, setIntroReady] = useState(false);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const scrollY = useTransform(scrollYProgress, [0, 1], [0, -110]);
  const scrollOpacity = useTransform(scrollYProgress, [0, 0.72], [1, 0]);
  const scrollScale = useTransform(scrollYProgress, [0, 0.8], [1, 0.94]);

  const inView = useInView(sectionRef, { amount: 0.35 });

  useEffect(() => {
    const onReady = () => setIntroReady(true);
    window.addEventListener("portfolio:ready", onReady);
    const fallback = window.setTimeout(() => setIntroReady(true), 2400);
    return () => {
      window.removeEventListener("portfolio:ready", onReady);
      window.clearTimeout(fallback);
    };
  }, []);

  const showContent = introReady && inView;

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative flex min-h-[100svh] items-center overflow-x-clip border-b border-white/10 pt-24 pb-14"
    >
      {/* Content Zoom-Out wrapper triggered right as the preloader curtain lifts */}
      <motion.div
        style={{ y: scrollY, opacity: scrollOpacity, scale: scrollScale }}
        className="relative z-10 mx-auto w-full max-w-6xl px-6 py-12 md:px-10 md:py-16"
      >
        <motion.div
          initial={{ scale: 1.13, opacity: 0 }}
          animate={
            showContent
              ? { scale: 1, opacity: 1 }
              : { scale: 1.06, opacity: 0 }
          }
          transition={{ duration: 1.05, ease: EASE }}
          className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12"
        >
          {/* Left column: Hero Copy (leaves right side clear for the 3D centerpiece) */}
          <div className="lg:col-span-7">
            {/* Eyebrow */}
            <motion.div
              initial={{ opacity: 0, y: -22 }}
              animate={showContent ? { opacity: 1, y: 0 } : { opacity: 0, y: -22 }}
              transition={{ duration: 0.7, delay: 0.08, ease: EASE }}
              className="mb-5 inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-black/65 px-3 py-1 backdrop-blur-md sm:mb-7 sm:gap-3 sm:px-4 sm:py-1.5"
            >
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-white sm:h-2 sm:w-2" />
              <span className="font-mono-tech text-[9px] uppercase tracking-[0.16em] text-neutral-300 sm:text-[11px] sm:tracking-[0.22em]">
                {PROFILE.name} · {PROFILE.location}
              </span>
            </motion.div>

            {/* Masked Headline */}
            <h1 className="font-heading text-[2.15rem] font-extrabold leading-[0.98] tracking-tight text-white sm:text-5xl md:text-6xl lg:text-[4.85rem]">
              <span className="block overflow-hidden pb-1">
                <motion.span
                  initial={{ y: "110%" }}
                  animate={showContent ? { y: "0%" } : { y: "110%" }}
                  transition={{ duration: 0.85, delay: 0.14, ease: EASE }}
                  className="block"
                >
                  Engineering
                </motion.span>
              </span>
              <span className="block overflow-hidden pb-1">
                <motion.span
                  initial={{ y: "110%" }}
                  animate={showContent ? { y: "0%" } : { y: "110%" }}
                  transition={{ duration: 0.85, delay: 0.24, ease: EASE }}
                  className="block bg-gradient-to-b from-white via-neutral-200 to-neutral-500 bg-clip-text text-transparent"
                >
                  Cinematic Digital
                </motion.span>
              </span>
              <span className="block overflow-hidden pb-1">
                <motion.span
                  initial={{ y: "110%" }}
                  animate={showContent ? { y: "0%" } : { y: "110%" }}
                  transition={{ duration: 0.85, delay: 0.34, ease: EASE }}
                  className="block"
                >
                  Experiences.
                </motion.span>
              </span>
            </h1>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, x: -36 }}
              animate={showContent ? { opacity: 1, x: 0 } : { opacity: 0, x: -36 }}
              transition={{ duration: 0.8, delay: 0.44, ease: EASE }}
              className="mt-5 max-w-xl text-[13px] font-light leading-relaxed text-neutral-300 sm:mt-7 sm:text-base md:text-lg"
            >
              {PROFILE.summary}
            </motion.p>

            {/* Primary Actions */}
            <motion.div
              initial={{ opacity: 0, scale: 0.88 }}
              animate={
                showContent
                  ? { opacity: 1, scale: 1 }
                  : { opacity: 0, scale: 0.88 }
              }
              transition={{ duration: 0.75, delay: 0.54, ease: EASE }}
              className="mt-7 flex flex-wrap items-center gap-3 sm:mt-9 sm:gap-4"
            >
              <a
                href="#projects"
                className="group inline-flex items-center gap-2 rounded-full border border-white bg-white px-5 py-2.5 font-heading text-xs font-semibold tracking-wide text-black transition-all duration-300 hover:bg-transparent hover:text-white sm:gap-2.5 sm:px-7 sm:py-3.5 sm:text-sm"
              >
                View Selected Work
                <ArrowDownRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5 sm:h-4 sm:w-4" />
              </a>

              <a
                href="#contact"
                className="group inline-flex items-center gap-2 rounded-full border border-white/25 bg-black/60 px-5 py-2.5 font-heading text-xs font-semibold tracking-wide text-white backdrop-blur-md transition-all duration-300 hover:border-white hover:bg-white/10 sm:gap-2.5 sm:px-7 sm:py-3.5 sm:text-sm"
              >
                Let&apos;s Talk
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 sm:h-4 sm:w-4" />
              </a>
            </motion.div>

            {/* Compact Telemetry Row */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={showContent ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
              transition={{ duration: 0.8, delay: 0.64, ease: EASE }}
              className="mt-9 grid max-w-xl grid-cols-3 gap-3 border-t border-white/15 pt-5 sm:mt-12 sm:gap-6 sm:pt-7"
            >
              <div>
                <div className="font-heading text-lg font-bold text-white sm:text-2xl md:text-3xl">
                  4+
                </div>
                <div className="mt-0.5 font-mono-tech text-[9px] uppercase tracking-[0.14em] text-neutral-400 sm:mt-1 sm:text-[10px] sm:tracking-[0.2em]">
                  Years Building
                </div>
              </div>
              <div>
                <div className="font-heading text-lg font-bold text-white sm:text-2xl md:text-3xl">
                  3D + Web
                </div>
                <div className="mt-0.5 font-mono-tech text-[9px] uppercase tracking-[0.14em] text-neutral-400 sm:mt-1 sm:text-[10px] sm:tracking-[0.2em]">
                  Next.js · Three.js
                </div>
              </div>
              <div>
                <div className="flex items-center gap-1 font-heading text-lg font-bold text-white sm:gap-1.5 sm:text-2xl md:text-3xl">
                  <Sparkles className="h-4 w-4 shrink-0 text-white sm:h-5 sm:w-5" />
                  Full-Stack
                </div>
                <div className="mt-0.5 font-mono-tech text-[9px] uppercase tracking-[0.14em] text-neutral-400 sm:mt-1 sm:text-[10px] sm:tracking-[0.2em]">
                  Web · Mobile · API
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </motion.div>

      {/* Scroll Mouse Indicator */}
      <a
        href="#about"
        aria-label="Scroll to About section"
        className="absolute bottom-7 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-neutral-400 transition-colors hover:text-white md:flex"
      >
        <span className="font-mono-tech text-[10px] uppercase tracking-[0.28em]">
          Scroll
        </span>
        <span className="relative flex h-9 w-5 justify-center rounded-full border border-white/30">
          <motion.span
            initial={{ y: 4, opacity: 0.3 }}
            animate={{ y: [4, 16, 4], opacity: [0.3, 1, 0.3] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
            className="h-2 w-1 rounded-full bg-white"
          />
        </span>
      </a>
    </section>
  );
}
