"use client";

import { useEffect, useRef, useState, type MouseEvent } from "react";
import {
  motion,
  useMotionValue,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { GitHubIcon } from "@/components/icons/GitHubIcon";
import { PROFILE, PROJECTS, type ProjectItem } from "@/data/portfolio";
import { Reveal } from "@/components/Reveal";
import { TiltCard } from "@/components/TiltCard";

type FilterCategory = "All" | "Full-Stack" | "3D & Motion" | "Frontend";

const FILTERS: FilterCategory[] = ["All", "Full-Stack", "3D & Motion", "Frontend"];

function HorizontalProjectCard({
  project,
  x,
  tick,
}: {
  project: ProjectItem;
  x: MotionValue<number>;
  tick: MotionValue<number>;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const baseLeftRef = useRef(0);
  const [spotlight, setSpotlight] = useState({ x: 50, y: 50, active: false });

  useEffect(() => {
    const measure = () => {
      const el = cardRef.current;
      if (!el) return;
      baseLeftRef.current = el.getBoundingClientRect().left - x.get();
      tick.set(tick.get() + 1);
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [x, tick, project.id]);

  // 0 = off-right edge, 1 = slid into active frame
  const progress = useTransform([x, tick], (v: number[]) => {
    const left = baseLeftRef.current + v[0];
    const vw = typeof window !== "undefined" ? window.innerWidth : 1200;
    return Math.min(1, Math.max(0, (vw * 0.96 - left) / (vw * 0.34)));
  });

  const cardOpacity = useTransform(progress, [0, 0.32], [0.15, 1]);
  const cardY = useTransform(progress, [0, 1], [56, 0]);
  const cardRotateY = useTransform(progress, [0, 1], [22, 0]);
  const cardScale = useTransform(progress, [0, 1], [0.92, 1]);

  const handleMouseMove = (e: MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setSpotlight({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
      active: true,
    });
  };

  return (
    <div
      ref={cardRef}
      className="w-[82vw] shrink-0 sm:w-[58vw] md:w-[44vw] lg:w-[34vw]"
      style={{ perspective: 1150 }}
    >
      <motion.div
        style={{
          opacity: cardOpacity,
          y: cardY,
          rotateY: cardRotateY,
          scale: cardScale,
          transformOrigin: "0% 50%",
        }}
        className="h-full"
      >
        <TiltCard maxTilt={6} className="h-full">
          <article
            onMouseMove={handleMouseMove}
            onMouseLeave={() => setSpotlight((p) => ({ ...p, active: false }))}
            className="group relative flex h-[62vh] min-h-[420px] max-h-[540px] flex-col justify-between overflow-hidden rounded-2xl border border-white/15 bg-black/88 p-6 backdrop-blur-xl transition-colors duration-300 hover:border-white/35 hover:bg-neutral-950/95 md:p-8"
          >
            {/* Pointer radial spotlight */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 transition-opacity duration-500"
              style={{
                opacity: spotlight.active ? 1 : 0,
                background: spotlight.active
                  ? `radial-gradient(420px circle at ${spotlight.x}% ${spotlight.y}%, rgba(255,255,255,0.09), transparent 58%)`
                  : undefined,
              }}
            />

            <div className="relative z-10 overflow-y-auto pr-1">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2 font-mono-tech text-[11px] uppercase tracking-[0.2em] text-neutral-400">
                  <span className="text-white">{project.index}</span>
                  <span>{"//"}</span>
                  <span>{project.category}</span>
                  {project.featured && (
                    <span className="rounded-full border border-white/25 bg-white/10 px-2 py-0.5 text-[9px] text-white">
                      Featured
                    </span>
                  )}
                </div>
                <span className="font-mono-tech text-[11px] text-neutral-500">
                  {project.period}
                </span>
              </div>

              <h3 className="mt-4 font-heading text-2xl font-bold tracking-tight text-white">
                {project.title}
              </h3>
              <p className="mt-1 font-heading text-xs font-medium text-neutral-400 sm:text-sm">
                {project.subtitle}
              </p>

              <p className="mt-3.5 text-xs font-light leading-relaxed text-neutral-300 sm:text-sm">
                {project.description}
              </p>

              <ul className="mt-4 space-y-1.5 text-xs font-light text-neutral-400">
                {project.highlights.slice(0, 3).map((item, idx) => (
                  <li key={idx} className="flex gap-2">
                    <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-white/55" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="relative z-10 mt-5 border-t border-white/10 pt-4">
              <div className="flex flex-wrap gap-1.5">
                {project.tech.slice(0, 5).map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-0.5 font-mono-tech text-[10px] uppercase tracking-wider text-neutral-300"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {(project.githubUrl || project.liveUrl) && (
                <div className="mt-4 flex flex-wrap items-center gap-3">
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full border border-white/20 px-3.5 py-1.5 font-heading text-[11px] font-semibold uppercase tracking-widest text-neutral-200 transition-all duration-300 hover:border-white hover:bg-white hover:text-black"
                    >
                      <GitHubIcon className="h-3.5 w-3.5" />
                      GitHub
                      <ArrowUpRight className="h-3 w-3" />
                    </a>
                  )}
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full border border-white bg-white px-3.5 py-1.5 font-heading text-[11px] font-semibold uppercase tracking-widest text-black transition-all duration-300 hover:bg-transparent hover:text-white"
                    >
                      {project.liveLabel ?? "Live Demo"}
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

export function ProjectsSection() {
  const [activeFilter, setActiveFilter] = useState<FilterCategory>("All");
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [sectionHeight, setSectionHeight] = useState<number>(3600);
  const tick = useMotionValue(0);

  const filtered =
    activeFilter === "All"
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeFilter);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  useEffect(() => {
    const measure = () => {
      const track = trackRef.current;
      if (!track) return;
      const dist = Math.max(0, track.scrollWidth - window.innerWidth);
      // Compress scroll distance slightly so 9 cards feel brisk and engaging rather than tiring
      setSectionHeight(Math.round(dist * 0.72) + window.innerHeight);
      tick.set(tick.get() + 1);
    };

    measure();
    const ro = new ResizeObserver(measure);
    if (trackRef.current) ro.observe(trackRef.current);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [filtered.length, tick]);

  const x = useTransform(scrollYProgress, (v) => {
    const track = trackRef.current;
    if (!track) return 0;
    const vw = typeof window !== "undefined" ? window.innerWidth : 1200;
    return -Math.max(0, track.scrollWidth - vw) * v;
  });

  const handleFilterChange = (cat: FilterCategory) => {
    setActiveFilter(cat);
    const el = sectionRef.current;
    if (el) {
      const top = window.scrollY + el.getBoundingClientRect().top;
      if (window.scrollY > top + 80) {
        window.scrollTo({ top, behavior: "smooth" });
      }
    }
  };

  return (
    <section
      id="projects"
      ref={sectionRef}
      style={{ height: sectionHeight }}
      className="relative border-b border-white/10"
    >
      <div className="sticky top-0 flex h-[100svh] flex-col justify-center overflow-hidden pt-20 pb-10">
        <motion.div
          ref={trackRef}
          style={{ x }}
          className="flex w-max items-center gap-6 px-[6vw] will-change-transform md:gap-8"
        >
          {/* Intro Reel Panel */}
          <div className="flex w-[84vw] shrink-0 flex-col justify-center pr-4 sm:w-[60vw] md:w-[40vw] lg:w-[34vw]">
            <Reveal from="down" distance={24}>
              <div className="mb-3 font-mono-tech text-xs uppercase tracking-[0.25em] text-neutral-400">
                04 // Selected Archive
              </div>
            </Reveal>

            <h2 className="font-heading text-4xl font-extrabold leading-[0.96] tracking-tight text-white sm:text-5xl lg:text-6xl">
              <Reveal from="left" distance={60} className="block">
                Selected
              </Reveal>
              <Reveal
                from="right"
                delay={0.1}
                distance={60}
                className="block bg-gradient-to-r from-white via-neutral-300 to-neutral-500 bg-clip-text text-transparent"
              >
                Work
              </Reveal>
            </h2>

            <Reveal from="up" delay={0.18} distance={30}>
              <p className="mt-4 max-w-sm text-sm font-light leading-relaxed text-neutral-400">
                Scroll smoothly to glide through {filtered.length} shipped products,
                interactive 3D experiences, and full-stack platforms.
              </p>
            </Reveal>

            {/* Filter Pills */}
            <div
              className="mt-6 inline-flex w-fit flex-wrap gap-1.5 rounded-2xl border border-white/15 bg-black/75 p-1.5 backdrop-blur-md"
              role="tablist"
              aria-label="Filter projects by category"
            >
              {FILTERS.map((cat) => {
                const active = activeFilter === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => handleFilterChange(cat)}
                    className={`relative rounded-xl px-3.5 py-1.5 font-heading text-[11px] font-semibold uppercase tracking-wider transition-colors ${
                      active ? "text-black" : "text-neutral-400 hover:text-white"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="project-filter-pill"
                        transition={{ type: "spring", stiffness: 380, damping: 32 }}
                        className="absolute inset-0 rounded-xl bg-white"
                      />
                    )}
                    <span className="relative z-10">{cat}</span>
                  </button>
                );
              })}
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-4">
              <span className="font-mono-tech text-[11px] uppercase tracking-[0.28em] text-neutral-400">
                Keep scrolling →
              </span>
              <a
                href={PROFILE.githubRepos}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-heading text-xs font-semibold uppercase tracking-widest text-white underline decoration-white/30 underline-offset-4 transition-colors hover:decoration-white"
              >
                <GitHubIcon className="h-3.5 w-3.5" />
                All Repos
                <ArrowUpRight className="h-3 w-3" />
              </a>
            </div>
          </div>

          {/* Horizontal Project Reel Cards */}
          {filtered.map((project) => (
            <HorizontalProjectCard
              key={project.id}
              project={project}
              x={x}
              tick={tick}
            />
          ))}

          <div className="w-[8vw] shrink-0" />
        </motion.div>

        {/* Bottom Cinema Reel Progress Track */}
        <div className="absolute inset-x-[6vw] bottom-6 flex items-center gap-4">
          <div className="h-[2px] flex-1 overflow-hidden rounded-full bg-white/10">
            <motion.div
              className="h-full origin-left bg-white"
              style={{ scaleX: scrollYProgress }}
            />
          </div>
          <span className="font-mono-tech text-[10px] uppercase tracking-[0.24em] text-neutral-400">
            {String(filtered.length).padStart(2, "0")} Works
          </span>
        </div>
      </div>
    </section>
  );
}
