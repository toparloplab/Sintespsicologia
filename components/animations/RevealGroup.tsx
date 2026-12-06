
"use client";

import {
  motion,
} from "motion/react";

import type { ReactNode } from "react";

type RevealGroupProps = {
  children: ReactNode;
  className?: string;
  stagger?: number;
};

export default function RevealGroup({
  children,
  className,
  stagger = 0.25,
}: RevealGroupProps) {
  const reduceMotion = false; //useReducedMotion();

  return (
    <motion.div
      className={`motion-reveal ${className ?? ""}`}
      initial="hidden"
      whileInView="visible"
      viewport={{
        once: false,
        amount: 0.01,
        }}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: reduceMotion ? 0 : stagger,
          },
        },
      }}
    >
      {children}
    </motion.div>
  );
}

export function RevealItem({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const reduceMotion = false; //useReducedMotion();

  return (
    <motion.div
      className={`motion-reveal ${className ?? ""}`}
      variants={{
        hidden: {
          opacity: 0,
          y: reduceMotion ? 0 : 20,
        },
        visible: {
          opacity: 1,
          y: 0,
          transition: {
            duration: reduceMotion ? 0.01 : 1.,
            ease: [0.22, 1, 0.36, 1],
          },
        },
      }}
    >
      {children}
    </motion.div>
  );
}
