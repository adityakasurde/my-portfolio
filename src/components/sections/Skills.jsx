import React from 'react';
import { motion } from 'framer-motion';
import { SectionTitle } from '../ui/SectionTitle';
import { skillGroups } from '../../data/skills';
import { Code, Server, Layout, Database, Wrench, BrainCircuit } from 'lucide-react';

export const Skills = () => {
  // Map icons to categories
  const getCategoryIcon = (category) => {
    switch (category) {
      case "Programming Languages":
        return <Code className="w-5 h-5 text-blue-400" />;
      case "Backend":
        return <Server className="w-5 h-5 text-indigo-400" />;
      case "Frontend":
        return <Layout className="w-5 h-5 text-emerald-400" />;
      case "Databases":
        return <Database className="w-5 h-5 text-cyan-400" />;
      case "Tools":
        return <Wrench className="w-5 h-5 text-zinc-400" />;
      case "Core Concepts":
        return <BrainCircuit className="w-5 h-5 text-purple-400" />;
      default:
        return <Code className="w-5 h-5 text-blue-400" />;
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 15 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: "easeOut" }
    }
  };

  return (
    <section id="skills" className="py-20 bg-zinc-950/60 border-t border-zinc-900 grid-bg">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle 
          title="Technical Skills" 
          subtitle="A comprehensive inventory of languages, frameworks, databases, and core principles I work with." 
        />

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {skillGroups.map((group, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              className="p-6 rounded-xl border border-zinc-900 bg-zinc-900/30 hover:bg-zinc-900/50 hover:border-zinc-800 transition-all duration-300 flex flex-col gap-4"
            >
              <div className="flex items-center gap-3 border-b border-zinc-900 pb-3">
                <div className="p-1.5 rounded-lg bg-zinc-900 border border-zinc-800">
                  {getCategoryIcon(group.category)}
                </div>
                <h3 className="text-base font-semibold text-zinc-200">
                  {group.category}
                </h3>
              </div>

              <div className="flex flex-wrap gap-2">
                {group.skills.map((skill, sIdx) => (
                  <span
                    key={sIdx}
                    className="text-xs font-mono px-2.5 py-1.5 rounded bg-zinc-900/80 text-zinc-300 border border-zinc-800/80 hover:border-blue-500/30 hover:bg-zinc-900 hover:text-zinc-100 transition-all duration-200"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
