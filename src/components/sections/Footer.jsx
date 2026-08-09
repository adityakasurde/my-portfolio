import React from 'react';
import { Mail } from 'lucide-react';
import { Github, Linkedin } from '../ui/Icons';
import { profile } from '../../data/profile';

export const Footer = () => {
  const handleScrollToTop = (e) => {
    e.preventDefault();
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <footer className="bg-zinc-950 border-t border-zinc-900/60 py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
        {/* Title Identity */}
        <div>
          <a
            href="#hero"
            onClick={handleScrollToTop}
            className="text-base font-bold text-zinc-200 hover:text-blue-500 transition-colors"
          >
            Aditya Kasurde
          </a>
          <p className="text-xs text-zinc-500 font-mono mt-1">
            {profile.title}
          </p>
        </div>

        {/* Footer Navigation Links */}
        <div className="flex justify-center gap-6 text-xs text-zinc-500">
          <a href="#about" className="hover:text-zinc-300 transition-colors">About</a>
          <a href="#skills" className="hover:text-zinc-300 transition-colors">Skills</a>
          <a href="#projects" className="hover:text-zinc-300 transition-colors">Projects</a>
          <a href="#experience" className="hover:text-zinc-300 transition-colors">Experience</a>
          <a href="#education" className="hover:text-zinc-300 transition-colors">Education</a>
          <a href="#contact" className="hover:text-zinc-300 transition-colors">Contact</a>
        </div>

        {/* Social Links */}
        <div className="flex items-center justify-center gap-4">
          {profile.github && (
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-zinc-500 hover:text-zinc-200 transition-colors"
              aria-label="GitHub"
            >
              <Github className="w-4 h-4" />
            </a>
          )}
          {profile.linkedin && (
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="text-zinc-500 hover:text-zinc-200 transition-colors"
              aria-label="LinkedIn"
            >
              <Linkedin className="w-4 h-4" />
            </a>
          )}
          {profile.email && (
            <a
              href={`mailto:${profile.email}`}
              className="text-zinc-500 hover:text-zinc-200 transition-colors"
              aria-label="Email"
            >
              <Mail className="w-4 h-4" />
            </a>
          )}
        </div>

        {/* Copyright notice */}
        <p className="text-[10px] font-mono text-zinc-600">
          &copy; {new Date().getFullYear()} {profile.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
};
