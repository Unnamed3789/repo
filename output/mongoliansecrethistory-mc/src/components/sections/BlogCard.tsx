"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import type { Post } from "@/types/cms";

type BlogCardProps = {
  post: Post;
};

export function BlogCard({ post }: BlogCardProps) {
  return (
    <motion.div whileHover={{ y: -4 }} transition={{ duration: 0.2 }}>
      <Link
        href={`/blog/${post.slug}`}
        className="group block overflow-hidden rounded-card bg-card shadow-sm transition-shadow hover:shadow-lg"
      >
        <motion.div
          className="h-40 bg-gray-200"
          whileHover={{ scale: 1.04 }}
          transition={{ duration: 0.3 }}
        />
        <div className="p-6">
          <h3 className="mb-2 text-lg font-light font-display text-primary group-hover:underline">
            {post.title}
          </h3>
          {post.excerpt && (
            <p className="text-sm font-body text-secondary line-clamp-3">
              {post.excerpt}
            </p>
          )}
        </div>
      </Link>
    </motion.div>
  );
}
