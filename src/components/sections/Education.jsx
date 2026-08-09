import React from 'react';
import { motion } from 'framer-motion';
import { SectionTitle } from '../ui/SectionTitle';
import { educationDetails } from '../../data/education';
import { GraduationCap, Calendar, BookOpen, Award } from 'lucide-react';

export const Education = () => {
  return (
    <section id="education" className="py-20 bg-zinc-950 border-t border-zinc-900">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle 
          title="Education" 
          subtitle="My formal academic credentials in Computer Engineering." 
        />

        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl mx-auto p-6 md:p-8 rounded-xl border border-zinc-900 bg-zinc-900/10 hover:border-zinc-800 transition-all duration-300 relative overflow-hidden"
        >
          {/* Subtle vertical indicator bar */}
          <div className="absolute top-0 left-0 w-1 h-full bg-blue-500" />

          <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
            <div className="space-y-4">
              {/* Institution and Degree */}
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <div className="p-1.5 rounded bg-zinc-900 border border-zinc-800 text-blue-400">
                    <GraduationCap className="w-5 h-5" />
                  </div>
                  <span className="text-xs font-mono text-zinc-500 uppercase tracking-wider">
                    {educationDetails.status}
                  </span>
                </div>
                <h3 className="text-xl md:text-2xl font-bold text-zinc-100 font-heading">
                  {educationDetails.degree}
                </h3>
                <p className="text-zinc-300 font-medium">
                  {educationDetails.college}
                </p>
                <p className="text-xs text-zinc-500">
                  {educationDetails.university}
                </p>
              </div>

              {/* Coursework Note */}
              <p className="text-sm text-zinc-400 font-light max-w-xl leading-relaxed">
                Requisite engineering studies covering core methodologies: Data Structures & Algorithms, Object-Oriented Programming, Database Management Systems (DBMS), and Operating Systems.
              </p>
            </div>

            {/* Quick Metrics (Date and Grade) */}
            <div className="flex flex-row md:flex-col gap-3 min-w-[150px]">
              <div className="flex-1 p-3 rounded bg-zinc-900/40 border border-zinc-900 flex items-center gap-2">
                <Calendar className="w-4 h-4 text-zinc-500 shrink-0" />
                <div>
                  <span className="text-[10px] font-mono text-zinc-500 block uppercase">Graduation</span>
                  <span className="text-sm font-semibold text-zinc-200">{educationDetails.graduation}</span>
                </div>
              </div>

              {educationDetails.cgpa && (
                <div className="flex-1 p-3 rounded bg-zinc-900/40 border border-zinc-900 flex items-center gap-2">
                  <Award className="w-4 h-4 text-emerald-500 shrink-0" />
                  <div>
                    <span className="text-[10px] font-mono text-zinc-500 block uppercase">Cumulative GPA</span>
                    <span className="text-sm font-semibold text-zinc-200">{educationDetails.cgpa} / 10</span>
                  </div>
                </div>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
