"use client";

import { motion } from "framer-motion";
import { MARQUEE_TECH, SKILL_GROUPS } from "@/data/portfolio";

export function SkillsSection() {
  const half = Math.ceil(MARQUEE_TECH.length / 2);
  const topRow = MARQUEE_TECH.slice(0, half);
  const bottomRow = MARQUEE_TECH.slice(half);

  return (
    <section id="skills" className="relative border-b border-white/10 py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end"
        >
          <div>
            <div className="mb-3 font-mono-tech text-xs uppercase tracking-[0.25em] text-neutral-400">
              03 // Core Competencies
            </div>
            <h2 className="font-heading text-3xl font-bold tracking-tight text-white sm:text-4xl md:text-5xl">
              Technical Expertise
            </h2>
            <div className="mt-3 h-[2px] w-12 bg-white" />
          </div>
          <p className="max-w-md text-sm font-light leading-relaxed text-neutral-400 sm:text-base">
            From interactive 3D WebGL scenes and smooth UI choreography to encrypted
            real-time backends and cross-platform mobile apps.
          </p>
        </motion.div>
      </div>

      {/* Dual-direction monochrome marquee */}
      <div className="marquee-pause mb-16 overflow-hidden border-y border-white/10 bg-black/50 py-5 backdrop-blur-sm">
        <div className="flex w-max animate-marquee-left items-center gap-10">
          {[...topRow, ...topRow, ...topRow].map((item, idx) => (
            <span
              key={`top-${idx}`}
              className="inline-flex items-center gap-3 font-heading text-xs font-medium uppercase tracking-[0.22em] text-neutral-400 transition-colors hover:text-white sm:text-sm"
            >
              <span className="h-1 w-1 rounded-full bg-white/40" />
              {item}
            </span>
          ))}
        </div>

        <div className="mt-4 flex w-max animate-marquee-right items-center gap-10">
          {[...bottomRow, ...bottomRow, ...bottomRow].map((item, idx) => (
            <span
              key={`bot-${idx}`}
              className="inline-flex items-center gap-3 font-heading text-xs font-medium uppercase tracking-[0.22em] text-neutral-500 transition-colors hover:text-white sm:text-sm"
            >
              <span className="h-1 w-1 rounded-full bg-white/30" />
              {item}
            </span>
          ))}
        </div>
      </div>

      {/* Indexed Skill Matrix */}
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <div className="grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-white/15 bg-white/15 lg:grid-cols-2">
          {SKILL_GROUPS.map((group, idx) => {
            const isFullWidth =
              SKILL_GROUPS.length % 2 === 1 && idx === SKILL_GROUPS.length - 1;
            return (
              <motion.div
                key={group.index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.65, delay: idx * 0.06 }}
                className={`group flex flex-col justify-between bg-black/85 p-7 backdrop-blur-md transition-colors duration-300 hover:bg-neutral-950/95 md:p-8 ${
                  isFullWidth ? "lg:col-span-2" : ""
                }`}
              >
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <span className="font-mono-tech text-xs tracking-[0.2em] text-neutral-500">
                        {group.index} {"//"} STACK
                      </span>
                      <h3 className="mt-2 font-heading text-xl font-bold text-white">
                        {group.title}
                      </h3>
                      <p className="mt-1 text-xs text-neutral-400">{group.subtitle}</p>
                    </div>
                    <span className="font-mono-tech text-xs text-neutral-400">
                      {group.proficiency}%
                    </span>
                  </div>

                  {/* Animated proficiency bar */}
                  <div className="mt-5 h-[2px] w-full overflow-hidden bg-white/10">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${group.proficiency}%` }}
                      viewport={{ once: true, amount: 0.4 }}
                      transition={{
                        duration: 1.1,
                        delay: 0.15,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                      className="h-full bg-white"
                    />
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap gap-2">
                  {group.items.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 font-mono-tech text-[11px] text-neutral-300 transition-colors group-hover:border-white/20 group-hover:text-white"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
