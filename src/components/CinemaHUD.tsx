"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUp } from "lucide-react";

const SECTION_LABELS: { id: string; code: string; label: string }[] = [
  { id: "hero", code: "01", label: "INTRO" },
  { id: "about", code: "02", label: "ABOUT" },
  { id: "experience", code: "03", label: "TIMELINE" },
  { id: "skills", code: "04", label: "STACK" },
  { id: "projects", code: "05", label: "WORKS" },
  { id: "contact", code: "06", label: "CONTACT" },
];

export function CinemaHUD() {
  const [scrollPct, setScrollPct] = useState(0);
  const [showTop, setShowTop] = useState(false);
  const [activeSection, setActiveSection] = useState(SECTION_LABELS[0]);

  useEffect(() => {
    const onScroll = () => {
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      const pct = maxScroll > 0 ? Math.min(100, Math.round((window.scrollY / maxScroll) * 100)) : 0;
      setScrollPct(pct);
      setShowTop(window.scrollY > 420);

      const pos = window.scrollY + 220;
      for (const sec of SECTION_LABELS) {
        const el = document.getElementById(sec.id);
        if (!el) continue;
        if (pos >= el.offsetTop && pos < el.offsetTop + el.offsetHeight) {
          setActiveSection(sec);
          break;
        }
      }
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      {/* Left bottom scene telemetry */}
      <div className="pointer-events-none fixed bottom-6 left-6 z-20 hidden items-center gap-3 rounded-full border border-white/10 bg-black/70 px-3.5 py-2 backdrop-blur-md lg:flex">
        <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-white" />
        <span className="font-mono-tech text-[10px] tracking-[0.22em] text-neutral-300">
          {activeSection.code} {"//"} {activeSection.label}
        </span>
        <span className="h-3 w-[1px] bg-white/15" />
        <span className="font-mono-tech text-[10px] tracking-[0.18em] text-neutral-500">
          {String(scrollPct).padStart(3, "0")}%
        </span>
      </div>

      {/* Back to top */}
      <AnimatePresence>
        {showTop && (
          <motion.button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            transition={{ duration: 0.25 }}
            className="fixed bottom-6 right-6 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-black/80 text-white backdrop-blur-md transition-all duration-300 hover:border-white hover:bg-white hover:text-black"
          >
            <ArrowUp className="h-4 w-4" />
          </motion.button>
        )}
      </AnimatePresence>
    </>
  );
}
