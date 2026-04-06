"use client";

import { Section } from "./Section";
import portfolioData from "@/data/portfolio.json";
import { GraduationCap, MapPin } from "lucide-react";

export const Experience = () => {
  return (
    <Section id="education" title="Education">
      <div className="p-8 md:p-12 rounded-3xl bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800 flex flex-col md:flex-row gap-8 items-start">
        <div className="p-4 bg-accent/10 rounded-2xl text-accent self-start">
          <GraduationCap size={40} />
        </div>
        <div className="flex-1">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
            <div>
              <h3 className="text-2xl font-extrabold text-slate-900 dark:text-slate-100 mb-1">
                {portfolioData.education.degree}
              </h3>
              <p className="text-lg font-bold text-slate-600 dark:text-slate-400">
                {portfolioData.education.institution}
              </p>
            </div>
            <div className="flex items-center gap-2 text-sm font-bold px-4 py-2 bg-white dark:bg-black border border-slate-200 dark:border-slate-800 rounded-full text-slate-500 dark:text-slate-400">
              <MapPin size={16} /> Vellore, India
            </div>
          </div>
          <ul className="space-y-4">
            {portfolioData.education.details.map((detail, idx) => (
              <li key={idx} className="flex gap-4 text-slate-600 dark:text-slate-300">
                <span className="text-accent mt-1.5">•</span>
                <span>{detail}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
};
