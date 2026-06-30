import type { Transition, Variants } from "framer-motion";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export type Direction = "up" | "down" | "left" | "right" | "none";

export function useMotion() {
  const reduced = useReducedMotion();

  const transitions = {
    default: { duration: 0.3, ease: [0.4, 0, 0.2, 1] } satisfies Transition,
    fast: { duration: 0.15, ease: [0.4, 0, 0.2, 1] } satisfies Transition,
    slow: { duration: 0.5, ease: [0.4, 0, 0.2, 1] } satisfies Transition,
    page: { duration: 0.6, ease: [0.4, 0, 0, 1] } satisfies Transition,
    spring: {
      type: "spring",
      stiffness: 200,
      damping: 25,
    } satisfies Transition,
  };

  const noMotion: Variants = {
    hidden: { opacity: 1 },
    visible: { opacity: 1 },
  };

  const fadeUp: Variants = reduced
    ? noMotion
    : {
        hidden: { opacity: 0, y: 24 },
        visible: { opacity: 1, y: 0 },
      };

  const fadeIn: Variants = reduced
    ? noMotion
    : {
        hidden: { opacity: 0 },
        visible: { opacity: 1 },
      };

  const fadeDown: Variants = reduced
    ? noMotion
    : {
        hidden: { opacity: 0, y: -16 },
        visible: { opacity: 1, y: 0 },
      };

  const slideRight: Variants = reduced
    ? noMotion
    : {
        hidden: { opacity: 0, x: -24 },
        visible: { opacity: 1, x: 0 },
      };

  const slideLeft: Variants = reduced
    ? noMotion
    : {
        hidden: { opacity: 0, x: 24 },
        visible: { opacity: 1, x: 0 },
      };

  const scaleIn: Variants = reduced
    ? noMotion
    : {
        hidden: { opacity: 0, scale: 0.95 },
        visible: { opacity: 1, scale: 1 },
      };

  const staggerContainer: Variants = {
    hidden: { opacity: 1 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
        delayChildren: 0,
      },
    },
  };

  const cardHover = { scale: 1.02, transition: transitions.fast };

  const imageHover = { scale: 1.05, transition: transitions.slow };

  const pageFade: Variants = reduced
    ? noMotion
    : {
        initial: { opacity: 0, y: 12 },
        enter: { opacity: 1, y: 0, transition: transitions.page },
        exit: { opacity: 0, y: -12, transition: transitions.fast },
      };

  function getVariant(direction: Direction): Variants {
    switch (direction) {
      case "up":
        return fadeUp;
      case "down":
        return fadeDown;
      case "left":
        return slideLeft;
      case "right":
        return slideRight;
      case "none":
        return fadeIn;
    }
  }

  return {
    transitions,
    fadeUp,
    fadeIn,
    fadeDown,
    slideRight,
    slideLeft,
    scaleIn,
    staggerContainer,
    cardHover,
    imageHover,
    pageFade,
    getVariant,
  };
}
