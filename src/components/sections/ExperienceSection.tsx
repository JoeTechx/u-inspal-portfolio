"use client";

import { useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { ArrowUpRight, Check } from "lucide-react";
import { GitHubIcon } from "@/components/icons/GitHubIcon";
import { EXPERIENCES } from "@/data/portfolio";
import { Reveal } from "@/components/Reveal";
import { TiltCard } from "@/components/TiltCard";

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function ExperienceSection() {
  const stageRef = useRef<HTMLDivElement>(null);
  const [activeIdx, setActiveIdx] = useState(0);
  const reduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ["start start", "end end"],
  });

  const spineScaleY = useTransform(scrollYProgress, [0.02, 0.96], [0, 1]);

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    const n = EXPERIENCES.length;
    const nextIdx = Math.min(n - 1, Math.max(0, Math.floor(v * n * 0.999)));
    if (nextIdx !== activeIdx) setActiveIdx(nextIdx);
  });

  const jumpToMilestone = (idx: number) => {
    const el = stageRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const docTop = window.scrollY + rect.top;
    const scrollable = Math.max(1, el.offsetHeight - window.innerHeight);
    const targetProgress = (idx + 0.35) / EXPERIENCES.length;
    window.scrollTo({
      top: docTop + scrollable * targetProgress,
      behavior: "smooth",
    });
  };

  const activeExp = EXPERIENCES[activeIdx];

  return (
    <section
      id="experience"
      className="relative border-b border-white/10"
    >
      {/* DESKTOP: Pinned Cinematic Career Stage */}
      <div
        ref={stageRef}
        className="relative hidden lg:block"
        style={{ height: "310vh" }}
      >
        <div className="sticky top-0 flex h-[100svh] flex-col justify-center overflow-hidden pt-20 pb-8">
          {/* Kinetic Ambient Watermark */}
          <div
            className="pointer-events-none absolute inset-0 flex select-none items-center overflow-hidden whitespace-nowrap opacity-[0.035]"
            aria-hidden="true"
          >
            <motion.div
              className="flex w-max shrink-0"
              animate={reduceMotion ? undefined : { x: ["0%", "-50%"] }}
              transition={{ duration: 42, ease: "linear", repeat: Infinity }}
            >
              {[0, 1].map((copy) => (
                <span
                  key={copy}
                  className="shrink-0 pr-[0.4em] font-heading text-[12vw] font-black tracking-tighter text-white"
                >
                  EXPERIENCE · ARCHITECTURE · DELIVERY · IMPACT ·
                </span>
              ))}
            </motion.div>
          </div>

          <div className="relative z-10 mx-auto w-full max-w-6xl px-10">
            <div className="grid grid-cols-12 items-center gap-12">
              {/* Left: Header & Interactive Milestone Selector */}
              <div className="col-span-5">
                <Reveal from="down" distance={24}>
                  <div className="mb-3 font-mono-tech text-xs uppercase tracking-[0.25em] text-neutral-400">
                    02 // Career Trajectory
                  </div>
                </Reveal>
                <h2 className="font-heading text-4xl font-extrabold leading-[1.0] tracking-tight text-white xl:text-5xl">
                  <Reveal from="left" delay={0.05} distance={60} className="block">
                    Professional
                  </Reveal>
                  <Reveal
                    from="right"
                    delay={0.14}
                    distance={60}
                    className="block bg-gradient-to-r from-white via-neutral-300 to-neutral-500 bg-clip-text text-transparent"
                  >
                    Experience
                  </Reveal>
                </h2>

                {/* Vertical Milestone Track */}
                <div className="relative mt-8 pl-8">
                  <div className="absolute bottom-3 left-[11px] top-3 w-[1.5px] bg-white/15" />
                  <motion.div
                    style={{ scaleY: spineScaleY }}
                    className="absolute bottom-3 left-[11px] top-3 w-[1.5px] origin-top bg-white"
                  />

                  <div className="space-y-2">
                    {EXPERIENCES.map((exp, idx) => {
                      const isActive = idx === activeIdx;
                      const isPassed = idx < activeIdx;
                      return (
                        <button
                          key={exp.id}
                          type="button"
                          onClick={() => jumpToMilestone(idx)}
                          className={`group relative flex w-full items-center justify-between rounded-xl border px-4 py-2.5 text-left transition-all duration-300 ${
                            isActive
                              ? "border-white/30 bg-white/[0.08] text-white shadow-[0_0_24px_rgba(255,255,255,0.06)]"
                              : isPassed
                              ? "border-white/10 bg-black/40 text-neutral-300 hover:border-white/25"
                              : "border-transparent bg-transparent text-neutral-500 hover:border-white/10 hover:text-neutral-300"
                          }`}
                        >
                          {/* Node Dot */}
                          <span
                            className={`absolute -left-[29px] flex h-5 w-5 items-center justify-center rounded-full border text-[9px] font-bold transition-all duration-300 ${
                              isActive
                                ? "scale-110 border-white bg-white text-black"
                                : isPassed
                                ? "border-white/70 bg-black text-white"
                                : "border-white/25 bg-black text-neutral-500"
                            }`}
                          >
                            {isPassed ? (
                              <Check className="h-3 w-3" strokeWidth={3} />
                            ) : (
                              `0${idx + 1}`
                            )}
                          </span>

                          <div>
                            <div className="font-heading text-sm font-semibold">
                              {exp.company}
                            </div>
                            <div className="font-mono-tech text-[10px] uppercase tracking-wider text-neutral-400">
                              {exp.role}
                            </div>
                          </div>
                          <span className="font-mono-tech text-[10px] text-neutral-400">
                            {exp.period.split("–")[0].trim()}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Progress Indicator */}
                <div className="mt-6 flex items-center justify-between font-mono-tech text-[10px] uppercase tracking-[0.22em] text-neutral-500">
                  <span>Scroll or click milestone</span>
                  <span className="text-white">
                    0{activeIdx + 1} / 0{EXPERIENCES.length}
                  </span>
                </div>
              </div>

              {/* Right: 3D Animated Active Experience Spotlight */}
              <div className="col-span-7" style={{ perspective: 1200 }}>
                <TiltCard maxTilt={5}>
                  <div className="relative min-h-[430px] overflow-hidden rounded-2xl border border-white/20 bg-black/85 p-9 backdrop-blur-xl shadow-[0_0_70px_rgba(255,255,255,0.05)]">
                    <AnimatePresence mode="wait">
                      <motion.article
                        key={activeExp.id}
                        initial={{ opacity: 0, y: 36, rotateX: 8, scale: 0.96 }}
                        animate={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -32, rotateX: -6, scale: 0.96 }}
                        transition={{ duration: 0.45, ease: EASE }}
                        className="flex h-full flex-col justify-between"
                      >
                        <div>
                          <div className="flex flex-wrap items-start justify-between gap-4 border-b border-white/10 pb-5">
                            <div>
                              <span className="font-mono-tech text-[11px] uppercase tracking-[0.25em] text-neutral-400">
                                0{activeIdx + 1} {"//"} {activeExp.company}
                                {activeExp.context ? ` · ${activeExp.context}` : ""}
                              </span>
                              <h3 className="mt-2 font-heading text-2xl font-bold text-white xl:text-3xl">
                                {activeExp.role}
                              </h3>
                            </div>
                            <span className="shrink-0 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 font-mono-tech text-xs text-white">
                              {activeExp.period}
                            </span>
                          </div>

                          <ul className="mt-6 space-y-3 text-sm font-light leading-relaxed text-neutral-300 xl:text-[15px]">
                            {activeExp.highlights.map((bullet, bIdx) => (
                              <motion.li
                                key={bIdx}
                                initial={{ opacity: 0, x: -16 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{
                                  duration: 0.38,
                                  delay: 0.08 + bIdx * 0.07,
                                  ease: EASE,
                                }}
                                className="flex gap-3"
                              >
                                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-white/75" />
                                <span>{bullet}</span>
                              </motion.li>
                            ))}
                          </ul>
                        </div>

                        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
                          <div className="flex flex-wrap gap-2">
                            {activeExp.stack.map((tech) => (
                              <span
                                key={tech}
                                className="rounded-full border border-white/15 bg-white/[0.04] px-3 py-1 font-mono-tech text-[10px] uppercase tracking-wider text-neutral-200"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>

                          {(activeExp.githubUrl || activeExp.liveUrl) && (
                            <div className="flex flex-wrap items-center gap-4">
                              {activeExp.githubUrl && (
                                <a
                                  href={activeExp.githubUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-1.5 font-heading text-xs font-semibold uppercase tracking-widest text-neutral-300 transition-colors hover:text-white"
                                >
                                  <GitHubIcon className="h-3.5 w-3.5" />
                                  GitHub
                                  <ArrowUpRight className="h-3.5 w-3.5" />
                                </a>
                              )}
                              {activeExp.liveUrl && (
                                <a
                                  href={activeExp.liveUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-1.5 rounded-full border border-white bg-white px-4 py-1.5 font-heading text-xs font-semibold uppercase tracking-widest text-black transition-all hover:bg-transparent hover:text-white"
                                >
                                  Live Demo
                                  <ArrowUpRight className="h-3.5 w-3.5" />
                                </a>
                              )}
                            </div>
                          )}
                        </div>
                      </motion.article>
                    </AnimatePresence>
                  </div>
                </TiltCard>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* MOBILE / TABLET: Compact Staggered Directional Cards */}
      <div className="mx-auto max-w-4xl px-6 py-20 lg:hidden">
        <Reveal from="down" distance={24}>
          <div className="mb-3 font-mono-tech text-xs uppercase tracking-[0.25em] text-neutral-400">
            02 // Career Trajectory
          </div>
        </Reveal>
        <h2 className="mb-10 font-heading text-3xl font-bold tracking-tight text-white sm:text-4xl">
          <Reveal from="left" distance={50} className="inline-block mr-2.5">
            Professional
          </Reveal>
          <Reveal from="right" delay={0.1} distance={50} className="inline-block text-neutral-400">
            Experience
          </Reveal>
        </h2>

        <div className="space-y-6">
          {EXPERIENCES.map((exp, idx) => (
            <Reveal
              key={exp.id}
              from={idx % 2 === 0 ? "left" : "right"}
              distance={45}
              amount={0.15}
            >
              <article className="rounded-xl border border-white/15 bg-black/80 p-6 backdrop-blur-md">
                <div className="flex flex-wrap items-start justify-between gap-2 border-b border-white/10 pb-4">
                  <div>
                    <span className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-neutral-400">
                      0{idx + 1} {"//"} {exp.company}
                    </span>
                    <h3 className="mt-1 font-heading text-lg font-bold text-white">
                      {exp.role}
                    </h3>
                  </div>
                  <span className="rounded-full border border-white/15 bg-white/5 px-3 py-1 font-mono-tech text-[11px] text-neutral-300">
                    {exp.period}
                  </span>
                </div>

                <ul className="mt-4 space-y-2 text-sm font-light text-neutral-300">
                  {exp.highlights.map((bullet, bIdx) => (
                    <li key={bIdx} className="flex gap-2.5">
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-white/60" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap gap-1.5">
                    {exp.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-0.5 font-mono-tech text-[10px] text-neutral-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {(exp.githubUrl || exp.liveUrl) && (
                    <div className="flex items-center gap-4">
                      {exp.githubUrl && (
                        <a
                          href={exp.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 font-heading text-xs font-semibold uppercase tracking-wider text-neutral-300"
                        >
                          <GitHubIcon className="h-3.5 w-3.5" />
                          GitHub
                        </a>
                      )}
                      {exp.liveUrl && (
                        <a
                          href={exp.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 font-heading text-xs font-semibold uppercase tracking-wider text-white underline"
                        >
                          Live Demo
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      )}
                    </div>
                  )}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
