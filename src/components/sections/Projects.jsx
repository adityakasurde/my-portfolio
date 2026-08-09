import React from 'react';
import { motion } from 'framer-motion';
import { SectionTitle } from '../ui/SectionTitle';
import { Button } from '../ui/Button';
import { featuredProjects, otherProjects } from '../../data/projects';
import { ExternalLink, Code2, CheckCircle2, UserCheck } from 'lucide-react';
import { Github } from '../ui/Icons';

export const Projects = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  const projectVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" }
    }
  };

  return (
    <section id="projects" className="py-20 bg-zinc-950 border-t border-zinc-900">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle 
          title="Projects" 
          subtitle="A showcase of full-stack engineering and blockchain architectures I have designed and implemented." 
        />

        {/* Featured Projects - Vertical list of split cards */}
        <div className="space-y-16 mb-20">
          <h3 className="text-xs font-mono text-zinc-500 uppercase tracking-widest border-b border-zinc-900 pb-2">
            Featured Projects
          </h3>
          
          {featuredProjects.map((project, idx) => (
            <motion.div
              key={project.id}
              variants={projectVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              className="p-6 md:p-8 rounded-xl border border-zinc-900 bg-zinc-900/10 hover:border-zinc-800 transition-all duration-300 relative overflow-hidden"
            >
              {/* Subtle accent border at top */}
              <div className={`absolute top-0 left-0 w-full h-1 bg-gradient-to-r ${
                idx === 0 ? 'from-blue-500 to-indigo-500' : 'from-indigo-500 to-emerald-500'
              }`} />

              {/* Title & Type */}
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
                <div>
                  <span className="text-xs font-mono text-blue-400 font-semibold tracking-wider block mb-1">
                    {project.type}
                  </span>
                  <h4 className="text-xl md:text-2xl font-bold text-zinc-100 font-heading">
                    {project.name}
                  </h4>
                </div>

                {/* Top Level Action Buttons */}
                <div className="flex items-center gap-3">
                  {project.github ? (
                    <Button href={project.github} variant="outline" className="flex items-center gap-2 py-1.5 px-3.5 text-xs">
                      <Github className="w-4 h-4" />
                      Code
                    </Button>
                  ) : (
                    <Button variant="disabledPlaceholder" className="flex items-center gap-2 py-1.5 px-3.5 text-xs cursor-not-allowed">
                      <Github className="w-4 h-4" />
                      Repo (Soon)
                    </Button>
                  )}

                  {project.demo ? (
                    <Button href={project.demo} variant="primary" className="flex items-center gap-2 py-1.5 px-3.5 text-xs">
                      <ExternalLink className="w-4 h-4" />
                      Demo
                    </Button>
                  ) : null}
                </div>
              </div>

              {/* Grid Content: Info & Contributions */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-6">
                {/* Left Column: Description & Features */}
                <div className="lg:col-span-7 space-y-4">
                  <p className="text-sm md:text-base text-zinc-400 font-light leading-relaxed">
                    {project.description}
                  </p>
                  
                  <div className="space-y-2">
                    <h5 className="text-xs font-semibold text-zinc-300 flex items-center gap-1.5">
                      <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                      Key Features & Functionality
                    </h5>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 pl-5 list-disc text-xs text-zinc-400 font-light">
                      {project.features.map((feat, fIdx) => (
                        <li key={fIdx}>{feat}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Right Column: Contributions */}
                <div className="lg:col-span-5 p-5 rounded-lg border border-zinc-900/80 bg-zinc-900/30 space-y-3">
                  <h5 className="text-xs font-semibold text-zinc-300 flex items-center gap-1.5">
                    <UserCheck className="w-4 h-4 text-blue-500" />
                    My Contribution
                  </h5>
                  <ul className="space-y-2 pl-4 list-disc text-xs text-zinc-400 font-light">
                    {project.contribution.map((contrib, cIdx) => (
                      <li key={cIdx} className="leading-relaxed">
                        {contrib}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Technologies Badges */}
              <div className="flex flex-wrap gap-2 pt-4 border-t border-zinc-900/80">
                {project.tech.map((t, tIdx) => (
                  <span
                    key={tIdx}
                    className="text-[10px] md:text-xs font-mono px-2.5 py-1 rounded bg-zinc-900 text-zinc-400 border border-zinc-900"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Other Projects - Secondary Grid */}
        <div className="space-y-8">
          <h3 className="text-xs font-mono text-zinc-500 uppercase tracking-widest border-b border-zinc-900 pb-2">
            Other Projects
          </h3>

          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {otherProjects.map((project) => (
              <motion.div
                key={project.id}
                variants={projectVariants}
                className="p-5 rounded-xl border border-zinc-900 bg-zinc-900/10 hover:border-zinc-800/80 transition-all duration-300 flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <Code2 className="w-5 h-5 text-zinc-500" />
                    {project.github ? (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-zinc-500 hover:text-zinc-100 transition-colors"
                        aria-label="GitHub Repository"
                      >
                        <Github className="w-4 h-4" />
                      </a>
                    ) : (
                      <span className="text-[10px] font-mono text-zinc-600 border border-zinc-900 px-2 py-0.5 rounded cursor-not-allowed">
                        Repo soon
                      </span>
                    )}
                  </div>

                  <div>
                    <h4 className="text-base font-bold text-zinc-200 font-heading mb-1.5">
                      {project.name}
                    </h4>
                    <p className="text-xs md:text-sm text-zinc-400 font-light leading-relaxed">
                      {project.description}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-1.5 mt-4 pt-3 border-t border-zinc-900">
                  {project.tech.map((t, tIdx) => (
                    <span
                      key={tIdx}
                      className="text-[10px] font-mono px-2 py-0.5 rounded bg-zinc-900/50 text-zinc-500"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};
