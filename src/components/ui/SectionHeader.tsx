"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

interface SectionBadgeProps {
  children: ReactNode;
  className?: string;
}

/**
 * Reusable pill badge used above section headings.
 */
export function SectionBadge({ children, className = "" }: SectionBadgeProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4 }}
      className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass border border-white/10 text-brand-400 text-sm font-medium tracking-wide mb-5 ${className}`}
    >
      {children}
    </motion.div>
  );
}

interface SectionHeadingProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

/**
 * Reusable section title with slide-up reveal.
 */
export function SectionHeading({
  children,
  className = "",
  delay = 0.1,
}: SectionHeadingProps) {
  return (
    <motion.h2
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
      className={`text-3xl md:text-5xl font-bold tracking-tight leading-[1.15] ${className}`}
    >
      {children}
    </motion.h2>
  );
}

interface SectionSubheadingProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

export function SectionSubheading({
  children,
  className = "",
  delay = 0.2,
}: SectionSubheadingProps) {
  return (
    <motion.p
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
      className={`text-muted-foreground text-lg leading-relaxed ${className}`}
    >
      {children}
    </motion.p>
  );
}
