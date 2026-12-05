import React from 'react';
import { m, type Variants } from 'motion/react';

// Shared animation presets so the whole site moves the same way.
const EASE = [0.22, 1, 0.36, 1] as const;

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } },
};

export const stagger = (delayChildren = 0, staggerChildren = 0.08): Variants => ({
  hidden: {},
  show: { transition: { delayChildren, staggerChildren } },
});

// How much of an element must be on screen before it animates in (once only)
export const inView = { once: true, amount: 0.2 } as const;

/** Fades and lifts its content into place the first time it scrolls into view. */
export const Reveal: React.FC<{ children: React.ReactNode; className?: string; delay?: number }> = ({
  children,
  className,
  delay = 0,
}) => (
  <m.div
    className={className}
    initial="hidden"
    whileInView="show"
    viewport={inView}
    variants={fadeUp}
    transition={{ delay }}
  >
    {children}
  </m.div>
);
