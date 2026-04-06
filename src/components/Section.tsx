"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

interface SectionProps {
  children: ReactNode;
  id: string;
  className?: string;
  title?: string;
}

export const Section = ({ children, id, className = "", title }: SectionProps) => {
  return (
    <motion.section
      id={id}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6 }}
      className={`py-20 px-6 max-w-5xl mx-auto ${className}`}
    >
      {title && (
        <h2 className="text-3xl font-bold mb-12 flex items-center gap-4">
          <span className="text-accent">/</span>
          {title}
        </h2>
      )}
      {children}
    </motion.section>
  );
};
