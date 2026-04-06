"use client";

import { Section } from "./Section";
import portfolioData from "@/data/portfolio.json";
import { Mail, Github, Linkedin, ArrowRight, Download } from "lucide-react";

export const Contact = () => {
  return (
    <Section id="contact" title="Get in Touch">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <div>
          <h3 className="text-4xl font-extrabold mb-6 leading-tight">
            Let's build something <span className="text-accent">extraordinary</span> together.
          </h3>
          <p className="text-xl text-slate-500 mb-8 max-w-md">
            I'm always open to discussing new projects, creative ideas or opportunities to be part of your visions.
          </p>
          <div className="flex flex-col gap-4">
            <a 
              href={`mailto:${portfolioData.contact.email}`} 
              className="flex items-center gap-4 text-lg font-bold hover:text-accent transition-colors group"
            >
              <div className="p-3 bg-slate-100 dark:bg-slate-900 rounded-full group-hover:bg-accent/10 transition-colors">
                <Mail size={24} />
              </div>
              {portfolioData.contact.email}
            </a>
            <div className="flex gap-4 mt-4">
              <a 
                href={portfolioData.contact.github} 
                className="p-4 bg-slate-100 dark:bg-slate-900 rounded-2xl hover:bg-accent hover:text-white transition-all flex items-center gap-3 font-bold group"
              >
                <Github size={24} /> <span className="hidden sm:inline">GitHub</span>
              </a>
<a 
              href={portfolioData.contact.linkedin} 
              className="p-4 bg-slate-100 dark:bg-slate-900 rounded-2xl hover:bg-accent hover:text-white transition-all flex items-center gap-3 font-bold group"
            >
              <Linkedin size={24} /> <span className="hidden sm:inline">LinkedIn</span>
            </a>
            <a 
              href="/resume.pdf" 
              download
              className="p-4 bg-slate-100 dark:bg-slate-900 rounded-2xl hover:bg-accent hover:text-white transition-all flex items-center gap-3 font-bold group"
            >
              <Download size={24} /> <span className="hidden sm:inline">Resume</span>
            </a>
            </div>
          </div>
        </div>
        
        <div className="p-8 md:p-12 rounded-[2.5rem] bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 relative overflow-hidden group">
          <div className="relative z-10">
            <h3 className="text-3xl font-bold mb-4">Have a project in mind?</h3>
            <p className="mb-10 text-slate-400 dark:text-slate-500 font-medium leading-relaxed">
              I'm available for freelance projects and internships. Feel free to drop a message.
            </p>
            <a 
              href={`mailto:${portfolioData.contact.email}`}
              className="inline-flex items-center gap-3 px-8 py-4 bg-accent hover:bg-accent-dark text-white rounded-full font-bold transition-all transform hover:translate-x-2"
            >
              Send a Message <ArrowRight size={20} />
            </a>
          </div>
          <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-accent opacity-20 blur-3xl rounded-full group-hover:scale-110 transition-transform" />
        </div>
      </div>
      
      <footer className="mt-32 pt-12 border-t border-slate-100 dark:border-slate-800 flex flex-col md:flex-row justify-between items-center gap-8">
        <p className="text-slate-400 font-medium">© 2026 {portfolioData.name}. All rights reserved.</p>
        <div className="flex gap-8 text-sm font-bold text-slate-400">
          <a href="#about" className="hover:text-accent transition-colors uppercase tracking-widest">About</a>
          <a href="#projects" className="hover:text-accent transition-colors uppercase tracking-widest">Projects</a>
          <a href="#contact" className="hover:text-accent transition-colors uppercase tracking-widest">Contact</a>
        </div>
      </footer>
    </Section>
  );
};
