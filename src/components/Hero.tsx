"use client";

import { motion } from "framer-motion";
import { ArrowRight, FileText, Send } from "lucide-react";
import portfolioData from "@/data/portfolio.json";

export const Hero = () => {
  return (
    <section className="min-h-screen flex flex-col justify-center px-6 relative overflow-hidden max-w-5xl mx-auto pt-20">
      {/* Decorative elements */}
      <div className="absolute top-1/4 -right-20 w-64 h-64 bg-accent/10 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-1/4 -left-20 w-64 h-64 bg-accent/5 rounded-full blur-3xl -z-10" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <span className="text-accent font-medium mb-4 block tracking-wider uppercase text-sm">Welcome to my world</span>
        <h1 className="text-5xl md:text-7xl font-extrabold mb-6 leading-tight">
          {portfolioData.name}
        </h1>
        <p className="text-xl md:text-2xl text-slate-600 dark:text-slate-300 font-medium mb-4">
          {portfolioData.role}
        </p>
        <p className="text-lg md:text-xl text-slate-500 max-w-2xl mb-10 leading-relaxed">
          {portfolioData.tagline}
        </p>

        <div className="flex flex-wrap gap-4">
          <a
            href="#projects"
            className="px-8 py-4 bg-accent hover:bg-accent-dark text-white rounded-full font-bold flex items-center gap-2 transition-all transform hover:scale-105"
          >
            View Projects <ArrowRight size={18} />
          </a>
          <a
            href="#"
            className="px-8 py-4 border-2 border-slate-200 dark:border-slate-800 hover:border-accent text-slate-700 dark:text-slate-300 rounded-full font-bold flex items-center gap-2 transition-all"
          >
            Download Resume <FileText size={18} />
          </a>
          <a
            href="#contact"
            className="px-8 py-4 text-slate-600 dark:text-slate-400 font-bold flex items-center gap-2 hover:text-accent transition-all"
          >
            Contact Me <Send size={18} />
          </a>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 hidden md:block"
      >
        <div className="w-6 h-10 border-2 border-slate-300 rounded-full flex justify-center p-1">
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
            className="w-1.5 h-1.5 bg-slate-400 rounded-full"
          />
        </div>
      </motion.div>
    </section>
  );
};
