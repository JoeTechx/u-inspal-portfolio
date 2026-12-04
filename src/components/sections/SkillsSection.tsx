"use client";

import { useRef } from "react";
import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from "framer-motion";
import { MARQUEE_TECH, SKILL_GROUPS } from "@/data/portfolio";
import { Reveal } from "@/components/Reveal";
import { TiltCard } from "@/components/TiltCard";

function VelocityMarquee({
  items,
  baseVelocity = -38,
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
  const half = Math.ceil(MARQUEE_TECH.length / 2);
  const topRow = MARQUEE_TECH.slice(0, half);
  const bottomRow = MARQUEE_TECH.slice(half);

  return (
    <section
      id="skills"
      className="relative overflow-x-clip border-b border-white/10 py-16 md:py-24"
    >
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <div className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <Reveal from="down" distance={24}>
              <div className="mb-3 font-mono-tech text-xs uppercase tracking-[0.25em] text-neutral-400">
                03 // Core Competencies
              </div>
            </Reveal>
            <h2 className="font-heading text-4xl font-extrabold leading-[0.98] tracking-tight text-white sm:text-5xl md:text-6xl">
              <Reveal from="left" distance={65} className="inline-block mr-3">
                Technical
              </Reveal>
              <Reveal
                from="right"
                delay={0.1}
                distance={65}
                className="inline-block bg-gradient-to-r from-white via-neutral-300 to-neutral-500 bg-clip-text text-transparent"
              >
                Expertise
              </Reveal>
            </h2>
            <Reveal from="left" delay={0.15} distance={30}>
              <div className="mt-3 h-[2px] w-14 bg-white" />
            </Reveal>
          </div>
          <Reveal from="right" delay={0.18} distance={48}>
            <p className="max-w-md text-sm font-light leading-relaxed text-neutral-400 sm:text-base">
              From interactive 3D WebGL scenes and smooth UI choreography to encrypted
              real-time backends and cross-platform mobile apps.
            </p>
          </Reveal>
        </div>
      </div>

      {/* Scroll-velocity-reactive dual-direction marquee */}
      <div className="mb-12 space-y-4 border-y border-white/10 bg-black/55 py-5 backdrop-blur-md">
        <VelocityMarquee items={topRow} baseVelocity={-3.2} />
        <VelocityMarquee items={bottomRow} baseVelocity={2.8} />
      </div>

      {/* Indexed Skill Matrix with 3D Tilt Cards */}
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          {SKILL_GROUPS.map((group, idx) => {
            const isFullWidth =
              SKILL_GROUPS.length % 2 === 1 && idx === SKILL_GROUPS.length - 1;
            const direction = isFullWidth
              ? "zoom"
              : idx % 2 === 0
              ? "left"
              : "right";

            return (
              <Reveal
                key={group.index}
                from={direction}
                delay={idx * 0.06}
                distance={55}
                amount={0.18}
                className={isFullWidth ? "lg:col-span-2" : ""}
              >
                <TiltCard maxTilt={5} className="h-full">
                  <div className="group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-white/15 bg-black/85 p-7 backdrop-blur-md transition-colors duration-300 hover:border-white/35 hover:bg-neutral-950/95 md:p-8">
                    {/* Ghost Index Watermark */}
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute -right-2 -top-4 font-heading text-8xl font-black leading-none text-white/[0.03] transition-colors duration-500 group-hover:text-white/[0.07]"
                    >
                      {group.index}
                    </span>

                    <div className="relative z-10">
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <span className="font-mono-tech text-xs tracking-[0.2em] text-neutral-500">
                            {group.index} {"//"} STACK
                          </span>
                          <h3 className="mt-2 font-heading text-xl font-bold text-white">
                            {group.title}
                          </h3>
                          <p className="mt-1 text-xs text-neutral-400">
                            {group.subtitle}
                          </p>
                        </div>
                        <span className="rounded-full border border-white/15 bg-white/5 px-3 py-1 font-mono-tech text-xs text-white">
                          {group.proficiency}%
                        </span>
                      </div>

                      {/* Animated proficiency bar (replays when scrolling back into view) */}
                      <div className="mt-5 h-[2.5px] w-full overflow-hidden rounded-full bg-white/10">
                        <motion.div
                          initial={{ scaleX: 0 }}
                          whileInView={{ scaleX: group.proficiency / 100 }}
                          viewport={{ once: false, amount: 0.35 }}
                          transition={{
                            duration: 1.0,
                            delay: 0.12,
                            ease: [0.16, 1, 0.3, 1],
                          }}
                          className="h-full w-full origin-left bg-gradient-to-r from-neutral-400 via-white to-white"
                        />
                      </div>
                    </div>

                    <div className="relative z-10 mt-6 flex flex-wrap gap-2">
                      {group.items.map((skill, sIdx) => (
                        <motion.span
                          key={skill}
                          initial={{ opacity: 0, scale: 0.85 }}
                          whileInView={{ opacity: 1, scale: 1 }}
                          viewport={{ once: false, amount: 0.25 }}
                          transition={{
                            duration: 0.35,
                            delay: Math.min(0.03 * sIdx, 0.3),
                          }}
                          whileHover={{ scale: 1.07, y: -2 }}
                          className="rounded-full border border-white/12 bg-white/[0.04] px-3 py-1 font-mono-tech text-[11px] text-neutral-300 transition-colors group-hover:border-white/25 group-hover:text-white"
                        >
                          {skill}
                        </motion.span>
                      ))}
                    </div>
                  </div>
                </TiltCard>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
