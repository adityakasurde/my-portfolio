import React from 'react';
import { motion } from 'framer-motion';
import { Download, ArrowRight, MapPin } from 'lucide-react';
import { Github, Linkedin } from '../ui/Icons';
import { Button } from '../ui/Button';
import { profile } from '../../data/profile';

export const Hero = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.8,
        ease: [0.16, 1, 0.3, 1],
      },
    },
  };

  return (
    <section
      id="hero"
      className="relative min-h-[90vh] flex items-center justify-center pt-24 pb-16 overflow-hidden grid-bg"
    >
      {/* Subtle background glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] md:w-[600px] h-[350px] md:h-[600px] bg-blue-500/5 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute top-1/2 left-1/3 -translate-x-1/2 -translate-y-1/2 w-[250px] md:w-[400px] h-[250px] md:h-[400px] bg-emerald-500/5 blur-[100px] rounded-full pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="space-y-6"
        >
          {/* Status Badge */}
          <motion.div variants={itemVariants} className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-zinc-800 bg-zinc-900/40 text-xs font-mono text-zinc-300">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            {profile.status}
          </motion.div>

          {/* Name & Title */}
          <div className="space-y-2">
            <motion.h1
              variants={itemVariants}
              className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-zinc-100 font-heading"
            >
              {profile.name}
            </motion.h1>
            <motion.p
              variants={itemVariants}
              className="text-xl sm:text-2xl font-semibold bg-gradient-to-r from-blue-400 via-indigo-400 to-emerald-400 bg-clip-text text-transparent font-heading"
            >
              {profile.title}
            </motion.p>
          </div>

          {/* Concise Bio */}
          <motion.p
            variants={itemVariants}
            className="text-base sm:text-lg text-zinc-400 max-w-2xl mx-auto font-light leading-relaxed"
          >
            Final-year B.E. Computer Engineering student building practical web applications using Java, Spring Boot, React and SQL. Focused on clean architecture, backend reliability, and responsive client experiences.
          </motion.p>

          {/* Location details */}
          {profile.location && (
            <motion.div
              variants={itemVariants}
              className="flex items-center justify-center gap-1.5 text-xs text-zinc-500 font-mono"
            >
              <MapPin className="w-3.5 h-3.5 text-zinc-500" />
              {profile.location}
            </motion.div>
          )}

          {/* CTAs */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4"
          >
            {profile.resume ? (
              <Button
                href={profile.resume}
                download
                variant="primary"
                className="w-full sm:w-auto flex items-center justify-center gap-2 group text-sm"
              >
                <Download className="w-4 h-4 transition-transform group-hover:-translate-y-0.5" />
                Download Resume
              </Button>
            ) : (
              <Button
                variant="disabledPlaceholder"
                className="w-full sm:w-auto flex items-center justify-center gap-2 text-sm"
              >
                <Download className="w-4 h-4" />
                Resume Link Coming Soon
              </Button>
            )}

            <Button
              onClick={(e) => {
                e.preventDefault();
                const element = document.getElementById('projects');
                if (element) {
                  window.scrollTo({
                    top: element.offsetTop - 80,
                    behavior: 'smooth'
                  });
                }
              }}
              variant="outline"
              className="w-full sm:w-auto flex items-center justify-center gap-2 group text-sm"
            >
              View Projects
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Button>
          </motion.div>

          {/* Social Links */}
          <motion.div
            variants={itemVariants}
            className="flex items-center justify-center gap-4 pt-6"
          >
            {profile.github ? (
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg border border-zinc-800/80 bg-zinc-900/30 text-zinc-400 hover:text-zinc-100 hover:border-zinc-700 transition-all duration-200"
                aria-label="GitHub Profile"
              >
                <Github className="w-5 h-5" />
              </a>
            ) : (
              <span
                className="p-2 rounded-lg border border-zinc-800/30 bg-zinc-900/10 text-zinc-600 cursor-not-allowed opacity-50"
                title="GitHub Link Coming Soon"
              >
                <Github className="w-5 h-5" />
              </span>
            )}

            {profile.linkedin ? (
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg border border-zinc-800/80 bg-zinc-900/30 text-zinc-400 hover:text-zinc-100 hover:border-zinc-700 transition-all duration-200"
                aria-label="LinkedIn Profile"
              >
                <Linkedin className="w-5 h-5" />
              </a>
            ) : (
              <span
                className="p-2 rounded-lg border border-zinc-800/30 bg-zinc-900/10 text-zinc-600 cursor-not-allowed opacity-50"
                title="LinkedIn Link Coming Soon"
              >
                <Linkedin className="w-5 h-5" />
              </span>
            )}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};
