
"use client";

import { useEffect, useRef, useState, type MouseEvent } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
  useTransform,
} from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { GitHubIcon } from "@/components/icons/GitHubIcon";
import { PROFILE, PROJECTS, type ProjectItem } from "@/data/portfolio";
import { Reveal } from "@/components/Reveal";
import { TiltCard } from "@/components/TiltCard";

type FilterCategory = "All" | "Full-Stack" | "3D & Motion" | "Frontend";

const FILTERS: FilterCategory[] = ["All", "Full-Stack", "3D & Motion", "Frontend"];
const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

function MobileProjectCard({
  project,
  idx,
}: {
  project: ProjectItem;
  idx: number;
}) {
  const [expanded, setExpanded] = useState(false);
  const visibleTech = expanded ? project.tech : project.tech.slice(0, 3);

  return (
    <Reveal
      from={idx % 2 === 0 ? "left" : "right"}
      distance={36}
      amount={0.15}
    >
      <article className="rounded-xl border border-white/15 bg-black/85 p-4 sm:p-6">
        <div className="flex items-center justify-between gap-2 font-mono-tech text-[9.5px] uppercase tracking-[0.18em] text-neutral-400 sm:text-[11px]">
          <span>
            {project.index} {"//"} {project.category}
          </span>
          <span>{project.period}</span>
        </div>
        <h3 className="mt-1.5 font-heading text-base font-bold text-white sm:mt-2 sm:text-xl">
          {project.title}
        </h3>
        <p className="mt-0.5 text-[11px] text-neutral-400 sm:text-xs">
          {project.subtitle}
        </p>
        <p
          className={`mt-2.5 text-xs font-light leading-relaxed text-neutral-300 sm:text-sm ${
            expanded ? "" : "line-clamp-2"
          }`}
        >
          {project.description}
        </p>

        {expanded && project.highlights.length > 0 && (
          <ul className="mt-3 space-y-1.5 border-t border-white/10 pt-2.5 text-[11px] font-light text-neutral-300 sm:text-xs">
            {project.highlights.map((h, i) => (
              <li key={i} className="flex gap-2">
                <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-white/60" />
                <span>{h}</span>
              </li>
            ))}
          </ul>
        )}

        <button
          type="button"
          onClick={() => setExpanded((prev) => !prev)}
          className="mt-1.5 font-mono-tech text-[9px] uppercase tracking-[0.14em] text-neutral-400 underline decoration-white/25 underline-offset-4 hover:text-white"
        >
          {expanded ? "Show less" : "Read more"}
        </button>

        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-3">
          <div className="flex flex-wrap gap-1">
            {visibleTech.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-white/10 bg-white/[0.03] px-2 py-0.5 font-mono-tech text-[9.5px] text-neutral-300 sm:px-2.5 sm:text-[10px]"
              >
                {tag}
              </span>
            ))}
            {!expanded && project.tech.length > 3 && (
              <span className="rounded-full border border-white/10 bg-white/[0.03] px-2 py-0.5 font-mono-tech text-[9.5px] text-neutral-400">
                +{project.tech.length - 3}
              </span>
            )}
          </div>

          {(project.githubUrl || project.liveUrl) && (
            <div className="flex flex-wrap gap-2.5">
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded-full border border-white/20 px-3 py-1 font-heading text-[10px] font-semibold uppercase tracking-widest text-neutral-200 sm:px-3.5 sm:py-1.5 sm:text-[11px]"
                >
                  <GitHubIcon className="h-3 w-3" />
                  GitHub
                </a>
              )}
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded-full border border-white bg-white px-3 py-1 font-heading text-[10px] font-semibold uppercase tracking-widest text-black sm:px-3.5 sm:py-1.5 sm:text-[11px]"
                >
                  {project.liveLabel ?? "Live Demo"}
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

function DesktopSpotlightCard({
  project,
  isActive,
  onSelect,
}: {
  project: ProjectItem;
  isActive: boolean;
  onSelect: () => void;
}) {
  const [spotlight, setSpotlight] = useState({ x: 50, y: 50, active: false });

  const handleMouseMove = (e: MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setSpotlight({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
      active: true,
    });
  };

  return (
    <article
      onClick={onSelect}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setSpotlight((p) => ({ ...p, active: false }))}
      className={`group relative cursor-pointer overflow-hidden rounded-2xl border p-6 backdrop-blur-xl transition-all duration-400 ${
        isActive
          ? "scale-[1.01] border-white/45 bg-neutral-950/95 opacity-100 shadow-[0_0_45px_rgba(255,255,255,0.07)]"
          : "scale-[0.97] border-white/12 bg-black/70 opacity-50 hover:border-white/25 hover:opacity-85"
      }`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-500"
        style={{
          opacity: spotlight.active ? 1 : 0,
          background: spotlight.active
            ? `radial-gradient(360px circle at ${spotlight.x}% ${spotlight.y}%, rgba(255,255,255,0.09), transparent 58%)`
            : undefined,
        }}
      />

      <div className="relative z-10">
        <div className="flex items-center justify-between gap-2">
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

        <div className="mt-2.5 flex items-center justify-between gap-4">
          <div>
            <h3 className="font-heading text-xl font-bold tracking-tight text-white">
              {project.title}
            </h3>
            <p className="mt-0.5 font-heading text-xs font-medium text-neutral-400">
              {project.subtitle}
            </p>
          </div>
          <span
            className={`h-2.5 w-2.5 shrink-0 rounded-full transition-all duration-300 ${
              isActive ? "scale-110 bg-white shadow-[0_0_10px_#fff]" : "bg-white/20"
            }`}
          />
        </div>

        <p className="mt-2.5 line-clamp-2 text-xs font-light leading-relaxed text-neutral-300">
          {project.description}
        </p>
      </div>
    </article>
  );
}

export function ProjectsSection() {
  const [activeFilter, setActiveFilter] = useState<FilterCategory>("All");
  const [activeIdx, setActiveIdx] = useState(0);
  const [showAllMobile, setShowAllMobile] = useState(false);

  const stageRef = useRef<HTMLDivElement>(null);
  const reelViewportRef = useRef<HTMLDivElement>(null);
  const reelListRef = useRef<HTMLDivElement>(null);
  const [maxTranslate, setMaxTranslate] = useState(0);

  const filtered =
    activeFilter === "All"
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeFilter);

  const safeIdx = Math.min(activeIdx, Math.max(0, filtered.length - 1));
  const activeProject = filtered[safeIdx] ?? filtered[0];

  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ["start start", "end end"],
  });

  useEffect(() => {
    const measure = () => {
      const vp = reelViewportRef.current;
      const list = reelListRef.current;
      if (!vp || !list) return;
      setMaxTranslate(Math.max(0, list.scrollHeight - vp.clientHeight));
    };

    measure();
    const ro = new ResizeObserver(measure);
    if (reelViewportRef.current) ro.observe(reelViewportRef.current);
    if (reelListRef.current) ro.observe(reelListRef.current);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [filtered.length]);

  const reelY = useTransform(scrollYProgress, [0, 1], [0, -maxTranslate]);

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    const n = filtered.length;
    if (n <= 0) return;
    const nextIdx = Math.min(n - 1, Math.max(0, Math.floor(v * n * 0.999)));
    if (nextIdx !== activeIdx) setActiveIdx(nextIdx);
  });

  const jumpToProject = (idx: number) => {
    const el = stageRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const docTop = window.scrollY + rect.top;
    const scrollable = Math.max(1, el.offsetHeight - window.innerHeight);
    const targetProgress =
      filtered.length <= 1 ? 0 : (idx + 0.35) / filtered.length;
    window.scrollTo({
      top: docTop + scrollable * targetProgress,
      behavior: "smooth",
    });
  };

  const handleFilterChange = (cat: FilterCategory) => {
    setActiveFilter(cat);
    setActiveIdx(0);
    setShowAllMobile(false);
    const el = stageRef.current;
    if (el) {
      const top = window.scrollY + el.getBoundingClientRect().top;
      if (window.scrollY > top + 40) {
        window.scrollTo({ top, behavior: "smooth" });
      }
    }
  };

  const stageHeightVh = Math.max(180, filtered.length * 52);

  return (
    <section id="projects" className="relative border-b border-white/10">
      {/* DESKTOP: Strong Sticky Slow-Scroll Split-Screen Inspector + Scrubbed Reel */}
      <div
        ref={stageRef}
        className="relative hidden lg:block"
        style={{ height: `${stageHeightVh}vh` }}
      >
        <div className="sticky top-0 flex h-[100svh] flex-col justify-center overflow-hidden pt-20 pb-6">
          <div className="mx-auto w-full max-w-6xl px-10">
            {/* Compact Header + Filters */}
            <div className="mb-6 flex items-end justify-between gap-6">
              <div>
                <div className="mb-1.5 font-mono-tech text-xs uppercase tracking-[0.25em] text-neutral-400">
                  04 // Selected Archive
                </div>
                <h2 className="font-heading text-4xl font-extrabold leading-none tracking-tight text-white xl:text-5xl">
                  Selected{" "}
                  <span className="bg-gradient-to-r from-white via-neutral-300 to-neutral-500 bg-clip-text text-transparent">
                    Work
                  </span>
                </h2>
              </div>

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

            {/* Pinned Split Stage */}
            <div className="grid grid-cols-12 items-stretch gap-8">
              {/* Left: Live Pinned Inspector */}
              <div className="col-span-5 flex flex-col justify-between">
                <TiltCard maxTilt={4} className="h-full">
                  <div className="relative flex h-full min-h-[430px] flex-col justify-between overflow-hidden rounded-2xl border border-white/20 bg-black/90 p-7 backdrop-blur-xl shadow-[0_0_60px_rgba(255,255,255,0.05)]">
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 opacity-[0.05]"
                      style={{
                        backgroundImage:
                          "linear-gradient(to right, #fff 1px, transparent 1px), linear-gradient(to bottom, #fff 1px, transparent 1px)",
                        backgroundSize: "28px 28px",
                      }}
                    />

                    <div className="relative z-10 flex items-center justify-between border-b border-white/10 pb-3.5 font-mono-tech text-[10px] uppercase tracking-[0.24em] text-neutral-400">
                      <span className="inline-flex items-center gap-2">
                        <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-white" /></span>
                      <span className="text-white">
                        {String(safeIdx + 1).padStart(2, "0")} /{" "}
                        {String(filtered.length).padStart(2, "0")}
                      </span>
                    </div>

                    <AnimatePresence mode="wait">
                      <motion.div
                        key={activeProject.id}
                        initial={{ opacity: 0, y: 18 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -14 }}
                        transition={{ duration: 0.3, ease: EASE }}
                        className="relative z-10 my-auto py-4"
                      >
                        <div className="flex items-baseline justify-between gap-3">
                          <span className="font-mono-tech text-xs uppercase tracking-[0.2em] text-neutral-400">
                            {activeProject.category} · {activeProject.period}
                          </span>
                          <span className="font-heading text-5xl font-black leading-none text-white/10">
                            {activeProject.index}
                          </span>
                        </div>

                        <h3 className="mt-1.5 font-heading text-2xl font-extrabold tracking-tight text-white">
                          {activeProject.title}
                        </h3>
                        <p className="mt-1 text-xs font-medium text-neutral-400">
                          {activeProject.subtitle}
                        </p>

                        <ul className="mt-4 space-y-2 border-t border-white/10 pt-3.5 text-xs font-light leading-relaxed text-neutral-300">
                          {activeProject.highlights.map((h, i) => (
                            <motion.li
                              key={i}
                              initial={{ opacity: 0, x: -10 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ delay: 0.04 * i, duration: 0.24 }}
                              className="flex gap-2.5"
                            >
                              <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-white/75" />
                              <span>{h}</span>
                            </motion.li>
                          ))}
                        </ul>

                        <div className="mt-4 flex flex-wrap gap-1.5">
                          {activeProject.tech.map((tag) => (
                            <span
                              key={tag}
                              className="rounded-full border border-white/15 bg-white/[0.04] px-2.5 py-0.5 font-mono-tech text-[10px] uppercase tracking-wider text-neutral-200"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </motion.div>
                    </AnimatePresence>

                    <div className="relative z-10 border-t border-white/10 pt-4">
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <div className="flex flex-wrap items-center gap-2.5">
                          {activeProject.githubUrl && (
                            <a
                              href={activeProject.githubUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 rounded-full border border-white/25 px-3.5 py-1.5 font-heading text-[11px] font-semibold uppercase tracking-widest text-neutral-200 transition-all hover:border-white hover:bg-white hover:text-black"
                            >
                              <GitHubIcon className="h-3.5 w-3.5" />
                              GitHub
                              <ArrowUpRight className="h-3 w-3" />
                            </a>
                          )}
                          {activeProject.liveUrl && (
                            <a
                              href={activeProject.liveUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 rounded-full border border-white bg-white px-3.5 py-1.5 font-heading text-[11px] font-semibold uppercase tracking-widest text-black transition-all hover:bg-transparent hover:text-white"
                            >
                              {activeProject.liveLabel ?? "Live Demo"}
                              <ArrowUpRight className="h-3 w-3" />
                            </a>
                          )}
                        </div>

                        <a
                          href={PROFILE.githubRepos}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-mono-tech text-[10px] uppercase tracking-widest text-neutral-400 underline decoration-white/25 underline-offset-4 hover:text-white"
                        >
                          All Repos →
                        </a>
                      </div>

                      <div className="mt-4 h-[2px] w-full overflow-hidden rounded-full bg-white/10">
                        <motion.div
                          style={{ scaleX: scrollYProgress }}
                          className="h-full origin-left bg-white"
                        />
                      </div>
                    </div>
                  </div>
                </TiltCard>
              </div>

              {/* Right: Scroll-Scrubbed Vertical Spotlight Reel inside Pinned Frame */}
              <div
                ref={reelViewportRef}
                className="relative col-span-7 h-[64vh] max-h-[540px] min-h-[430px] overflow-hidden"
              >
                <motion.div
                  ref={reelListRef}
                  style={{ y: reelY }}
                  className="space-y-4 py-1 will-change-transform"
                >
                  {filtered.map((project, idx) => (
                    <DesktopSpotlightCard
                      key={project.id}
                      project={project}
                      isActive={project.id === activeProject.id}
                      onSelect={() => jumpToProject(idx)}
                    />
                  ))}
                </motion.div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* MOBILE / TABLET: Compact Truncated Filterable Cards */}
      <div className="mx-auto max-w-4xl px-5 py-14 sm:px-6 lg:hidden">
        <Reveal from="down" distance={22}>
          <div className="mb-2 font-mono-tech text-[10px] uppercase tracking-[0.22em] text-neutral-400 sm:text-xs">
            04 // Selected Archive
          </div>
        </Reveal>
        <h2 className="mb-5 font-heading text-2xl font-bold tracking-tight text-white sm:mb-6 sm:text-4xl">
          <Reveal from="left" distance={45} className="inline-block mr-2">
            Selected
          </Reveal>
          <Reveal from="right" delay={0.1} distance={45} className="inline-block text-neutral-400">
            Work
          </Reveal>
        </h2>

        <div className="mb-5 flex flex-wrap gap-1.5 sm:mb-6 sm:gap-2">
          {FILTERS.map((cat) => {
            const active = activeFilter === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => handleFilterChange(cat)}
                className={`rounded-full px-3 py-1 font-heading text-[10px] font-semibold uppercase tracking-wider transition-colors sm:px-3.5 sm:py-1.5 sm:text-xs ${
                  active
                    ? "bg-white text-black"
                    : "border border-white/15 bg-black/70 text-neutral-300"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        <div className="space-y-3.5 sm:space-y-4">
          {(showAllMobile || activeFilter !== "All"
            ? filtered
            : filtered.slice(0, 4)
          ).map((project, idx) => (
            <MobileProjectCard key={project.id} project={project} idx={idx} />
          ))}
        </div>

        {activeFilter === "All" && filtered.length > 4 && (
          <div className="mt-5 flex justify-center">
            <button
              type="button"
              onClick={() => setShowAllMobile((prev) => !prev)}
              className="rounded-full border border-white/20 bg-black/70 px-4 py-1.5 font-mono-tech text-[9.5px] uppercase tracking-[0.18em] text-white transition-colors hover:border-white hover:bg-white hover:text-black"
            >
              {showAllMobile
                ? "Show fewer works"
                : `View all ${filtered.length} works`}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
