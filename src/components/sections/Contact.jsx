import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { SectionTitle } from '../ui/SectionTitle';
import { Button } from '../ui/Button';
import { profile } from '../../data/profile';
import { Mail, Phone, MapPin, Send, Info } from 'lucide-react';
import { Github, Linkedin } from '../ui/Icons';

export const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null); // 'success' | 'error' | null

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
    // Clear error when typing
    if (errors[name]) {
      setErrors({
        ...errors,
        [name]: ''
      });
    }
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Invalid email address';
    }
    if (!formData.message.trim()) newErrors.message = 'Message is required';
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = validateForm();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus(null);

    // Simulate validation verification
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitStatus('success');
      // Reset form
      setFormData({ name: '', email: '', message: '' });
    }, 1000);
  };

  return (
    <section id="contact" className="py-20 bg-zinc-950 border-t border-zinc-900 grid-bg">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle 
          title="Contact" 
          subtitle="Get in touch to discuss potential entry-level roles or software projects." 
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Direct Info */}
          <div className="lg:col-span-5 space-y-6">
            <h3 className="text-lg font-semibold text-zinc-200 mb-4">
              Contact Information
            </h3>
            
            <div className="space-y-4">
              {/* Location (always available) */}
              <div className="flex items-center gap-4 p-4 rounded-xl border border-zinc-900 bg-zinc-900/10">
                <div className="p-2.5 rounded-lg bg-zinc-900 border border-zinc-800 text-blue-500">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] font-mono text-zinc-500 uppercase block">Location</span>
                  <span className="text-sm font-medium text-zinc-200">{profile.location}</span>
                </div>
              </div>

              {/* Email (Conditional / Placeholder) */}
              <div className="flex items-center gap-4 p-4 rounded-xl border border-zinc-900 bg-zinc-900/10">
                <div className="p-2.5 rounded-lg bg-zinc-900 border border-zinc-800 text-indigo-500">
                  <Mail className="w-5 h-5" />
                </div>
                <div className="flex-1 min-w-0">
                  <span className="text-[10px] font-mono text-zinc-500 uppercase block">Email</span>
                  {profile.email ? (
                    <a href={`mailto:${profile.email}`} className="text-sm font-medium text-zinc-200 hover:text-blue-500 transition-colors break-words">
                      {profile.email}
                    </a>
                  ) : (
                    <span className="text-sm text-zinc-500 italic">Email Link Coming Soon</span>
                  )}
                </div>
              </div>

              {/* Phone (Conditional / Placeholder) */}
              <div className="flex items-center gap-4 p-4 rounded-xl border border-zinc-900 bg-zinc-900/10">
                <div className="p-2.5 rounded-lg bg-zinc-900 border border-zinc-800 text-emerald-500">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] font-mono text-zinc-500 uppercase block">Phone</span>
                  {profile.phone ? (
                    <a href={`tel:${profile.phone}`} className="text-sm font-medium text-zinc-200 hover:text-blue-500 transition-colors">
                      {profile.phone}
                    </a>
                  ) : (
                    <span className="text-sm text-zinc-500 italic">Phone Link Coming Soon</span>
                  )}
                </div>
              </div>
            </div>

            {/* Socials Connection */}
            <div className="pt-4 space-y-3">
              <h4 className="text-xs font-mono text-zinc-500 uppercase tracking-wider">
                Social Networks
              </h4>
              <div className="flex items-center gap-3">
                {profile.github ? (
                  <a
                    href={profile.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 rounded-lg border border-zinc-900 bg-zinc-900/20 text-zinc-400 hover:text-zinc-100 hover:border-zinc-800 transition-all duration-200 flex items-center gap-2 text-xs"
                  >
                    <Github className="w-4 h-4" />
                    GitHub
                  </a>
                ) : (
                  <span className="p-3 rounded-lg border border-zinc-900 bg-zinc-900/5 text-zinc-600 cursor-not-allowed opacity-50 flex items-center gap-2 text-xs">
                    <Github className="w-4 h-4" />
                    GitHub
                  </span>
                )}

                {profile.linkedin ? (
                  <a
                    href={profile.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 rounded-lg border border-zinc-900 bg-zinc-900/20 text-zinc-400 hover:text-zinc-100 hover:border-zinc-800 transition-all duration-200 flex items-center gap-2 text-xs"
                  >
                    <Linkedin className="w-4 h-4" />
                    LinkedIn
                  </a>
                ) : (
                  <span className="p-3 rounded-lg border border-zinc-900 bg-zinc-900/5 text-zinc-600 cursor-not-allowed opacity-50 flex items-center gap-2 text-xs">
                    <Linkedin className="w-4 h-4" />
                    LinkedIn
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-7 p-6 md:p-8 rounded-2xl border border-zinc-900 bg-zinc-900/10 hover:border-zinc-800 transition-all duration-300">
            <h3 className="text-lg font-semibold text-zinc-200 mb-6">
              Send Message
            </h3>

            <form onSubmit={handleSubmit} className="space-y-4" noValidate>
              {/* Name Field */}
              <div>
                <label htmlFor="name" className="text-xs font-mono text-zinc-400 block mb-1">
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  className={`w-full px-4 py-2.5 rounded-lg border bg-zinc-950/60 text-zinc-200 text-sm focus:outline-none focus:border-blue-500 transition-colors ${
                    errors.name ? 'border-red-500/50' : 'border-zinc-850'
                  }`}
                  placeholder="Your Name"
                />
                {errors.name && (
                  <span className="text-[11px] text-red-400 block mt-1 font-mono">{errors.name}</span>
                )}
              </div>

              {/* Email Field */}
              <div>
                <label htmlFor="email" className="text-xs font-mono text-zinc-400 block mb-1">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  className={`w-full px-4 py-2.5 rounded-lg border bg-zinc-950/60 text-zinc-200 text-sm focus:outline-none focus:border-blue-500 transition-colors ${
                    errors.email ? 'border-red-500/50' : 'border-zinc-850'
                  }`}
                  placeholder="your.email@example.com"
                />
                {errors.email && (
                  <span className="text-[11px] text-red-400 block mt-1 font-mono">{errors.email}</span>
                )}
              </div>

              {/* Message Field */}
              <div>
                <label htmlFor="message" className="text-xs font-mono text-zinc-400 block mb-1">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows="4"
                  value={formData.message}
                  onChange={handleInputChange}
                  className={`w-full px-4 py-2.5 rounded-lg border bg-zinc-950/60 text-zinc-200 text-sm focus:outline-none focus:border-blue-500 transition-colors resize-none ${
                    errors.message ? 'border-red-500/50' : 'border-zinc-850'
                  }`}
                  placeholder="Tell me about your opportunity..."
                />
                {errors.message && (
                  <span className="text-[11px] text-red-400 block mt-1 font-mono">{errors.message}</span>
                )}
              </div>

              {/* Submit Button */}
              <Button
                type="submit"
                variant="primary"
                className="w-full flex items-center justify-center gap-2"
                disabled={isSubmitting}
              >
                <Send className="w-4 h-4" />
                {isSubmitting ? 'Verifying...' : 'Send Message'}
              </Button>
            </form>

            {/* Submit Response Container */}
            {submitStatus === 'success' && (
              <div className="mt-6 p-4 rounded-lg bg-blue-950/20 border border-blue-900/60 text-xs text-blue-300 space-y-2">
                <div className="flex items-start gap-2">
                  <Info className="w-4 h-4 shrink-0 text-blue-400 mt-0.5" />
                  <div className="space-y-1">
                    <p className="font-semibold text-zinc-200">Validation Successful!</p>
                    <p className="leading-relaxed">
                      Your inputs were verified. Please note: no backend email provider (e.g. EmailJS, Formspree) is configured yet.
                    </p>
                    <p className="leading-relaxed font-semibold">
                      To contact Aditya, please reach out via LinkedIn or email directly (contact details on the left).
                    </p>
                  </div>
                </div>
                {/* Integration Point Code Comment */}
                {/* 
                  INTEGRATION GUIDE FOR THE DEVELOPER:
                  To make this form functional, replace the mock submit behavior in Contact.jsx (handleSubmit) with:
                  
                  import emailjs from '@emailjs/browser';
                  ...
                  emailjs.sendForm('YOUR_SERVICE_ID', 'YOUR_TEMPLATE_ID', e.target, 'YOUR_PUBLIC_KEY')
                    .then(() => setSubmitStatus('success'))
                    .catch(() => setSubmitStatus('error'));
                */}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
