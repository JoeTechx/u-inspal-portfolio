"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight, Award, Film, GraduationCap } from "lucide-react";
import { CERTIFICATIONS, PROFILE } from "@/data/portfolio";
import { BreezePortrait } from "@/components/BreezePortrait";
import { Reveal } from "@/components/Reveal";
import { TiltCard } from "@/components/TiltCard";

export function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  // Subtle parallax depth between the portrait and bio column
  const portraitY = useTransform(scrollYProgress, [0, 1], [36, -36]);
  const bioY = useTransform(scrollYProgress, [0, 1], [-18, 22]);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative overflow-x-clip border-b border-white/10 py-16 md:py-24"
    >
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <Reveal from="down" distance={28}>
          <div className="mb-4 font-mono-tech text-xs uppercase tracking-[0.25em] text-neutral-400">
            01 // Profile &amp; Background
          </div>
        </Reveal>

        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Breeze-Animated Portrait */}
          <motion.div style={{ y: portraitY }} className="lg:col-span-5">
            <Reveal from="left" distance={70} duration={0.85}>
              <TiltCard maxTilt={6}>
                <div className="group relative aspect-[4/5] max-w-md overflow-hidden rounded-2xl border border-white/15 bg-neutral-950 shadow-[0_0_60px_rgba(255,255,255,0.05)]">
                  <BreezePortrait
                    src="/images/profile.png"
                    alt={PROFILE.name}
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-transparent" />
                  <div className="pointer-events-none absolute left-4 top-4 flex items-center gap-2 px-3 py-1 backdrop-blur-md">
                    <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-white" />
                  </div>
                  <div className="pointer-events-none absolute bottom-5 left-5 right-5 flex items-end justify-between border-t border-white/15 pt-4">
                    <div>
                      <p className="font-heading text-sm font-semibold text-white">
                        {PROFILE.shortName}
                      </p>
                      <p className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-neutral-400">
                        {PROFILE.location}
                      </p>
                    </div>
                    <span className="rounded-full border border-white/25 bg-black/70 px-3 py-1 font-mono-tech text-[10px] uppercase tracking-widest text-white">
                      {PROFILE.experienceYears}
                    </span>
                  </div>
                </div>
              </TiltCard>
            </Reveal>
          </motion.div>

          {/* Bio & Specs */}
          <motion.div style={{ y: bioY }} className="lg:col-span-7">
            <h2 className="font-heading text-2xl font-extrabold leading-[0.98] tracking-tight text-white sm:text-5xl md:text-6xl">
              <Reveal from="left" delay={0.05} distance={65} className="inline-block mr-2.5 sm:mr-3">
                About
              </Reveal>
              <Reveal
                from="right"
                delay={0.14}
                distance={65}
                className="inline-block bg-gradient-to-r from-white via-neutral-300 to-neutral-500 bg-clip-text text-transparent"
              >
                Me
              </Reveal>
            </h2>
            <Reveal from="left" delay={0.2} distance={30}>
              <div className="mt-3 h-[2px] w-12 bg-white sm:w-14" />
            </Reveal>

            <Reveal from="up" delay={0.24} distance={36}>
              <p className="mt-5 text-[13px] font-light leading-relaxed text-neutral-300 sm:mt-8 sm:text-base md:text-lg">
                {PROFILE.summary}
              </p>
            </Reveal>
            <Reveal from="up" delay={0.32} distance={36}>
              <p className="mt-4 text-[13px] font-light leading-relaxed text-neutral-400 sm:mt-5 sm:text-base md:text-lg">
                {PROFILE.extendedSummary}
              </p>
            </Reveal>

            {/* Quick facts */}
            <div className="mt-7 grid grid-cols-2 gap-4 border-t border-white/15 pt-6 sm:mt-10 sm:gap-5 sm:pt-8">
              <Reveal from="left" delay={0.36} distance={32}>
                <span className="block font-mono-tech text-[10px] uppercase tracking-[0.18em] text-neutral-500 sm:text-[11px] sm:tracking-[0.2em]">
                  Location
                </span>
                <span className="mt-1 block font-heading text-xs font-medium text-white sm:text-base">
                  {PROFILE.location}
                </span>
              </Reveal>
              <Reveal from="right" delay={0.42} distance={32}>
                <span className="block font-mono-tech text-[10px] uppercase tracking-[0.18em] text-neutral-500 sm:text-[11px] sm:tracking-[0.2em]">
                  Experience
                </span>
                <span className="mt-1 block font-heading text-xs font-medium text-white sm:text-base">
                  {PROFILE.experienceYears}
                </span>
              </Reveal>
              <Reveal from="left" delay={0.48} distance={32}>
                <span className="block font-mono-tech text-[10px] uppercase tracking-[0.18em] text-neutral-500 sm:text-[11px] sm:tracking-[0.2em]">
                  Languages
                </span>
                <span className="mt-1 block font-heading text-xs font-medium text-white sm:text-base">
                  {PROFILE.languages}
                </span>
              </Reveal>
              <Reveal from="right" delay={0.54} distance={32}>
                <span className="block font-mono-tech text-[10px] uppercase tracking-[0.18em] text-neutral-500 sm:text-[11px] sm:tracking-[0.2em]">
                  Creative Media
                </span>
                <a
                  href={PROFILE.creativeMediaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 inline-flex items-center gap-1 font-heading text-xs font-medium text-white underline decoration-white/30 underline-offset-4 transition-colors hover:decoration-white sm:gap-1.5 sm:text-base"
                >
                  <Film className="h-3.5 w-3.5 text-neutral-300 sm:h-4 sm:w-4" />
                  Video Editing
                  <ArrowUpRight className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
                </a>
              </Reveal>
            </div>
          </motion.div>
        </div>

        {/* Education & Certifications Strip */}
        <div className="mt-12 grid grid-cols-1 gap-5 sm:mt-14 sm:gap-6 lg:grid-cols-12">
          {/* Education */}
          <Reveal from="left" delay={0.08} distance={55} className="lg:col-span-5">
            <TiltCard maxTilt={5} className="h-full">
              <div className="flex h-full flex-col justify-between rounded-2xl border border-white/15 bg-black/85 p-5 backdrop-blur-md transition-colors hover:border-white/30 sm:p-8">
                <div>
                  <div className="flex items-center gap-2 font-mono-tech text-[10px] uppercase tracking-[0.2em] text-neutral-400 sm:gap-2.5 sm:text-[11px] sm:tracking-[0.22em]">
                    <GraduationCap className="h-3.5 w-3.5 text-white sm:h-4 sm:w-4" />
                    Education
                  </div>
                  <h3 className="mt-3 font-heading text-base font-bold text-white sm:mt-4 sm:text-xl">
                    {PROFILE.education.degree}
                  </h3>
                  <p className="mt-1 text-xs text-neutral-300 sm:text-sm">
                    {PROFILE.education.institution}
                  </p>
                </div>
                <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-3 font-mono-tech text-[10px] text-neutral-400 sm:mt-6 sm:pt-4 sm:text-xs">
                  <span>{PROFILE.education.location}</span>
                  <span className="text-white">{PROFILE.education.period}</span>
                </div>
              </div>
            </TiltCard>
          </Reveal>

          {/* Certifications */}
          <Reveal from="right" delay={0.16} distance={55} className="lg:col-span-7">
            <TiltCard maxTilt={5} className="h-full">
              <div className="h-full rounded-2xl border border-white/15 bg-black/85 p-5 backdrop-blur-md transition-colors hover:border-white/30 sm:p-8">
                <div className="flex items-center gap-2 font-mono-tech text-[10px] uppercase tracking-[0.2em] text-neutral-400 sm:gap-2.5 sm:text-[11px] sm:tracking-[0.22em]">
                  <Award className="h-3.5 w-3.5 text-white sm:h-4 sm:w-4" />
                  Certifications
                </div>
                <div className="mt-3 divide-y divide-white/10 sm:mt-4">
                  {CERTIFICATIONS.map((cert, i) => (
                    <Reveal
                      key={cert.title}
                      from="up"
                      delay={0.12 + i * 0.08}
                      distance={22}
                      amount={0.4}
                    >
                      <div className="flex flex-col justify-between gap-1 py-2.5 first:pt-0 last:pb-0 sm:flex-row sm:items-center sm:py-3">
                        <div>
                          <p className="font-heading text-xs font-semibold text-white sm:text-sm">
                            {cert.title}
                          </p>
                          <p className="text-[11px] text-neutral-400 sm:text-xs">{cert.issuer}</p>
                        </div>
                        <span className="font-mono-tech text-[10px] text-neutral-300 sm:text-xs">
                          {cert.date}
                        </span>
                      </div>
                    </Reveal>
                  ))}
                </div>
              </div>
            </TiltCard>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
