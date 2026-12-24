"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

type Props = {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
  once?: boolean;
};

const transition = { duration: 0.8, ease: [0.16, 1, 0.3, 1] as const };

/** Scroll-triggered reveal used across the page for a consistent, cinematic cadence. */
export default function Reveal({ children, delay = 0, y = 28, className, once = true }: Props) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y, filter: "blur(6px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once, amount: 0.25, margin: "0px 0px -80px 0px" }}
      transition={{ ...transition, delay }}
    >
      {children}
    </motion.div>
  );
}

export function RevealLi({ children, delay = 0, y = 20, className, once = true }: Props) {
  return (
    <motion.li
      className={className}
      initial={{ opacity: 0, y, filter: "blur(4px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once, amount: 0.3, margin: "0px 0px -60px 0px" }}
      transition={{ ...transition, delay }}
    >
      {children}
    </motion.li>
  );
}
