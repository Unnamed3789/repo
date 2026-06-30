"use client";

import { motion, useInView } from "framer-motion";
import { useRef, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import { useMotion, type Direction } from "@/lib/motion";

type FadeInProps = {
  children: ReactNode;
  direction?: Direction;
  delay?: number;
  className?: string;
  once?: boolean;
};

export default function FadeIn({
  children,
  direction = "up",
  delay = 0,
  className,
  once = true,
}: FadeInProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once, margin: "-48px" });
  const { getVariant } = useMotion();
  const variant = getVariant(direction);

  return (
    <motion.div
      ref={ref}
      className={cn(className)}
      variants={variant}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      transition={{ delay, duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
    >
      {children}
    </motion.div>
  );
}
