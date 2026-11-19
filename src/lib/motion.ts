import type { Variants } from "motion/react";

export const easeOut = [0.2, 0.8, 0.2, 1] as const;

export const spring = {
  type: "spring",
  stiffness: 300,
  damping: 26,
} as const;

export const softSpring = {
  type: "spring",
  stiffness: 200,
  damping: 24,
} as const;

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: easeOut },
  },
};
