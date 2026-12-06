
"use client";

import {
  motion,
} from "motion/react";

import type { ReactNode } from "react";

type RevealProps = {
  children: ReactNode;
  delay?: number;
  direction?: "up" | "left" | "right" | "none";
  className?: string;
};

export default function Reveal({
  children,
  delay = 0,
  direction = "up",
  className,
}: RevealProps) {
  const reduceMotion = false; //useReducedMotion();

  const distances = {
    up: { x: 0, y: 30 },
    left: { x: -35, y: 0 },
    right: { x: 35, y: 0 },
    none: { x: 0, y: 0 },
  };

  const initialPosition = reduceMotion
    ? { opacity: 0, x: 0, y: 0 }
    : { opacity: 0, ...distances[direction] };

  return (
    <motion.div
      className={`motion-reveal ${className ?? ""}`}
      initial={initialPosition}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      transition={{
        duration: 1,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      viewport={{
        once: false,
        amount: 0.2,
      }}
      
    >
      {children}
    </motion.div>
  );
}
