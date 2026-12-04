"use client";

import { useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useAnimationFrame,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from "framer-motion";
import { MARQUEE_TECH, SKILL_GROUPS } from "@/data/portfolio";
import { Reveal } from "@/components/Reveal";
import { TiltCard } from "@/components/TiltCard";

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

function VelocityMarquee({
  items,
  baseVelocity = -3.0,
}: {
  items: string[];
  baseVelocity?: number;
}) {
  const x = useMotionValue(0);
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, {
    damping: 50,
    stiffness: 380,
  });
  const velocityFactor = useTransform(smoothVelocity, [0, 1400], [0, 4], {
    clamp: false,
  });
  const directionFactor = useRef(1);
  const reduceMotion = useReducedMotion();

  useAnimationFrame((_, delta) => {
    if (reduceMotion) return;
    const dt = Math.min(delta, 50) / 1000;
    let moveBy = directionFactor.current * baseVelocity * dt;
    const vf = velocityFactor.get();
    if (vf < 0) directionFactor.current = -1;
    else if (vf > 0) directionFactor.current = 1;
    moveBy += directionFactor.current * moveBy * Math.min(3.5, Math.abs(vf));

    let next = x.get() + moveBy;
    if (next <= -50) next += 50;
    if (next >= 0) next -= 50;
    x.set(next);
  });

  const xPercent = useTransform(x, (v) => `${v}%`);

  return (
    <div className="overflow-hidden">
      <motion.div
        style={{ x: reduceMotion ? "0%" : xPercent }}
        className="flex w-max items-center gap-10 will-change-transform"
      >
        {[...items, ...items, ...items, ...items].map((item, idx) => (
          <span
            key={`${item}-${idx}`}
            className="inline-flex items-center gap-3 font-heading text-xs font-semibold uppercase tracking-[0.22em] text-neutral-300 transition-colors hover:text-white sm:text-sm"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-white/45" />
            {item}
          </span>
        ))}
      </motion.div>
    </div>
  );
}

export function SkillsSection() {
  const stageRef = useRef<HTMLDivElement>(null);
  const [activeIdx, setActiveIdx] = useState(0);

  const half = Math.ceil(MARQUEE_TECH.length / 2);
  const topRow = MARQUEE_TECH.slice(0, half);
  const bottomRow = MARQUEE_TECH.slice(half);

  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ["start start", "end end"],
  });

  const dialRotation = useTransform(scrollYProgress, [0, 1], [0, 280]);

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    const n = SKILL_GROUPS.length;
    const nextIdx = Math.min(n - 1, Math.max(0, Math.floor(v * n * 0.999)));
    if (nextIdx !== activeIdx) setActiveIdx(nextIdx);
  });

  const jumpToDomain = (idx: number) => {
    const el = stageRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const docTop = window.scrollY + rect.top;
    const scrollable = Math.max(1, el.offsetHeight - window.innerHeight);
    const targetProgress = (idx + 0.4) / SKILL_GROUPS.length;
    window.scrollTo({
      top: docTop + scrollable * targetProgress,
      behavior: "smooth",
    });
  };

  const activeGroup = SKILL_GROUPS[activeIdx];
  const radius = 78;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference * (1 - activeGroup.proficiency / 100);

  return (
    <section id="skills" className="relative border-b border-white/10">
      {/* DESKTOP: Strong Sticky Slow-Scroll Orbital Stack Stage */}
      <div
        ref={stageRef}
        className="relative hidden lg:block"
        style={{ height: "350vh" }}
      >
        <div className="sticky top-0 flex h-[100svh] flex-col justify-between overflow-hidden pt-20 pb-6">
          {/* Top Kinetic Velocity Marquee Ribbon */}
          <div className="space-y-2.5 border-y border-white/10 bg-black/60 py-3 backdrop-blur-md">
            <VelocityMarquee items={topRow} baseVelocity={-3.2} />
            <VelocityMarquee items={bottomRow} baseVelocity={2.8} />
          </div>

          {/* Main Orbital Dial + Unfolding Stack Stage */}
          <div className="mx-auto my-auto w-full max-w-6xl px-10">
            <div className="grid grid-cols-12 items-center gap-12">
              {/* Left: Header + Scrubbed SVG Orbital Proficiency Dial */}
              <div className="col-span-5">
                <Reveal from="down" distance={20}>
                  <div className="mb-2 font-mono-tech text-xs uppercase tracking-[0.25em] text-neutral-400">
                    03 // Core Competencies
                  </div>
                </Reveal>
                <h2 className="font-heading text-4xl font-extrabold leading-[0.98] tracking-tight text-white xl:text-5xl">
                  <Reveal from="left" distance={50} className="inline-block mr-3">
                    Technical
                  </Reveal>
                  <Reveal
                    from="right"
                    delay={0.08}
                    distance={50}
                    className="inline-block bg-gradient-to-r from-white via-neutral-300 to-neutral-500 bg-clip-text text-transparent"
                  >
                    Expertise
                  </Reveal>
                </h2>

                {/* Rotating Orbital Gauge */}
                <div className="mt-7 flex items-center gap-6 rounded-2xl border border-white/15 bg-black/80 p-6 backdrop-blur-xl">
                  <div className="relative flex h-44 w-44 shrink-0 items-center justify-center">
                    <motion.svg
                      style={{ rotate: dialRotation }}
                      viewBox="0 0 200 200"
                      className="absolute inset-0 h-full w-full"
                    >
                      <circle
                        cx="100"
                        cy="100"
                        r="92"
                        fill="none"
                        stroke="rgba(255,255,255,0.14)"
                        strokeWidth="1"
                        strokeDasharray="4 6"
                      />
                      <circle cx="100" cy="8" r="3" fill="#ffffff" />
                      <circle cx="100" cy="192" r="2.5" fill="rgba(255,255,255,0.5)" />
                    </motion.svg>

                    <svg viewBox="0 0 200 200" className="h-full w-full -rotate-90">
                      <circle
                        cx="100"
                        cy="100"
                        r={radius}
                        fill="none"
                        stroke="rgba(255,255,255,0.1)"
                        strokeWidth="5"
                      />
                      <motion.circle
                        cx="100"
                        cy="100"
                        r={radius}
                        fill="none"
                        stroke="#ffffff"
                        strokeWidth="5"
                        strokeLinecap="round"
                        strokeDasharray={circumference}
                        animate={{ strokeDashoffset: dashOffset }}
                        transition={{ duration: 0.65, ease: EASE }}
                      />
                    </svg>

                    <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                      <span className="font-mono-tech text-[10px] uppercase tracking-[0.22em] text-neutral-400">
                        {activeGroup.index} {"//"} LEVEL
                      </span>
                      <AnimatePresence mode="wait">
                        <motion.span
                          key={activeGroup.proficiency}
                          initial={{ opacity: 0, scale: 0.8 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.8 }}
                          transition={{ duration: 0.25 }}
                          className="font-heading text-3xl font-extrabold text-white"
                        >
                          {activeGroup.proficiency}%
                        </motion.span>
                      </AnimatePresence>
                    </div>
                  </div>

                  <div className="min-w-0">
                    <span className="font-mono-tech text-[10px] uppercase tracking-[0.22em] text-neutral-500">
                      Active Stack
                    </span>
                    <h3 className="mt-1 font-heading text-lg font-bold text-white">
                      {activeGroup.title}
                    </h3>
                    <p className="mt-1.5 text-xs font-light leading-relaxed text-neutral-400">
                      {activeGroup.subtitle}
                    </p>
                    <div className="mt-4 font-mono-tech text-[10px] uppercase tracking-[0.2em] text-neutral-500">
                      0{activeIdx + 1} / 0{SKILL_GROUPS.length} Domains
                    </div>
                  </div>
                </div>

                {/* Progress Bar */}
                <div className="mt-4 h-[2px] w-full overflow-hidden rounded-full bg-white/10">
                  <motion.div
                    style={{ scaleX: scrollYProgress }}
                    className="h-full origin-left bg-white"
                  />
                </div>
              </div>

              {/* Right: Unfolding Interactive Stack Deck (all 5 domains visible; active opens dramatically) */}
              <div className="col-span-7 space-y-2.5">
                {SKILL_GROUPS.map((group, idx) => {
                  const isActive = idx === activeIdx;
                  return (
                    <TiltCard key={group.index} maxTilt={isActive ? 4 : 1}>
                      <div
                        onClick={() => jumpToDomain(idx)}
                        className={`cursor-pointer overflow-hidden rounded-2xl border backdrop-blur-xl transition-all duration-400 ${
                          isActive
                            ? "border-white/40 bg-neutral-950/95 p-6 shadow-[0_0_50px_rgba(255,255,255,0.06)]"
                            : "border-white/12 bg-black/70 px-6 py-3.5 opacity-65 hover:border-white/25 hover:opacity-95"
                        }`}
                      >
                        <div className="flex items-center justify-between gap-4">
                          <div className="flex items-center gap-3.5">
                            <span
                              className={`font-mono-tech text-xs tracking-[0.2em] ${
                                isActive ? "text-white" : "text-neutral-500"
                              }`}
                            >
                              {group.index}
                            </span>
                            <h3
                              className={`font-heading font-bold tracking-tight ${
                                isActive
                                  ? "text-xl text-white"
                                  : "text-base text-neutral-300"
                              }`}
                            >
                              {group.title}
                            </h3>
                          </div>
                          <span className="rounded-full border border-white/15 bg-white/5 px-3 py-0.5 font-mono-tech text-[11px] text-neutral-200">
                            {group.proficiency}%
                          </span>
                        </div>

                        <AnimatePresence initial={false}>
                          {isActive && (
                            <motion.div
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: "auto" }}
                              exit={{ opacity: 0, height: 0 }}
                              transition={{ duration: 0.35, ease: EASE }}
                              className="overflow-hidden"
                            >
                              <p className="mt-2 text-xs text-neutral-400">
                                {group.subtitle}
                              </p>

                              {/* Laser proficiency bar */}
                              <div className="mt-4 h-[2px] w-full overflow-hidden rounded-full bg-white/10">
                                <motion.div
                                  initial={{ scaleX: 0 }}
                                  animate={{ scaleX: group.proficiency / 100 }}
                                  transition={{ duration: 0.75, ease: EASE }}
                                  className="h-full w-full origin-left bg-gradient-to-r from-neutral-400 via-white to-white"
                                />
                              </div>

                              <div className="mt-5 flex flex-wrap gap-2">
                                {group.items.map((skill, sIdx) => (
                                  <motion.span
                                    key={skill}
                                    initial={{ opacity: 0, y: 10, scale: 0.88 }}
                                    animate={{ opacity: 1, y: 0, scale: 1 }}
                                    transition={{
                                      duration: 0.28,
                                      delay: Math.min(0.025 * sIdx, 0.28),
                                      ease: EASE,
                                    }}
                                    className="rounded-full border border-white/20 bg-white/[0.06] px-3 py-1 font-mono-tech text-[11px] text-white"
                                  >
                                    {skill}
                                  </motion.span>
                                ))}
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    </TiltCard>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-10 font-mono-tech text-[10px] uppercase tracking-[0.24em] text-neutral-500">
            <span>Scroll slowly to inspect stack domains</span>
            <span>Click any domain to focus</span>
          </div>
        </div>
      </div>

      {/* MOBILE / TABLET: Clean Marquee + Compact Staggered Matrix */}
      <div className="py-14 lg:hidden">
        <div className="mx-auto max-w-4xl px-5 sm:px-6">
          <Reveal from="down" distance={22}>
            <div className="mb-2 font-mono-tech text-[10px] uppercase tracking-[0.22em] text-neutral-400 sm:text-xs">
              03 // Core Competencies
            </div>
          </Reveal>
          <h2 className="mb-6 font-heading text-2xl font-bold tracking-tight text-white sm:mb-8 sm:text-4xl">
            <Reveal from="left" distance={45} className="inline-block mr-2">
              Technical
            </Reveal>
            <Reveal from="right" delay={0.1} distance={45} className="inline-block text-neutral-400">
              Expertise
            </Reveal>
          </h2>
        </div>

        <div className="mb-8 space-y-2.5 border-y border-white/10 bg-black/55 py-3.5 sm:mb-10 sm:py-4">
          <VelocityMarquee items={topRow} baseVelocity={-3.0} />
          <VelocityMarquee items={bottomRow} baseVelocity={2.6} />
        </div>

        <div className="mx-auto max-w-4xl space-y-3.5 px-5 sm:space-y-4 sm:px-6">
          {SKILL_GROUPS.map((group, idx) => (
            <Reveal
              key={group.index}
              from={idx % 2 === 0 ? "left" : "right"}
              distance={40}
              amount={0.15}
            >
              <div className="rounded-xl border border-white/15 bg-black/85 p-4 sm:p-6">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <span className="font-mono-tech text-[10px] text-neutral-500 sm:text-xs">
                      {group.index} {"//"} STACK
                    </span>
                    <h3 className="mt-0.5 font-heading text-base font-bold text-white sm:text-lg">
                      {group.title}
                    </h3>
                  </div>
                  <span className="font-mono-tech text-[11px] text-white sm:text-xs">
                    {group.proficiency}%
                  </span>
                </div>
                <div className="mt-2.5 h-[2px] w-full overflow-hidden bg-white/10 sm:mt-3">
                  <motion.div
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: group.proficiency / 100 }}
                    viewport={{ once: false, amount: 0.3 }}
                    transition={{ duration: 0.9, ease: EASE }}
                    className="h-full w-full origin-left bg-white"
                  />
                </div>
                <div className="mt-3 flex flex-wrap gap-1.5 sm:mt-4">
                  {group.items.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-full border border-white/10 bg-white/[0.03] px-2 py-0.5 font-mono-tech text-[9.5px] text-neutral-300 sm:px-2.5 sm:py-1 sm:text-[10px]"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
