import React from 'react';
import { motion } from 'framer-motion';
import { Button } from '../ui/Button';
import { profile } from '../../data/profile';
import { FileDown } from 'lucide-react';

export const ResumeCTA = () => {
  return (
    <section className="py-16 bg-zinc-950 border-t border-zinc-900 grid-bg">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="p-8 md:p-12 rounded-2xl border border-zinc-800 bg-zinc-900/40 backdrop-blur-sm text-center space-y-6 max-w-3xl mx-auto relative overflow-hidden"
        >
          {/* Accent glow behind CTA */}
          <div className="absolute -top-12 -right-12 w-32 h-32 bg-blue-500/10 blur-3xl rounded-full" />
          <div className="absolute -bottom-12 -left-12 w-32 h-32 bg-indigo-500/10 blur-3xl rounded-full" />

          <h3 className="text-2xl md:text-3xl font-bold text-zinc-100 font-heading">
            Interested in my profile?
          </h3>
          <p className="text-zinc-400 font-light max-w-xl mx-auto leading-relaxed text-sm md:text-base">
            Download my resume to learn more about my skills, academic projects, and education. I am looking for entry-level Software Developer roles.
          </p>

          <div className="pt-2">
            {profile.resume ? (
              <Button
                href={profile.resume}
                download
                variant="primary"
                className="flex items-center gap-2 mx-auto"
              >
                <FileDown className="w-4 h-4" />
                Download Resume
              </Button>
            ) : (
              <Button
                variant="disabledPlaceholder"
                className="flex items-center gap-2 mx-auto cursor-not-allowed"
              >
                <FileDown className="w-4 h-4" />
                Resume Link Coming Soon
              </Button>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
};
