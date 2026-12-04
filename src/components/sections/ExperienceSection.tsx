"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { GitHubIcon } from "@/components/icons/GitHubIcon";
import { EXPERIENCES, type ExperienceItem } from "@/data/portfolio";
import { Reveal } from "@/components/Reveal";
import { TiltCard } from "@/components/TiltCard";

function StackingExperienceCard({
  exp,
  idx,
  total,
  isActive,
  onActivate,
}: {
  exp: ExperienceItem;
  idx: number;
  total: number;
  isActive: boolean;
  onActivate: () => void;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ["start 140px", "end 140px"],
  });

  // Subtle depth compression as the next card stacks over it
  const targetScale = 1 - (total - 1 - idx) * 0.015;
  const scale = useTransform(scrollYProgress, [0, 1], [1, targetScale]);

  useEffect(() => {
    const el = cardRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) onActivate();
        });
      },
      { rootMargin: "-32% 0px -48% 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [onActivate]);

  return (
    <div
      id={`exp-${exp.id}`}
      ref={cardRef}
      className="lg:sticky"
      style={{ top: `calc(6rem + ${idx * 0.7}rem)` }}
    >
      <motion.div style={{ scale }}>
        <TiltCard maxTilt={4}>
          <article
            className={`group relative overflow-hidden rounded-2xl border p-6 backdrop-blur-xl transition-all duration-500 md:p-8 ${
              isActive
                ? "border-white/35 bg-neutral-950/95 shadow-[0_12px_50px_rgba(0,0,0,0.9)]"
                : "border-white/15 bg-black/90 shadow-[0_8px_36px_rgba(0,0,0,0.8)] hover:border-white/30"
            }`}
          >
            {/* Subtle top highlight hairline */}
            <div
              className={`pointer-events-none absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-white/50 to-transparent transition-opacity duration-500 ${
                isActive ? "opacity-100" : "opacity-0"
              }`}
            />

            <div className="flex flex-wrap items-start justify-between gap-3 border-b border-white/10 pb-4">
              <div>
                <span className="font-mono-tech text-[11px] uppercase tracking-[0.22em] text-neutral-400">
                  0{idx + 1} {"//"} {exp.company}
                  {exp.context ? ` · ${exp.context}` : ""}
                </span>
                <h3 className="mt-1.5 font-heading text-xl font-bold text-white md:text-2xl">
                  {exp.role}
                </h3>
              </div>
              <span className="shrink-0 rounded-full border border-white/20 bg-white/5 px-3.5 py-1 font-mono-tech text-xs text-neutral-200">
                {exp.period}
              </span>
            </div>

            <ul className="mt-4 space-y-2 text-sm font-light leading-relaxed text-neutral-300">
              {exp.highlights.map((bullet, bIdx) => (
                <li key={bIdx} className="flex gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-white/70" />
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-4">
              <div className="flex flex-wrap gap-1.5">
                {exp.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-white/12 bg-white/[0.04] px-2.5 py-0.5 font-mono-tech text-[10px] uppercase tracking-wider text-neutral-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {(exp.githubUrl || exp.liveUrl) && (
                <div className="flex flex-wrap items-center gap-4">
                  {exp.githubUrl && (
                    <a
                      href={exp.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-heading text-xs font-semibold uppercase tracking-widest text-neutral-300 transition-colors hover:text-white"
                    >
                      <GitHubIcon className="h-3.5 w-3.5" />
                      GitHub
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}
                  {exp.liveUrl && (
                    <a
                      href={exp.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full border border-white bg-white px-3.5 py-1.5 font-heading text-[11px] font-semibold uppercase tracking-widest text-black transition-all hover:bg-transparent hover:text-white"
                    >
                      Live Demo
                      <ArrowUpRight className="h-3 w-3" />
                    </a>
                  )}
                </div>
              )}
            </div>
          </article>
        </TiltCard>
      </motion.div>
    </div>
  );
}

export function ExperienceSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeIdx, setActiveIdx] = useState(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 120px", "end end"],
  });

  const spineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  const scrollToRole = (id: string) => {
    const el = document.getElementById(`exp-${id}`);
    if (!el) return;
    const top = window.scrollY + el.getBoundingClientRect().top - 104;
    window.scrollTo({ top, behavior: "smooth" });
  };

  return (
    <section
      id="experience"
      className="relative border-b border-white/10 py-16 md:py-24"
    >
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <div
          ref={containerRef}
          className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12"
        >
          {/* Sticky Left Rail: stays pinned while stacking cards scroll on the right */}
          <div className="lg:sticky lg:top-24 lg:col-span-5">
            <Reveal from="down" distance={24}>
              <div className="mb-3 font-mono-tech text-xs uppercase tracking-[0.25em] text-neutral-400">
                02 // Career Trajectory
              </div>
            </Reveal>

            <h2 className="font-heading text-4xl font-extrabold leading-[0.98] tracking-tight text-white sm:text-5xl">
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

            <Reveal from="left" delay={0.16} distance={30}>
              <div className="mt-3 h-[2px] w-14 bg-white" />
            </Reveal>

            <Reveal from="up" delay={0.2} distance={28}>
              <p className="mt-4 max-w-sm text-sm font-light leading-relaxed text-neutral-400">
                Four years shipping interactive 3D interfaces, mobile learning ecosystems,
                and encrypted real-time platforms.
              </p>
            </Reveal>

            {/* Live Sticky Milestone Spine */}
            <div className="relative mt-7 hidden pl-7 lg:block">
              <div className="absolute bottom-2 left-[5px] top-2 w-[1.5px] bg-white/15" />
              <motion.div
                style={{ height: spineHeight }}
                className="absolute left-[5px] top-2 w-[1.5px] bg-white"
              />

              <div className="space-y-1.5">
                {EXPERIENCES.map((exp, idx) => {
                  const isActive = idx === activeIdx;
                  return (
                    <button
                      key={exp.id}
                      type="button"
                      onClick={() => scrollToRole(exp.id)}
                      className={`group relative flex w-full items-center justify-between rounded-xl border px-3.5 py-2 text-left transition-all duration-300 ${
                        isActive
                          ? "border-white/30 bg-white/[0.08] text-white"
                          : "border-transparent text-neutral-500 hover:border-white/10 hover:text-neutral-300"
                      }`}
                    >
                      <span
                        className={`absolute -left-[26px] h-2.5 w-2.5 rounded-full border transition-all duration-300 ${
                          isActive
                            ? "scale-125 border-white bg-white"
                            : "border-white/30 bg-black"
                        }`}
                      />
                      <span className="font-heading text-xs font-semibold">
                        {exp.company}
                      </span>
                      <span className="font-mono-tech text-[10px] text-neutral-400">
                        {exp.period.split("–")[0].trim()}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-3 font-mono-tech text-[10px] uppercase tracking-[0.22em] text-neutral-500">
                <span>Active Chapter</span>
                <span className="text-white">
                  0{activeIdx + 1} / 0{EXPERIENCES.length}
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: Sticky Stacking Deck */}
          <div className="space-y-6 lg:col-span-7">
            {EXPERIENCES.map((exp, idx) => (
              <StackingExperienceCard
                key={exp.id}
                exp={exp}
                idx={idx}
                total={EXPERIENCES.length}
                isActive={idx === activeIdx}
                onActivate={() => setActiveIdx(idx)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
