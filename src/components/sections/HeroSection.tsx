"use client";

import { motion } from "framer-motion";
import { ArrowDownRight, ArrowUpRight, Sparkles } from "lucide-react";
import { PROFILE } from "@/data/portfolio";

export function HeroSection() {
  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center border-b border-white/10 pt-20"
    >
      <div className="mx-auto w-full max-w-6xl px-6 py-20 md:px-10 md:py-28">
        <div className="max-w-3xl">
          {/* Eyebrow */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="mb-8 inline-flex items-center gap-3 rounded-full border border-white/15 bg-black/60 px-4 py-1.5 backdrop-blur-md"
          >
            <span className="h-2 w-2 animate-pulse rounded-full bg-white" />
            <span className="font-mono-tech text-[11px] uppercase tracking-[0.22em] text-neutral-300">
              {PROFILE.name} · {PROFILE.location}
            </span>
          </motion.div>

          {/* Masked Headline */}
          <h1 className="font-heading text-5xl font-extrabold leading-[0.98] tracking-tight text-white sm:text-6xl md:text-7xl lg:text-[5.25rem]">
            <span className="block overflow-hidden">
              <motion.span
                initial={{ y: "105%" }}
                animate={{ y: "0%" }}
                transition={{ duration: 0.85, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
                className="block"
              >
                Engineering
              </motion.span>
            </span>
            <span className="block overflow-hidden">
              <motion.span
                initial={{ y: "105%" }}
                animate={{ y: "0%" }}
                transition={{ duration: 0.85, delay: 0.42, ease: [0.16, 1, 0.3, 1] }}
                className="block bg-gradient-to-b from-white via-neutral-200 to-neutral-500 bg-clip-text text-transparent"
              >
                Cinematic Digital
              </motion.span>
            </span>
            <span className="block overflow-hidden">
              <motion.span
                initial={{ y: "105%" }}
                animate={{ y: "0%" }}
                transition={{ duration: 0.85, delay: 0.54, ease: [0.16, 1, 0.3, 1] }}
                className="block"
              >
                Experiences.
              </motion.span>
            </span>
          </h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.68, ease: [0.16, 1, 0.3, 1] }}
            className="mt-8 max-w-2xl text-base font-light leading-relaxed text-neutral-300 sm:text-lg"
          >
            {PROFILE.summary}
          </motion.p>

          {/* Primary Actions */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.82, ease: [0.16, 1, 0.3, 1] }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <a
              href="#projects"
              className="group inline-flex items-center gap-2.5 rounded-full border border-white bg-white px-7 py-3.5 font-heading text-sm font-semibold tracking-wide text-black transition-all duration-300 hover:bg-transparent hover:text-white"
            >
              View Selected Work
              <ArrowDownRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </a>

            <a
              href="#contact"
              className="group inline-flex items-center gap-2.5 rounded-full border border-white/25 bg-black/60 px-7 py-3.5 font-heading text-sm font-semibold tracking-wide text-white backdrop-blur-md transition-all duration-300 hover:border-white hover:bg-white/10"
            >
              Let&apos;s Talk
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          </motion.div>

          {/* Compact Telemetry Row */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.9, delay: 1.0 }}
            className="mt-14 grid max-w-xl grid-cols-3 gap-6 border-t border-white/15 pt-7"
          >
            <div>
              <div className="font-heading text-2xl font-bold text-white sm:text-3xl">
                4+
              </div>
              <div className="mt-1 font-mono-tech text-[10px] uppercase tracking-[0.2em] text-neutral-400">
                Years Building
              </div>
            </div>
            <div>
              <div className="font-heading text-2xl font-bold text-white sm:text-3xl">
                3D + Web
              </div>
              <div className="mt-1 font-mono-tech text-[10px] uppercase tracking-[0.2em] text-neutral-400">
                Next.js · Three.js
              </div>
            </div>
            <div>
              <div className="flex items-center gap-1.5 font-heading text-2xl font-bold text-white sm:text-3xl">
                <Sparkles className="h-5 w-5 text-white" />
                Full-Stack
              </div>
              <div className="mt-1 font-mono-tech text-[10px] uppercase tracking-[0.2em] text-neutral-400">
                Web · Mobile · API
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Mouse Indicator */}
      <a
        href="#about"
        aria-label="Scroll to About section"
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-neutral-400 transition-colors hover:text-white md:flex"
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
