import React from 'react';
import { motion } from 'framer-motion';
import { SectionTitle } from '../ui/SectionTitle';
import { certifications } from '../../data/certifications';
import { Button } from '../ui/Button';
import { FileBadge, Award, ExternalLink } from 'lucide-react';

export const Certifications = () => {
  return (
    <section id="certifications" className="py-20 bg-zinc-950/60 border-t border-zinc-900 grid-bg">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle 
          title="Certifications" 
          subtitle="Professional coursework and skills validations I have completed." 
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {certifications.map((cert) => (
            <motion.div
              key={cert.id}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="p-6 rounded-xl border border-zinc-900 bg-zinc-900/10 hover:border-zinc-800 transition-all duration-300 flex items-start gap-4"
            >
              {/* Badge Icon */}
              <div className="p-2.5 rounded-lg bg-zinc-900 border border-zinc-800 text-blue-500 shrink-0">
                <FileBadge className="w-6 h-6" />
              </div>

              {/* Certification details */}
              <div className="space-y-3 flex-1">
                <div>
                  <h4 className="text-base font-semibold text-zinc-200 leading-snug">
                    {cert.title}
                  </h4>
                  <p className="text-xs text-zinc-500 font-mono mt-0.5">
                    Verified Skill Credential
                  </p>
                </div>

                {/* View Certificate link handle */}
                {cert.credentialUrl ? (
                  <Button
                    href={cert.credentialUrl}
                    variant="outline"
                    className="flex items-center gap-1.5 py-1 px-3 text-xs"
                  >
                    View Certificate
                    <ExternalLink className="w-3 h-3" />
                  </Button>
                ) : (
                  <Button
                    variant="disabledPlaceholder"
                    className="flex items-center gap-1.5 py-1 px-3 text-xs cursor-not-allowed"
                  >
                    Verification Coming Soon
                  </Button>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
