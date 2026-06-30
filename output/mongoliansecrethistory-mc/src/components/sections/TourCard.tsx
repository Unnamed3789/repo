"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import type { Tour } from "@/types/cms";

type TourCardProps = {
  tour: Tour;
};

export function TourCard({ tour }: TourCardProps) {
  return (
    <motion.div whileHover={{ y: -4 }} transition={{ duration: 0.2 }}>
      <Link
        href={`/tours/${tour.slug}`}
        className="group block overflow-hidden rounded-card bg-card shadow-sm transition-shadow hover:shadow-lg"
      >
        <motion.div
          className="h-48 bg-gray-200"
          whileHover={{ scale: 1.04 }}
          transition={{ duration: 0.3 }}
        />
        <div className="p-6">
          <h3 className="mb-2 text-xl font-light font-display text-primary">
            {tour.name}
          </h3>
          <p className="mb-3 text-sm font-body text-muted">{tour.duration}</p>
          <p className="text-sm font-body text-secondary line-clamp-2">
            {tour.description}
          </p>
          <p className="mt-4 font-body text-sm font-medium text-[#1F56A7]">
            ${tour.price}
          </p>
        </div>
      </Link>
    </motion.div>
  );
}
