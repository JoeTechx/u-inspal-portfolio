"use client";

import { PROFILE } from "@/data/portfolio";

export function Footer() {
  return (
    <footer className="relative z-10 border-t border-white/10 bg-black/85 py-10 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-6 sm:flex-row md:px-10">
        <a
          href="#hero"
          className="flex items-center gap-1.5 font-heading text-xl font-bold tracking-tight text-white"
        >
          <span>{PROFILE.monogram}</span>
          <span className="h-1.5 w-1.5 rounded-full bg-white" />
        </a>

        <nav className="flex flex-wrap justify-center gap-4 text-[10px] uppercase tracking-widest text-neutral-400 sm:gap-6 sm:text-xs">
          <a href="#hero" className="transition-colors hover:text-white">
            Home
          </a>
          <a href="#about" className="transition-colors hover:text-white">
            About
          </a>
          <a href="#experience" className="transition-colors hover:text-white">
            Experience
          </a>
          <a href="#skills" className="transition-colors hover:text-white">
            Skills
          </a>
          <a href="#projects" className="transition-colors hover:text-white">
            Projects
          </a>
          <a href="#contact" className="transition-colors hover:text-white">
            Contact
          </a>
        </nav>

        <p suppressHydrationWarning className="font-mono-tech text-[11px] text-neutral-500">
          &copy; {new Date().getFullYear()} {PROFILE.shortName}.
        </p>
      </div>
    </footer>
  );
}
