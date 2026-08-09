import React from 'react';
import { motion } from 'framer-motion';
import { SectionTitle } from '../ui/SectionTitle';
import { profile } from '../../data/profile';
import { BookOpen, MapPin, Terminal, Award } from 'lucide-react';

export const About = () => {
  const cardItems = [
    {
      icon: <Terminal className="w-5 h-5 text-blue-500" />,
      title: "Focus Area",
      desc: "Java Full Stack Development & Software Engineering"
    },
    {
      icon: <BookOpen className="w-5 h-5 text-indigo-500" />,
      title: "Education Status",
      desc: "Final Year B.E. Computer Engineering student"
    },
    {
      icon: <MapPin className="w-5 h-5 text-emerald-500" />,
      title: "Location",
      desc: "Pune, Maharashtra, India (Open to relocate)"
    },
    {
      icon: <Award className="w-5 h-5 text-purple-500" />,
      title: "Goal",
      desc: "Seeking entry-level developer roles to contribute to software projects"
    }
  ];

  return (
    <section id="about" className="py-20 bg-zinc-950 border-t border-zinc-900">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle title="About Me" subtitle="A quick overview of my profile, targets, and educational background." />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Narrative Column */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 space-y-6 text-zinc-300 font-light leading-relaxed text-base sm:text-lg"
          >
            <p>
              I am a final-year Computer Engineering student interested in Java Full Stack Development and software engineering.
            </p>
            <p>
              I have hands-on experience building web applications using Java, Spring Boot, React, JavaScript, SQL and REST APIs. I enjoy developing practical projects, learning backend development and improving my problem-solving and programming skills.
            </p>
            <p>
              I am currently looking for an entry-level opportunity where I can contribute to real-world software projects and continue developing my technical skills.
            </p>
          </motion.div>

          {/* Quick Stats Grid Column */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-4"
          >
            {cardItems.map((item, index) => (
              <div
                key={index}
                className="p-5 rounded-xl border border-zinc-900 bg-zinc-900/30 hover:border-zinc-800/80 hover:bg-zinc-900/60 transition-all duration-300 flex flex-col gap-3"
              >
                <div className="p-2 w-fit rounded-lg bg-zinc-900 border border-zinc-800">
                  {item.icon}
                </div>
                <div>
                  <h4 className="text-xs font-mono text-zinc-500 uppercase tracking-wider mb-1">
                    {item.title}
                  </h4>
                  <p className="text-sm font-medium text-zinc-200">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};
