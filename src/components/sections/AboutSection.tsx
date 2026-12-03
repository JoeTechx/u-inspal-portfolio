"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight, Award, Film, GraduationCap } from "lucide-react";
import { CERTIFICATIONS, PROFILE } from "@/data/portfolio";

export function AboutSection() {
  return (
    <section id="about" className="relative border-b border-white/10 py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        {/* Section Eyebrow */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="mb-4 font-mono-tech text-xs uppercase tracking-[0.25em] text-neutral-400"
        >
          01 // Profile &amp; Background
        </motion.div>

        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Portrait */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <div className="group relative aspect-[4/5] max-w-md overflow-hidden rounded-xl border border-white/15 bg-neutral-950">
              <Image
                src="/images/profile.png"
                alt={PROFILE.name}
                fill
                sizes="(max-width: 1024px) 100vw, 420px"
                priority
                className="object-cover grayscale contrast-110 transition-all duration-700 group-hover:scale-105 group-hover:grayscale-0"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-transparent" />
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
          </motion.div>

          {/* Bio & Specs */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            <h2 className="font-heading text-3xl font-bold tracking-tight text-white sm:text-4xl md:text-5xl">
              About Me
            </h2>
            <div className="mt-3 h-[2px] w-12 bg-white" />

            <p className="mt-8 text-base font-light leading-relaxed text-neutral-300 sm:text-lg">
              {PROFILE.summary}
            </p>
            <p className="mt-5 text-base font-light leading-relaxed text-neutral-400 sm:text-lg">
              {PROFILE.extendedSummary}
            </p>

            {/* Quick facts */}
            <div className="mt-10 grid grid-cols-1 gap-5 border-t border-white/15 pt-8 sm:grid-cols-2">
              <div>
                <span className="block font-mono-tech text-[11px] uppercase tracking-[0.2em] text-neutral-500">
                  Location
                </span>
                <span className="mt-1 block font-heading text-base font-medium text-white">
                  {PROFILE.location}
                </span>
              </div>
              <div>
                <span className="block font-mono-tech text-[11px] uppercase tracking-[0.2em] text-neutral-500">
                  Experience
                </span>
                <span className="mt-1 block font-heading text-base font-medium text-white">
                  {PROFILE.experienceYears}
                </span>
              </div>
              <div>
                <span className="block font-mono-tech text-[11px] uppercase tracking-[0.2em] text-neutral-500">
                  Languages
                </span>
                <span className="mt-1 block font-heading text-base font-medium text-white">
                  {PROFILE.languages}
                </span>
              </div>
              <div>
                <span className="block font-mono-tech text-[11px] uppercase tracking-[0.2em] text-neutral-500">
                  Creative Media
                </span>
                <a
                  href={PROFILE.creativeMediaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 inline-flex items-center gap-1.5 font-heading text-base font-medium text-white underline decoration-white/30 underline-offset-4 transition-colors hover:decoration-white"
                >
                  <Film className="h-4 w-4 text-neutral-300" />
                  Video Editing Portfolio
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Education & Certifications Strip */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
          className="mt-20 grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-white/15 bg-white/15 lg:grid-cols-12"
        >
          {/* Education */}
          <div className="bg-black/85 p-8 backdrop-blur-md lg:col-span-5">
            <div className="flex items-center gap-2.5 font-mono-tech text-[11px] uppercase tracking-[0.22em] text-neutral-400">
              <GraduationCap className="h-4 w-4 text-white" />
              Education
            </div>
            <h3 className="mt-4 font-heading text-xl font-bold text-white">
              {PROFILE.education.degree}
            </h3>
            <p className="mt-1 text-sm text-neutral-300">
              {PROFILE.education.institution}
            </p>
            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-4 font-mono-tech text-xs text-neutral-400">
              <span>{PROFILE.education.location}</span>
              <span className="text-white">{PROFILE.education.period}</span>
            </div>
          </div>

          {/* Certifications */}
          <div className="bg-black/85 p-8 backdrop-blur-md lg:col-span-7">
            <div className="flex items-center gap-2.5 font-mono-tech text-[11px] uppercase tracking-[0.22em] text-neutral-400">
              <Award className="h-4 w-4 text-white" />
              Certifications
            </div>
            <div className="mt-4 divide-y divide-white/10">
              {CERTIFICATIONS.map((cert) => (
                <div
                  key={cert.title}
                  className="flex flex-col justify-between gap-1 py-3 first:pt-0 last:pb-0 sm:flex-row sm:items-center"
                >
                  <div>
                    <p className="font-heading text-sm font-semibold text-white">
                      {cert.title}
                    </p>
                    <p className="text-xs text-neutral-400">{cert.issuer}</p>
                  </div>
                  <span className="font-mono-tech text-xs text-neutral-300">
                    {cert.date}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
