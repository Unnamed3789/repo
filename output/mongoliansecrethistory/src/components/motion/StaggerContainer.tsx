"use client";

import { motion, useInView } from "framer-motion";
import { useRef, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import { useMotion } from "@/lib/motion";

type StaggerContainerProps = {
  children: ReactNode;
  className?: string;
  once?: boolean;
  delay?: number;
};

export default function StaggerContainer({
  children,
  className,
  once = true,
  delay = 0,
}: StaggerContainerProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once, margin: "-48px" });
  const { staggerContainer } = useMotion();

  return (
    <motion.div
      ref={ref}
      className={cn(className)}
      variants={staggerContainer}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      transition={{ delayChildren: delay }}
    >
      {children}
    </motion.div>
  );
}
