"use client";

import { useState, type MouseEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { GitHubIcon } from "@/components/icons/GitHubIcon";
import { PROFILE, PROJECTS, type ProjectItem } from "@/data/portfolio";

type FilterCategory = "All" | "Full-Stack" | "3D & Motion" | "Frontend";

const FILTERS: FilterCategory[] = ["All", "Full-Stack", "3D & Motion", "Frontend"];

function getGridSpan(category: FilterCategory, index: number, total: number): string {
  if (category === "All" && total === 9) {
    if (index === 0) return "lg:col-span-8";
    if (index === 1) return "lg:col-span-4";
    if (index >= 2 && index <= 4) return "lg:col-span-4";
    return "lg:col-span-6";
  }
  if (total === 4) return "lg:col-span-6";
  if (total === 2) return "lg:col-span-6";
  if (total === 3) return "lg:col-span-4";
  return "lg:col-span-6";
}

function ProjectCard({
  project,
  spanClass,
}: {
  project: ProjectItem;
  spanClass: string;
}) {
  const [spotlight, setSpotlight] = useState({ x: 50, y: 50, active: false });

  const handleMouseMove = (e: MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setSpotlight({ x, y, active: true });
  };

  const handleMouseLeave = () => {
    setSpotlight((prev) => ({ ...prev, active: false }));
  };

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.98 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`group relative flex flex-col justify-between overflow-hidden bg-black/88 p-7 backdrop-blur-md transition-colors duration-300 hover:bg-neutral-950/95 md:p-9 ${spanClass}`}
    >
      {/* Pointer-following subtle monochrome spotlight (strictly non-blocking) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-500"
        style={{
          opacity: spotlight.active ? 1 : 0,
          background: spotlight.active
            ? `radial-gradient(480px circle at ${spotlight.x}% ${spotlight.y}%, rgba(255,255,255,0.075), transparent 55%)`
            : undefined,
        }}
      />

      <div className="relative z-10">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2.5 font-mono-tech text-xs uppercase tracking-[0.2em] text-neutral-400">
            <span className="text-white">{project.index}</span>
            <span>{"//"}</span>
            <span>{project.category}</span>
            {project.featured && (
              <span className="rounded-full border border-white/25 bg-white/10 px-2.5 py-0.5 text-[10px] text-white">
                Featured
              </span>
            )}
          </div>
          <span className="font-mono-tech text-[11px] text-neutral-500">
            {project.period}
          </span>
        </div>

        <h3
          className={`mt-5 font-heading font-bold tracking-tight text-white ${
            project.featured ? "text-2xl sm:text-3xl" : "text-xl sm:text-2xl"
          }`}
        >
          {project.title}
        </h3>
        <p className="mt-1 font-heading text-sm font-medium text-neutral-400">
          {project.subtitle}
        </p>

        <p className="mt-4 text-sm font-light leading-relaxed text-neutral-300">
          {project.description}
        </p>

        <ul className="mt-5 space-y-1.5 text-xs font-light text-neutral-400">
          {project.highlights.map((item, idx) => (
            <li key={idx} className="flex gap-2.5">
              <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-white/50" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="relative z-10 mt-8">
        <div className="flex flex-wrap gap-1.5">
          {project.tech.map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-1 font-mono-tech text-[10px] uppercase tracking-wider text-neutral-300"
            >
              {tag}
            </span>
          ))}
        </div>

        {(project.githubUrl || project.liveUrl) && (
          <div className="mt-6 flex flex-wrap items-center gap-5 border-t border-white/10 pt-5">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/20 px-4 py-2 font-heading text-xs font-semibold uppercase tracking-widest text-neutral-200 transition-all duration-300 hover:border-white hover:bg-white hover:text-black"
              >
                <GitHubIcon className="h-3.5 w-3.5" />
                GitHub
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            )}
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white bg-white px-4 py-2 font-heading text-xs font-semibold uppercase tracking-widest text-black transition-all duration-300 hover:bg-transparent hover:text-white"
              >
                {project.liveLabel ?? "Live Demo"}
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            )}
          </div>
        )}
      </div>
    </motion.article>
  );
}

export function ProjectsSection() {
  const [activeFilter, setActiveFilter] = useState<FilterCategory>("All");

  const filtered =
    activeFilter === "All"
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeFilter);

  return (
    <section id="projects" className="relative border-b border-white/10 py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="mb-12 flex flex-col justify-between gap-8 lg:flex-row lg:items-end"
        >
          <div>
            <div className="mb-3 font-mono-tech text-xs uppercase tracking-[0.25em] text-neutral-400">
              04 // Selected Archive
            </div>
            <h2 className="font-heading text-3xl font-bold tracking-tight text-white sm:text-4xl md:text-5xl">
              Selected Work
            </h2>
            <div className="mt-3 h-[2px] w-12 bg-white" />
          </div>

          {/* Filter Pills */}
          <div
            className="inline-flex flex-wrap gap-1.5 rounded-full border border-white/15 bg-black/70 p-1.5 backdrop-blur-md"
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
                  onClick={() => setActiveFilter(cat)}
                  className={`relative rounded-full px-4 py-2 font-heading text-xs font-semibold uppercase tracking-wider transition-colors ${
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
        </motion.div>

        {/* Architectural Bento Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-white/15 bg-white/15 lg:grid-cols-12"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((project, idx) => (
              <ProjectCard
                key={project.id}
                project={project}
                spanClass={getGridSpan(activeFilter, idx, filtered.length)}
              />
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Archive Link */}
        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 sm:flex-row sm:items-center">
          <p className="text-sm font-light text-neutral-400">
            Explore more experiments, repositories, and open-source work on GitHub.
          </p>
          <a
            href={PROFILE.githubRepos}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-black/70 px-5 py-2.5 font-heading text-xs font-semibold uppercase tracking-widest text-white transition-all duration-300 hover:border-white hover:bg-white hover:text-black"
          >
            <GitHubIcon className="h-4 w-4" />
            All GitHub Repositories
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </section>
  );
}
