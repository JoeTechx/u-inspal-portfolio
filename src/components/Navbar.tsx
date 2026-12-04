"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { PROFILE } from "@/data/portfolio";

const NAV_ITEMS = [
  { id: "hero", label: "Home" },
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
];

export function Navbar() {
  const [activeId, setActiveId] = useState("hero");
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [ready, setReady] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 30,
    restDelta: 0.001,
  });

  // Slides down right after the preloader lifts and hero content zooms out
  useEffect(() => {
    let slideTimer: number | undefined;
    const onReady = () => {
      slideTimer = window.setTimeout(() => setReady(true), 280);
    };
    window.addEventListener("portfolio:ready", onReady);
    const fallback = window.setTimeout(() => setReady(true), 2600);

    return () => {
      window.removeEventListener("portfolio:ready", onReady);
      window.clearTimeout(fallback);
      if (slideTimer) window.clearTimeout(slideTimer);
    };
  }, []);

  useEffect(() => {
    let lastY = window.scrollY;
    const handleScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 36);
      setHidden(y > lastY && y > 260);
      lastY = y;

      const scrollPos = y + window.innerHeight * 0.38;
      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.id);
        if (!el) continue;
        if (scrollPos >= el.offsetTop && scrollPos < el.offsetTop + el.offsetHeight) {
          setActiveId(item.id);
          break;
        }
      }
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleLinkClick = (id: string) => {
    setMobileOpen(false);
    setActiveId(id);
  };

  return (
    <>
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{
          y: !ready || (hidden && !mobileOpen) ? -100 : 0,
          opacity: ready ? 1 : 0,
        }}
        transition={{ duration: 0.72, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed left-0 top-0 z-30 w-full transition-colors duration-300 ${
          scrolled
            ? "border-b border-white/10 bg-black/80 backdrop-blur-xl"
            : "border-b border-white/5 bg-black/30 backdrop-blur-md"
        }`}
      >
        <div className="mx-auto flex h-20 max-w-6xl items-center justify-between px-6 md:px-10">
          <a
            href="#hero"
            onClick={() => handleLinkClick("hero")}
            className="group flex items-center gap-1.5 font-heading text-2xl font-bold tracking-tight text-white"
          >
            <span>{PROFILE.monogram}</span>
            <span className="h-2 w-2 rounded-full bg-white transition-transform duration-300 group-hover:scale-125" />
          </a>

          <nav className="hidden items-center gap-7 md:flex" aria-label="Main navigation">
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={() => handleLinkClick(item.id)}
                  className={`relative py-2 text-sm font-medium transition-colors duration-300 ${
                    isActive ? "text-white" : "text-neutral-400 hover:text-white"
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-underline"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className="absolute bottom-0 left-0 right-0 h-[1px] bg-white"
                    />
                  )}
                </a>
              );
            })}
          </nav>

          <div className="hidden items-center gap-3 md:flex">
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/20 px-4 py-2 font-heading text-xs font-semibold uppercase tracking-widest text-white transition-all duration-300 hover:border-white hover:bg-white hover:text-black"
            >
              GitHub
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle Navigation Menu"
            aria-expanded={mobileOpen}
            className="relative z-40 flex h-8 w-8 flex-col items-center justify-center gap-1.5 md:hidden"
          >
            <span
              className={`h-[1.5px] w-6 bg-white transition-all duration-300 ${
                mobileOpen ? "translate-y-[4.5px] rotate-45" : ""
              }`}
            />
            <span
              className={`h-[1.5px] w-6 bg-white transition-all duration-300 ${
                mobileOpen ? "-translate-y-[3px] -rotate-45" : ""
              }`}
            />
          </button>
        </div>

        {/* Scroll progress hairline */}
        <motion.div
          className="absolute bottom-0 left-0 right-0 h-[2px] origin-left bg-gradient-to-r from-white/40 via-white to-white/60"
          style={{ scaleX: progress }}
        />
      </motion.header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-20 flex flex-col justify-between bg-black/95 px-8 pb-12 pt-28 backdrop-blur-2xl md:hidden"
          >
            <nav className="flex flex-col gap-5" aria-label="Mobile navigation">
              {NAV_ITEMS.map((item, i) => (
                <motion.a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={() => handleLinkClick(item.id)}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 * i }}
                  className="flex items-baseline justify-between border-b border-white/10 pb-3.5 font-heading text-2xl font-semibold text-white sm:pb-4 sm:text-3xl"
                >
                  <span>{item.label}</span>
                  <span className="font-mono-tech text-xs text-neutral-500">
                    0{i + 1}
                  </span>
                </motion.a>
              ))}
            </nav>

            <div className="flex items-center justify-between text-xs uppercase tracking-widest text-neutral-400">
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-white"
              >
                GitHub <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-white"
              >
                LinkedIn <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
