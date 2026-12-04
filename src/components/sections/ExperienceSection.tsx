"use client";

import { useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
  useTransform,
} from "framer-motion";
import { ArrowUpRight, Check } from "lucide-react";
import { GitHubIcon } from "@/components/icons/GitHubIcon";
import { EXPERIENCES } from "@/data/portfolio";
import { Reveal } from "@/components/Reveal";
import { TiltCard } from "@/components/TiltCard";

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

function MobileExperienceCard({
  exp,
  idx,
}: {
  exp: (typeof EXPERIENCES)[number];
  idx: number;
}) {
  const [expanded, setExpanded] = useState(false);
  const visibleHighlights = expanded ? exp.highlights : exp.highlights.slice(0, 2);
  const visibleStack = expanded ? exp.stack : exp.stack.slice(0, 4);
  const hasMore = exp.highlights.length > 2 || exp.stack.length > 4;

  return (
    <Reveal
      from={idx % 2 === 0 ? "left" : "right"}
      distance={36}
      amount={0.15}
    >
      <article className="rounded-xl border border-white/15 bg-black/80 p-4 backdrop-blur-md sm:p-6">
        <div className="flex flex-wrap items-start justify-between gap-2 border-b border-white/10 pb-3">
          <div className="min-w-0">
            <span className="font-mono-tech text-[9.5px] uppercase tracking-[0.18em] text-neutral-400 sm:text-[10px]">
              0{idx + 1} {"//"} {exp.company}
            </span>
            <h3 className="mt-0.5 font-heading text-base font-bold text-white sm:text-lg">
              {exp.role}
            </h3>
          </div>
          <span className="shrink-0 rounded-full border border-white/15 bg-white/5 px-2.5 py-0.5 font-mono-tech text-[10px] text-neutral-300 sm:px-3 sm:py-1 sm:text-[11px]">
            {exp.period}
          </span>
        </div>

        <ul className="mt-3 space-y-1.5 text-xs font-light leading-relaxed text-neutral-300 sm:mt-4 sm:space-y-2 sm:text-sm">
          {visibleHighlights.map((bullet, bIdx) => (
            <li key={bIdx} className="flex gap-2">
              <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-white/60" />
              <span className={expanded ? "" : "line-clamp-2"}>{bullet}</span>
            </li>
          ))}
        </ul>

        {hasMore && (
          <button
            type="button"
            onClick={() => setExpanded((prev) => !prev)}
            className="mt-1.5 font-mono-tech text-[9px] uppercase tracking-[0.14em] text-neutral-400 underline decoration-white/25 underline-offset-4 hover:text-white"
          >
            {expanded ? "Show less" : `Show more (${exp.highlights.length} details)`}
          </button>
        )}

        <div className="mt-3.5 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-3">
          <div className="flex flex-wrap gap-1">
            {visibleStack.map((tech) => (
              <span
                key={tech}
                className="rounded-full border border-white/10 bg-white/[0.03] px-2 py-0.5 font-mono-tech text-[9.5px] text-neutral-300 sm:px-2.5 sm:text-[10px]"
              >
                {tech}
              </span>
            ))}
            {!expanded && exp.stack.length > 4 && (
              <span className="rounded-full border border-white/10 bg-white/[0.03] px-2 py-0.5 font-mono-tech text-[9.5px] text-neutral-400">
                +{exp.stack.length - 4}
              </span>
            )}
          </div>

          {(exp.githubUrl || exp.liveUrl) && (
            <div className="flex items-center gap-3">
              {exp.githubUrl && (
                <a
                  href={exp.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-heading text-[11px] font-semibold uppercase tracking-wider text-neutral-300"
                >
                  <GitHubIcon className="h-3 w-3" />
                  GitHub
                </a>
              )}
              {exp.liveUrl && (
                <a
                  href={exp.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-heading text-[11px] font-semibold uppercase tracking-wider text-white underline"
                >
                  Live Demo
                  <ArrowUpRight className="h-3 w-3" />
                </a>
              )}
            </div>
          )}
        </div>
      </article>
    </Reveal>
  );
}

export function ExperienceSection() {
  const stageRef = useRef<HTMLDivElement>(null);
  const [activeIdx, setActiveIdx] = useState(0);
  const [showAllMobile, setShowAllMobile] = useState(false);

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
    const targetProgress = (idx + 0.4) / EXPERIENCES.length;
    window.scrollTo({
      top: docTop + scrollable * targetProgress,
      behavior: "smooth",
    });
  };

  const activeExp = EXPERIENCES[activeIdx];

  return (
    <section id="experience" className="relative border-b border-white/10">
      {/* DESKTOP: Strong Sticky Slow-Scroll Timeline Stage */}
      <div
        ref={stageRef}
        className="relative hidden lg:block"
        style={{ height: "400vh" }}
      >
        <div className="sticky top-0 flex h-[100svh] flex-col justify-center overflow-hidden pt-20 pb-8">
          <div className="mx-auto w-full max-w-6xl px-10">
            <div className="grid grid-cols-12 items-center gap-12">
              {/* Left: Cleanly Aligned Timeline Rail & Milestones */}
              <div className="col-span-5">
                <Reveal from="down" distance={22}>
                  <div className="mb-2.5 font-mono-tech text-xs uppercase tracking-[0.25em] text-neutral-400">
                    02 // Career Trajectory
                  </div>
                </Reveal>
                <h2 className="font-heading text-4xl font-extrabold leading-[0.98] tracking-tight text-white xl:text-5xl">
                  <Reveal from="left" distance={55} className="block">
                    Professional
                  </Reveal>
                  <Reveal
                    from="right"
                    delay={0.1}
                    distance={55}
                    className="block bg-gradient-to-r from-white via-neutral-300 to-neutral-500 bg-clip-text text-transparent"
                  >
                    Experience
                  </Reveal>
                </h2>

                {/* Perfectly Aligned Vertical Timeline Spine */}
                <div className="relative mt-7 pl-10">
                  {/* Base rail centered at left = 11px */}
                  <div className="absolute bottom-4 left-[11px] top-4 w-[1.5px] bg-white/15" />
                  {/* Scrubbed white fill rail */}
                  <motion.div
                    style={{ scaleY: spineScaleY }}
                    className="absolute bottom-4 left-[11px] top-4 w-[1.5px] origin-top bg-white"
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
                              ? "border-white/35 bg-white/[0.08] text-white shadow-[0_0_24px_rgba(255,255,255,0.06)]"
                              : isPassed
                              ? "border-white/12 bg-black/50 text-neutral-300 hover:border-white/25"
                              : "border-transparent bg-transparent text-neutral-500 hover:border-white/10 hover:text-neutral-300"
                          }`}
                        >
                          {/* Milestone node centered on x=11.75px -> left = 11.75 - 10 - 40(pl-10) = -38.25px */}
                          <span
                            className={`absolute -left-[38px] top-1/2 flex h-5 w-5 -translate-y-1/2 items-center justify-center rounded-full border text-[9px] font-bold transition-all duration-300 ${
                              isActive
                                ? "scale-115 border-white bg-white text-black shadow-[0_0_12px_rgba(255,255,255,0.7)]"
                                : isPassed
                                ? "border-white/80 bg-black text-white"
                                : "border-white/25 bg-black text-neutral-500"
                            }`}
                          >
                            {isPassed ? (
                              <Check className="h-3 w-3" strokeWidth={3} />
                            ) : (
                              `0${idx + 1}`
                            )}
                          </span>

                          <div className="min-w-0 pr-3">
                            <div className="truncate font-heading text-sm font-semibold">
                              {exp.company}
                            </div>
                            <div className="truncate font-mono-tech text-[10px] uppercase tracking-wider text-neutral-400">
                              {exp.role}
                            </div>
                          </div>
                          <span className="shrink-0 font-mono-tech text-[10px] text-neutral-400">
                            {exp.period.split("–")[0].trim()}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-3 font-mono-tech text-[10px] uppercase tracking-[0.22em] text-neutral-500">
                  <span>Scroll slowly · Sticky Stage</span>
                  <span className="text-white">
                    0{activeIdx + 1} / 0{EXPERIENCES.length}
                  </span>
                </div>
              </div>

              {/* Right: Clean Single-Slot 3D Depth Viewport */}
              <div className="col-span-7" style={{ perspective: 1200 }}>
                <TiltCard maxTilt={4}>
                  <div className="relative min-h-[430px] overflow-hidden rounded-2xl border border-white/20 bg-black/90 p-9 backdrop-blur-xl shadow-[0_0_70px_rgba(255,255,255,0.05)]">
                    <AnimatePresence mode="wait">
                      <motion.article
                        key={activeExp.id}
                        initial={{ opacity: 0, y: 40, rotateX: -8, scale: 0.96 }}
                        animate={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -36, rotateX: 8, scale: 0.96 }}
                        transition={{ duration: 0.42, ease: EASE }}
                        className="flex h-full flex-col justify-between"
                      >
                        <div>
                          <div className="flex flex-wrap items-start justify-between gap-4 border-b border-white/10 pb-5">
                            <div>
                              <span className="font-mono-tech text-[11px] uppercase tracking-[0.24em] text-neutral-400">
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
                                initial={{ opacity: 0, x: -14 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{
                                  duration: 0.32,
                                  delay: 0.06 + bIdx * 0.05,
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

      {/* MOBILE / TABLET: Compact Truncated Staggered Cards */}
      <div className="mx-auto max-w-4xl px-5 py-14 sm:px-6 lg:hidden">
        <Reveal from="down" distance={22}>
          <div className="mb-2 font-mono-tech text-[10px] uppercase tracking-[0.22em] text-neutral-400 sm:text-xs">
            02 // Career Trajectory
          </div>
        </Reveal>
        <h2 className="mb-6 font-heading text-2xl font-bold tracking-tight text-white sm:mb-8 sm:text-4xl">
          <Reveal from="left" distance={45} className="inline-block mr-2">
            Professional
          </Reveal>
          <Reveal from="right" delay={0.1} distance={45} className="inline-block text-neutral-400">
            Experience
          </Reveal>
        </h2>

        <div className="space-y-3.5 sm:space-y-5">
          {(showAllMobile ? EXPERIENCES : EXPERIENCES.slice(0, 3)).map((exp, idx) => (
            <MobileExperienceCard key={exp.id} exp={exp} idx={idx} />
          ))}
        </div>

        {EXPERIENCES.length > 3 && (
          <div className="mt-5 flex justify-center">
            <button
              type="button"
              onClick={() => setShowAllMobile((prev) => !prev)}
              className="rounded-full border border-white/20 bg-black/70 px-4 py-1.5 font-mono-tech text-[9.5px] uppercase tracking-[0.18em] text-white transition-colors hover:border-white hover:bg-white hover:text-black"
            >
              {showAllMobile
                ? "Show fewer roles"
                : `View all ${EXPERIENCES.length} roles`}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
