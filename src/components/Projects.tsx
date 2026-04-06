"use client";

import { Section } from "./Section";
import portfolioData from "@/data/portfolio.json";
import { motion } from "framer-motion";
import { Github, ExternalLink, ArrowUpRight } from "lucide-react";

export const Projects = () => {
  return (
    <Section id="projects" title="Featured Projects">
      <div className="grid grid-cols-1 gap-12">
        {portfolioData.projects.map((project, idx) => (
          <motion.div
            key={project.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            viewport={{ once: true }}
            className="group relative grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
          >
            <div className="lg:col-span-4 sticky top-24">
              <h3 className="text-2xl font-bold mb-4 group-hover:text-accent transition-colors">
                {project.title}
              </h3>
              <div className="flex flex-wrap gap-2 mb-6">
                {project.tech.map((t) => (
                  <span key={t} className="text-xs font-bold px-2 py-1 bg-slate-100 dark:bg-slate-800 rounded text-slate-600 dark:text-slate-400">
                    {t}
                  </span>
                ))}
              </div>
              <div className="flex gap-4">
                <a href={project.links.code} className="p-2 bg-slate-100 dark:bg-slate-800 rounded-full hover:bg-accent hover:text-white transition-all">
                  <Github size={20} />
                </a>
                <a href={project.links.demo || "#"} className="p-2 bg-slate-100 dark:bg-slate-800 rounded-full hover:bg-accent hover:text-white transition-all">
                  <ExternalLink size={20} />
                </a>
              </div>
            </div>

            <div className="lg:col-span-8 p-8 rounded-3xl bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800 shadow-sm transition-all hover:shadow-xl hover:border-accent/20">
              <div className="mb-6">
                <h4 className="text-sm font-bold text-accent uppercase tracking-widest mb-2">The Problem</h4>
                <p className="text-slate-600 dark:text-slate-400 leading-relaxed">{project.problem}</p>
              </div>
              <div className="mb-6">
                <h4 className="text-sm font-bold text-accent uppercase tracking-widest mb-2">The Solution</h4>
                <p className="text-slate-700 dark:text-slate-300 leading-relaxed">{project.solution}</p>
              </div>
              <div className="flex items-center gap-4 p-4 bg-white dark:bg-black rounded-2xl border border-slate-100 dark:border-slate-800">
                <div className="p-3 bg-accent/10 rounded-xl text-accent">
                  <ArrowUpRight size={24} />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest">Impact & Metrics</h4>
                  <p className="text-lg font-bold text-slate-800 dark:text-slate-100">{project.metrics}</p>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
};
