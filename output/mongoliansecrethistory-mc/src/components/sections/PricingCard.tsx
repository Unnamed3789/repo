"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

type PricingCardProps = {
  plan: string;
  price: string;
  features: string[];
  isFeatured?: boolean;
};

export function PricingCard({
  plan,
  price,
  features,
  isFeatured = false,
}: PricingCardProps) {
  return (
    <motion.div
      whileHover={{ y: -4, scale: 1.01 }}
      transition={{ duration: 0.2 }}
      className={cn(
        "flex flex-col rounded-card p-8 shadow-sm",
        isFeatured
          ? "bg-[#1F56A7] text-white"
          : "bg-card text-primary"
      )}
    >
      <h3 className="mb-2 text-xl font-light font-display">{plan}</h3>
      <p className="mb-6 font-body text-3xl font-light">{price}</p>
      <ul className="mb-8 flex flex-col gap-3 font-body text-sm">
        {features.map((f) => (
          <li key={f} className="flex items-center gap-2">
            <span className="text-current">•</span>
            {f}
          </li>
        ))}
      </ul>
    </motion.div>
  );
}


