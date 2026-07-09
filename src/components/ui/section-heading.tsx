"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  label: string;
  title: string;
  description?: string;
  className?: string;
}

export function SectionHeading({ label, title, description, className }: SectionHeadingProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.5 }}
      className={cn("mb-16", className)}
    >
      <p className="mb-3 text-sm font-medium tracking-widest text-accent uppercase">
        {label}
      </p>
      <h2 className="text-3xl font-semibold tracking-tight text-primary md:text-4xl">
        {title}
      </h2>
      {description && (
        <p className="mt-4 max-w-2xl text-secondary leading-relaxed">{description}</p>
      )}
    </motion.div>
  );
}
