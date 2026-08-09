import React from 'react';
import { motion } from 'framer-motion';
import { SectionTitle } from '../ui/SectionTitle';
import { Hammer } from 'lucide-react';

export const Experience = () => {
  return (
    <section id="experience" className="py-20 bg-zinc-950/60 border-t border-zinc-900 grid-bg">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle 
          title="Experience & Development" 
          subtitle="A summary of my hands-on application and technical development exposure." 
        />

        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl mx-auto p-6 md:p-8 rounded-xl border border-zinc-900 bg-zinc-900/20 backdrop-blur-sm text-center space-y-4"
        >
          <div className="p-3 w-fit mx-auto rounded-full bg-zinc-900 border border-zinc-800 text-blue-500">
            <Hammer className="w-6 h-6 animate-pulse" />
          </div>

          <h3 className="text-lg font-semibold text-zinc-200">
            Building Practical Skills
          </h3>
          
          <p className="text-zinc-400 font-light text-base leading-relaxed max-w-xl mx-auto">
            Currently building hands-on experience through academic, personal and internship projects.
          </p>

          <div className="pt-4 border-t border-zinc-900/60 max-w-md mx-auto grid grid-cols-2 gap-4 text-xs font-mono text-zinc-500">
            <div className="p-3 rounded bg-zinc-900/30 border border-zinc-900 flex flex-col gap-1 items-center">
              <span className="text-zinc-300 font-semibold">Full Stack Dev</span>
              <span>ShopSphere & Web tools</span>
            </div>
            <div className="p-3 rounded bg-zinc-900/30 border border-zinc-900 flex flex-col gap-1 items-center">
              <span className="text-zinc-300 font-semibold">Academic Projects</span>
              <span>Final Year Blockchain system</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
