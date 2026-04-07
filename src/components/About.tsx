"use client";

import { Section } from "./Section";
import portfolioData from "@/data/portfolio.json";
import Image from "next/image";

export const About = () => {
  return (
    <Section id="about" title="About Me">
      <div className="flex flex-col md:flex-row gap-8 items-start">
        <div className="w-48 h-48 relative rounded-full overflow-hidden border-4 border-accent/20 shrink-0">
          <Image
            src="/profile.jpg"
            alt={portfolioData.name}
            fill
            className="object-cover"
          />
        </div>
        <div className="max-w-3xl">
          <p className="text-xl leading-relaxed text-slate-700 dark:text-slate-300 font-medium">
            {portfolioData.about}
          </p>
          <div className="mt-6 space-y-2">
            <h3 className="text-lg font-semibold text-slate-800 dark:text-slate-200">Academic Details</h3>
            <div className="text-slate-700 dark:text-slate-300">
              <p><span className="font-medium">Class 12th:</span> {portfolioData.education['12th'].school} - {portfolioData.education['12th'].percentage} ({portfolioData.education['12th'].board})</p>
              <p><span className="font-medium">Class 10th:</span> {portfolioData.education['10th'].school} - {portfolioData.education['10th'].percentage} ({portfolioData.education['10th'].board})</p>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
};
