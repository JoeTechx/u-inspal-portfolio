"use client";

import { useRef, useSyncExternalStore } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { GitHubIcon } from "@/components/icons/GitHubIcon";
import { EXPERIENCES } from "@/data/portfolio";

const emptySubscribe = () => () => {};

export function ExperienceSection() {
  const isClient = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 75%", "end 70%"],
  });

  const spineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section id="experience" className="relative border-b border-white/10 py-24 md:py-32">
      <div className="mx-auto max-w-5xl px-6 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="mb-16"
        >
          <div className="mb-3 font-mono-tech text-xs uppercase tracking-[0.25em] text-neutral-400">
            02 // Career Trajectory
          </div>
          <h2 className="font-heading text-3xl font-bold tracking-tight text-white sm:text-4xl md:text-5xl">
            Professional Experience
          </h2>
          <div className="mt-3 h-[2px] w-12 bg-white" />
        </motion.div>

        <div ref={containerRef} className="relative pl-8 md:pl-12">
          {/* Base Spine */}
          <div className="absolute bottom-0 left-[5px] top-2 w-[1px] bg-white/15 md:left-[7px]" />
          {/* Animated Active Spine */}
          <motion.div
            style={{ height: isClient ? spineHeight : "0%" }}
            className="absolute left-[5px] top-2 w-[1px] bg-white md:left-[7px]"
          />

          <div className="space-y-10">
            {EXPERIENCES.map((exp, idx) => (
              <motion.article
                key={exp.id}
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.7,
                  delay: Math.min(idx * 0.06, 0.25),
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="group relative rounded-xl border border-white/10 bg-black/70 p-6 backdrop-blur-md transition-colors duration-300 hover:border-white/30 hover:bg-neutral-950/90 md:p-8"
              >
                {/* Timeline Dot */}
                <span className="absolute -left-[33px] top-8 flex h-3 w-3 items-center justify-center rounded-full border border-white bg-black transition-transform duration-300 group-hover:scale-125 group-hover:bg-white md:-left-[47px] md:h-3.5 md:w-3.5" />

                <div className="flex flex-col justify-between gap-3 border-b border-white/10 pb-5 sm:flex-row sm:items-start">
                  <div>
                    <h3 className="font-heading text-xl font-bold text-white md:text-2xl">
                      {exp.role}
                    </h3>
                    <div className="mt-1 flex flex-wrap items-center gap-2 text-sm text-neutral-300">
                      <span className="font-medium text-white">{exp.company}</span>
                      {exp.context && (
                        <>
                          <span className="text-neutral-600">·</span>
                          <span className="text-neutral-400">{exp.context}</span>
                        </>
                      )}
                    </div>
                  </div>
                  <span className="inline-block shrink-0 rounded-full border border-white/15 bg-white/5 px-3.5 py-1 font-mono-tech text-xs text-neutral-300">
                    {exp.period}
                  </span>
                </div>

                <ul className="mt-5 space-y-2.5 text-sm font-light leading-relaxed text-neutral-300 md:text-[15px]">
                  {exp.highlights.map((bullet, bIdx) => (
                    <li key={bIdx} className="flex gap-3">
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-neutral-400" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-4 pt-2">
                  <div className="flex flex-wrap gap-2">
                    {exp.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 font-mono-tech text-[10px] uppercase tracking-wider text-neutral-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {(exp.githubUrl || exp.liveUrl) && (
                    <div className="relative z-10 flex flex-wrap items-center gap-4">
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
                          className="inline-flex items-center gap-1.5 font-heading text-xs font-semibold uppercase tracking-widest text-white underline decoration-white/30 underline-offset-4 transition-colors hover:decoration-white"
                        >
                          Live Demo
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      )}
                    </div>
                  )}
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
