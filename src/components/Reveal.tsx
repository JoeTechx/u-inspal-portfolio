"use client";

import { useMemo, useRef } from "react";
import { motion, useReducedMotion, type Variants } from "framer-motion";

export type RevealFrom =
  | "left"
  | "right"
  | "up"
  | "down"
  | "zoom"
  | "zoom-out"
  | "clip-up";

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

function hiddenState(from: RevealFrom, d: number) {
  switch (from) {
    case "left":
      return { opacity: 0, x: -d };
    case "right":
      return { opacity: 0, x: d };
    case "up":
      return { opacity: 0, y: d };
    case "down":
      return { opacity: 0, y: -d };
    case "zoom":
      return { opacity: 0, scale: 0.72 };
    case "zoom-out":
      return { opacity: 0, scale: 1.12 };
    case "clip-up":
      return { opacity: 0, y: d, clipPath: "inset(0 0 100% 0)" };
  }
}

/**
 * Scroll-driven reveal that replays when scrolling down and back up.
 */
export function Reveal({
  children,
  from = "up",
  delay = 0,
  intro = 0,
  distance = 48,
  duration = 0.78,
  amount = 0.2,
  once = false,
  className,
  style,
}: {
  children: React.ReactNode;
  from?: RevealFrom;
  delay?: number;
  intro?: number;
  distance?: number;
  duration?: number;
  amount?: number;
  once?: boolean;
  className?: string;
  style?: React.CSSProperties;
}) {
  const played = useRef(false);
  const reduceMotion = useReducedMotion();

  const variants = useMemo<Variants>(() => {
    if (reduceMotion) {
      return {
        hidden: { opacity: 0 },
        show: { opacity: 1, transition: { duration: 0.2 } },
      };
    }

    return {
      hidden: {
        ...hiddenState(from, distance),
        transition: { duration: 0.3, ease: EASE },
      },
      show: () => ({
        opacity: 1,
        x: 0,
        y: 0,
        scale: 1,
        ...(from === "clip-up" ? { clipPath: "inset(0 0 0% 0)" } : {}),
        transition: {
          delay: delay + (played.current ? 0 : intro),
          duration,
          ease: EASE,
        },
      }),
    };
  }, [from, delay, intro, distance, duration, reduceMotion]);

  return (
    <motion.div
      variants={variants}
      initial="hidden"
      whileInView="show"
      viewport={{ once, amount }}
      onAnimationComplete={(def) => {
        if (def === "show") played.current = true;
      }}
      className={className}
      style={style}
    >
      {children}
    </motion.div>
  );
}
