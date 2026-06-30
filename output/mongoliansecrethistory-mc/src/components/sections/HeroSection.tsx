"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import FadeIn from "@/components/motion/FadeIn";

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-canvas py-24">
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden>
        <div className="absolute -left-32 -top-32 h-96 w-96 rounded-full bg-violet-500/10 blur-3xl" />
        <div className="absolute -bottom-32 -right-32 h-96 w-96 rounded-full bg-orange-500/10 blur-3xl" />
      </div>
      <div className="mx-auto max-w-7xl px-8">
        <FadeIn>
          <p className="mb-4 text-xs tracking-widest text-[#1F56A7] uppercase">
            Mongolian Secret History
          </p>
          <h1 className="mb-6 text-5xl font-light leading-tight font-display text-primary">
            Discover the Land of the Eternal Blue Sky
          </h1>
          <p className="mb-8 max-w-xl font-body text-secondary">
            Unforgettable journeys through Mongolia's vast steppes, ancient traditions, and nomadic hospitality.
          </p>
          <div className="flex flex-wrap gap-4">
            <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
              <Link
                href="/tours"
                className="inline-flex items-center rounded-pill bg-[#1F56A7] px-8 py-3 text-sm font-body text-white transition hover:opacity-90"
              >
                Explore Tours
              </Link>
            </motion.div>
            <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
              <Link
                href="/plan-trip"
                className="inline-flex items-center rounded-pill bg-[#1F56A7] px-8 py-3 text-sm font-body text-white transition hover:opacity-90"
              >
                Plan Your Trip
              </Link>
            </motion.div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
