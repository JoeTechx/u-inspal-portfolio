"use client";

import { useEffect, useRef, useState, type MouseEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { GitHubIcon } from "@/components/icons/GitHubIcon";
import { PROFILE, PROJECTS, type ProjectItem } from "@/data/portfolio";
import { Reveal } from "@/components/Reveal";
import { TiltCard } from "@/components/TiltCard";

type FilterCategory = "All" | "Full-Stack" | "3D & Motion" | "Frontend";

const FILTERS: FilterCategory[] = ["All", "Full-Stack", "3D & Motion", "Frontend"];
const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

function ProjectReelItem({
  project,
  isActive,
  onFocus,
}: {
  project: ProjectItem;
  isActive: boolean;
  onFocus: () => void;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [spotlight, setSpotlight] = useState({ x: 50, y: 50, active: false });

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) onFocus();
        });
      },
      { rootMargin: "-38% 0px -42% 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [onFocus]);

  const handleMouseMove = (e: MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setSpotlight({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
      active: true,
    });
  };

  return (
    <div ref={ref} onClick={onFocus}>
      <Reveal from="right" distance={45} amount={0.18}>
        <TiltCard maxTilt={4}>
          <article
            onMouseMove={handleMouseMove}
            onMouseLeave={() => setSpotlight((p) => ({ ...p, active: false }))}
            className={`group relative cursor-pointer overflow-hidden rounded-2xl border p-6 backdrop-blur-xl transition-all duration-500 md:p-7 ${
              isActive
                ? "border-white/45 bg-neutral-950/95 opacity-100 shadow-[0_0_45px_rgba(255,255,255,0.06)]"
                : "border-white/12 bg-black/75 opacity-65 hover:border-white/25 hover:opacity-95"
            }`}
          >
            {/* Pointer radial spotlight */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 transition-opacity duration-500"
              style={{
                opacity: spotlight.active ? 1 : 0,
                background: spotlight.active
                  ? `radial-gradient(380px circle at ${spotlight.x}% ${spotlight.y}%, rgba(255,255,255,0.08), transparent 58%)`
                  : undefined,
              }}
            />

            <div className="relative z-10">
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

              <div className="mt-3 flex items-baseline justify-between gap-4">
                <div>
                  <h3 className="font-heading text-xl font-bold tracking-tight text-white sm:text-2xl">
                    {project.title}
                  </h3>
                  <p className="mt-0.5 font-heading text-xs font-medium text-neutral-400 sm:text-sm">
                    {project.subtitle}
                  </p>
                </div>
                <span
                  className={`hidden h-2.5 w-2.5 shrink-0 rounded-full transition-all duration-300 lg:block ${
                    isActive ? "scale-110 bg-white shadow-[0_0_10px_#fff]" : "bg-white/20"
                  }`}
                />
              </div>

              <p className="mt-3 text-xs font-light leading-relaxed text-neutral-300 sm:text-sm">
                {project.description}
              </p>

              {/* Inline highlights & links for mobile/tablet where left sticky stage is hidden */}
              <div className="mt-4 lg:hidden">
                <div className="flex flex-wrap gap-1.5">
                  {project.tech.slice(0, 5).map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-0.5 font-mono-tech text-[10px] text-neutral-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                {(project.githubUrl || project.liveUrl) && (
                  <div className="mt-4 flex flex-wrap gap-3 border-t border-white/10 pt-3">
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full border border-white/20 px-3.5 py-1.5 font-heading text-[11px] font-semibold uppercase tracking-widest text-neutral-200"
                      >
                        <GitHubIcon className="h-3.5 w-3.5" />
                        GitHub
                      </a>
                    )}
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full border border-white bg-white px-3.5 py-1.5 font-heading text-[11px] font-semibold uppercase tracking-widest text-black"
                      >
                        {project.liveLabel ?? "Live Demo"}
                        <ArrowUpRight className="h-3 w-3" />
                      </a>
                    )}
                  </div>
                )}
              </div>
            </div>
          </article>
        </TiltCard>
      </Reveal>
    </div>
  );
}

export function ProjectsSection() {
  const [activeFilter, setActiveFilter] = useState<FilterCategory>("All");
  const [activeId, setActiveId] = useState<string>(PROJECTS[0].id);

  const filtered =
    activeFilter === "All"
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeFilter);

  const activeIdx = Math.max(
    0,
    filtered.findIndex((p) => p.id === activeId)
  );
  const activeProject = filtered[activeIdx] ?? filtered[0];

  const handleFilterChange = (cat: FilterCategory) => {
    setActiveFilter(cat);
    const nextList =
      cat === "All" ? PROJECTS : PROJECTS.filter((p) => p.category === cat);
    if (nextList.length > 0) {
      setActiveId(nextList[0].id);
    }
  };

  return (
    <section
      id="projects"
      className="relative border-b border-white/10 py-16 md:py-24"
    >
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        {/* Compact Header & Filters */}
        <div className="mb-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <Reveal from="down" distance={24}>
              <div className="mb-3 font-mono-tech text-xs uppercase tracking-[0.25em] text-neutral-400">
                04 // Selected Archive
              </div>
            </Reveal>
            <h2 className="font-heading text-4xl font-extrabold leading-[0.98] tracking-tight text-white sm:text-5xl md:text-6xl">
              <Reveal from="left" distance={60} className="inline-block mr-3">
                Selected
              </Reveal>
              <Reveal
                from="right"
                delay={0.1}
                distance={60}
                className="inline-block bg-gradient-to-r from-white via-neutral-300 to-neutral-500 bg-clip-text text-transparent"
              >
                Work
              </Reveal>
            </h2>
            <Reveal from="left" delay={0.15} distance={30}>
              <div className="mt-3 h-[2px] w-14 bg-white" />
            </Reveal>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <div
              className="inline-flex flex-wrap gap-1.5 rounded-full border border-white/15 bg-black/75 p-1.5 backdrop-blur-md"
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
                    className={`relative rounded-full px-4 py-1.5 font-heading text-xs font-semibold uppercase tracking-wider transition-colors ${
                      active ? "text-black" : "text-neutral-400 hover:text-white"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="project-filter-pill"
                        transition={{ type: "spring", stiffness: 380, damping: 32 }}
                        className="absolute inset-0 rounded-full bg-white"
                      />
                    )}
                    <span className="relative z-10">{cat}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Sticky Cinema Split Layout */}
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Sticky Cinema Monitor (stays pinned while scrolling projects on the right) */}
          <div className="hidden lg:sticky lg:top-24 lg:col-span-5 lg:block">
            <TiltCard maxTilt={4}>
              <div className="relative overflow-hidden rounded-2xl border border-white/20 bg-black/90 p-7 backdrop-blur-xl shadow-[0_0_60px_rgba(255,255,255,0.05)]">
                {/* Architectural grid motif */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 opacity-[0.06]"
                  style={{
                    backgroundImage:
                      "linear-gradient(to right, #fff 1px, transparent 1px), linear-gradient(to bottom, #fff 1px, transparent 1px)",
                    backgroundSize: "28px 28px",
                  }}
                />

                {/* Top bar */}
                <div className="relative z-10 flex items-center justify-between border-b border-white/10 pb-4 font-mono-tech text-[10px] uppercase tracking-[0.24em] text-neutral-400">
                  <span className="inline-flex items-center gap-2">
                    <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-white" />
                    Pinned Inspector
                  </span>
                  <span className="text-white">
                    {String(activeIdx + 1).padStart(2, "0")} /{" "}
                    {String(filtered.length).padStart(2, "0")}
                  </span>
                </div>

                {/* Animated Active Project Details */}
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeProject.id}
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -14 }}
                    transition={{ duration: 0.32, ease: EASE }}
                    className="relative z-10 pt-5"
                  >
                    <div className="flex items-baseline justify-between gap-3">
                      <span className="font-mono-tech text-xs uppercase tracking-[0.2em] text-neutral-400">
                        {activeProject.category} · {activeProject.period}
                      </span>
                      <span className="font-heading text-5xl font-black leading-none text-white/10">
                        {activeProject.index}
                      </span>
                    </div>

                    <h3 className="mt-2 font-heading text-2xl font-extrabold tracking-tight text-white">
                      {activeProject.title}
                    </h3>
                    <p className="mt-1 text-xs font-medium text-neutral-400">
                      {activeProject.subtitle}
                    </p>

                    <ul className="mt-5 space-y-2 border-t border-white/10 pt-4 text-xs font-light leading-relaxed text-neutral-300">
                      {activeProject.highlights.map((h, i) => (
                        <motion.li
                          key={i}
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.05 * i, duration: 0.25 }}
                          className="flex gap-2.5"
                        >
                          <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-white/75" />
                          <span>{h}</span>
                        </motion.li>
                      ))}
                    </ul>

                    <div className="mt-5 flex flex-wrap gap-1.5">
                      {activeProject.tech.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-white/15 bg-white/[0.04] px-2.5 py-1 font-mono-tech text-[10px] uppercase tracking-wider text-neutral-200"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {(activeProject.githubUrl || activeProject.liveUrl) && (
                      <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-white/10 pt-5">
                        {activeProject.githubUrl && (
                          <a
                            href={activeProject.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 rounded-full border border-white/25 px-4 py-2 font-heading text-xs font-semibold uppercase tracking-widest text-neutral-200 transition-all hover:border-white hover:bg-white hover:text-black"
                          >
                            <GitHubIcon className="h-3.5 w-3.5" />
                            GitHub
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </a>
                        )}
                        {activeProject.liveUrl && (
                          <a
                            href={activeProject.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 rounded-full border border-white bg-white px-4 py-2 font-heading text-xs font-semibold uppercase tracking-widest text-black transition-all hover:bg-transparent hover:text-white"
                          >
                            {activeProject.liveLabel ?? "Live Demo"}
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </a>
                        )}
                      </div>
                    )}
                  </motion.div>
                </AnimatePresence>

                {/* Reel progress bar */}
                <div className="relative z-10 mt-6 h-[2px] w-full overflow-hidden rounded-full bg-white/10">
                  <motion.div
                    className="h-full bg-white"
                    animate={{
                      width: `${((activeIdx + 1) / Math.max(1, filtered.length)) * 100}%`,
                    }}
                    transition={{ duration: 0.35, ease: EASE }}
                  />
                </div>
              </div>
            </TiltCard>

            <div className="mt-4 flex items-center justify-between px-1">
              <span className="font-mono-tech text-[10px] uppercase tracking-[0.22em] text-neutral-500">
                Scroll feed to inspect works
              </span>
              <a
                href={PROFILE.githubRepos}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-heading text-xs font-semibold uppercase tracking-widest text-neutral-300 underline decoration-white/30 underline-offset-4 transition-colors hover:text-white hover:decoration-white"
              >
                <GitHubIcon className="h-3.5 w-3.5" />
                All Repos
                <ArrowUpRight className="h-3 w-3" />
              </a>
            </div>
          </div>

          {/* Right Scrolling Project Feed */}
          <div className="space-y-4 lg:col-span-7">
            {filtered.map((project) => (
              <ProjectReelItem
                key={project.id}
                project={project}
                isActive={project.id === activeProject.id}
                onFocus={() => setActiveId(project.id)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
