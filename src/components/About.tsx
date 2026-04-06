"use client";

import { Section } from "./Section";
import portfolioData from "@/data/portfolio.json";

export const About = () => {
  return (
    <Section id="about" title="About Me">
      <div className="max-w-3xl">
        <p className="text-xl leading-relaxed text-slate-700 dark:text-slate-300 font-medium">
          {portfolioData.about}
        </p>
      </div>
    </Section>
  );
};
