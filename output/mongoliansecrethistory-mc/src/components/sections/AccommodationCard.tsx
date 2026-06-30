"use client";

import { motion } from "framer-motion";

type AccommodationCardProps = {
  name: string;
  description: string;
};

export function AccommodationCard({ name, description }: AccommodationCardProps) {
  return (
    <motion.div whileHover={{ y: -4 }} transition={{ duration: 0.2 }}>
      <div className="overflow-hidden rounded-card bg-card shadow-sm transition-shadow hover:shadow-lg">
        <motion.div
          className="h-40 bg-gray-200"
          whileHover={{ scale: 1.04 }}
          transition={{ duration: 0.3 }}
        />
        <div className="p-6">
          <h3 className="mb-2 text-lg font-light font-display text-primary">
            {name}
          </h3>
          <p className="text-sm font-body text-secondary line-clamp-3">
            {description}
          </p>
        </div>
      </div>
    </motion.div>
  );
}
