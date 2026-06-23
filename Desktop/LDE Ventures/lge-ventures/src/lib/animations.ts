import type { Variants, Transition } from "framer-motion";

export const GSAP_DEFAULTS = {
  reveal: {
    y: 40,
    opacity: 0,
    duration: 0.8,
    ease: "power2.out",
    stagger: 0.12,
  },
  imageReveal: {
    y: 60,
    scale: 1.05,
    opacity: 0,
    duration: 1,
    ease: "power2.out",
  },
  lineDraw: {
    scaleX: 0,
    duration: 1.2,
    ease: "power2.out",
  },
  triggerDefaults: {
    start: "top 85%",
    end: "bottom 20%",
    toggleActions: "play none none none" as const,
  },
} as const;

export const TRANSITION_SPRING: Transition = {
  type: "tween",
  duration: 0.25,
  ease: [0.33, 1, 0.68, 1],
};

export const TRANSITION_SMOOTH: Transition = {
  type: "tween",
  duration: 0.4,
  ease: [0.33, 1, 0.68, 1],
};

export const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.33, 1, 0.68, 1] },
  },
};

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.5, ease: [0.33, 1, 0.68, 1] },
  },
};

export const staggerContainer: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.05,
    },
  },
};

export const scaleOnHover = {
  scale: 1.02,
  transition: TRANSITION_SPRING,
};

export const navUnderline: Variants = {
  rest: { scaleX: 0, originX: 0 },
  hover: {
    scaleX: 1,
    transition: { duration: 0.3, ease: [0.33, 1, 0.68, 1] },
  },
};
