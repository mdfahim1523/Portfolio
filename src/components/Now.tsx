"use client";

import { Section } from "./Section";
import portfolioData from "@/data/portfolio.json";
import { Sparkles } from "lucide-react";

export const Now = () => {
  return (
    <Section id="now" title="Now">
      <div className="p-8 rounded-3xl bg-accent/5 border border-accent/10 relative overflow-hidden">
        <div className="absolute top-0 right-0 p-8 text-accent/10 opacity-50">
          <Sparkles size={120} />
        </div>
        <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
          What I'm focused on right now
        </h3>
        <ul className="space-y-4 relative z-10">
          {portfolioData.now.map((item, idx) => (
            <li key={idx} className="flex gap-4 items-center">
              <div className="w-2 h-2 rounded-full bg-accent" />
              <p className="text-slate-700 dark:text-slate-300 font-medium">
                {item}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
};
