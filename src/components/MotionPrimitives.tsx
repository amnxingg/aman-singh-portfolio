"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}

export function Reveal({ children, className = "", delay = 0, y = 18 }: RevealProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.52,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface SectionHeaderProps {
  index: string;
  eyebrow: string;
  title: string;
  description?: string;
}

export function SectionHeader({ index, eyebrow, title, description }: SectionHeaderProps) {
  return (
    <Reveal className="mb-12 md:mb-14">
      <div className="flex items-center gap-3 mb-4">
        <span className="font-mono text-xs tracking-widest text-[#B8F228]">{index}</span>
        <span className="h-px w-8 bg-[rgba(243,242,236,0.16)]" aria-hidden="true" />
        <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#A8A8A0]">
          {eyebrow}
        </span>
      </div>
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <h2
          className="text-3xl sm:text-4xl lg:text-[2.6rem] font-semibold tracking-[-0.03em] leading-[1.1] text-[#F3F2EC]"
          style={{ fontFamily: "var(--font-space-grotesk)" }}
        >
          {title}
        </h2>
        {description ? (
          <p className="text-sm sm:text-base text-[#A8A8A0] max-w-md leading-relaxed">
            {description}
          </p>
        ) : null}
      </div>
    </Reveal>
  );
}
