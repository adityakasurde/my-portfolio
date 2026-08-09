import React, { useState, useEffect } from 'react';
import { Menu, X, Download } from 'lucide-react';
import { Button } from '../ui/Button';
import { profile } from '../../data/profile';

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  const navLinks = [
    { label: 'About', href: '#about' },
    { label: 'Skills', href: '#skills' },
    { label: 'Projects', href: '#projects' },
    { label: 'Experience', href: '#experience' },
    { label: 'Education', href: '#education' },
    { label: 'Contact', href: '#contact' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      // Background change on scroll
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }

      // Track active section for indicator
      const sections = ['about', 'skills', 'projects', 'experience', 'education', 'contact'];
      const scrollPosition = window.scrollY + 100;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const offsetTop = element.offsetTop;
          const offsetHeight = element.offsetHeight;

          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMenu = () => setIsOpen(!isOpen);

  const handleLinkClick = (e, href) => {
    e.preventDefault();
    setIsOpen(false);
    
    const targetId = href.substring(1);
    const element = document.getElementById(targetId);
    
    if (element) {
      const offsetTop = element.offsetTop - 80; // Offset for navbar height
      window.scrollTo({
        top: offsetTop,
        behavior: 'smooth'
      });
    }
  };

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-zinc-950/80 backdrop-blur-md border-b border-zinc-900 py-3 shadow-lg shadow-black/10'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo / Brand Name */}
          <a
            href="#hero"
            onClick={(e) => handleLinkClick(e, '#hero')}
            className="text-lg font-bold text-zinc-100 hover:text-blue-500 transition-colors tracking-tight font-heading flex items-center gap-2"
          >
            <span className="w-2.5 h-2.5 rounded-full bg-blue-500"></span>
            Aditya Kasurde
          </a>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center gap-6">
            <div className="flex items-center gap-1">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link.href)}
                  className={`text-sm px-3 py-2 rounded-md transition-all duration-200 ${
                    activeSection === link.href.substring(1)
                      ? 'text-blue-500 font-medium'
                      : 'text-zinc-400 hover:text-zinc-100'
                  }`}
                >
                  {link.label}
                </a>
              ))}
            </div>

            {/* Resume Button */}
            {profile.resume ? (
              <Button
                href={profile.resume}
                download
                variant="outline"
                className="flex items-center gap-2 text-xs py-2 px-4 border-zinc-800 hover:border-zinc-700"
              >
                <Download className="w-3.5 h-3.5" />
                Resume
              </Button>
            ) : (
              <Button
                variant="disabledPlaceholder"
                className="flex items-center gap-2 text-xs py-2 px-4"
              >
                <Download className="w-3.5 h-3.5" />
                Resume
              </Button>
            )}
          </div>

          {/* Mobile Menu Toggle Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={toggleMenu}
              className="text-zinc-400 hover:text-zinc-100 focus:outline-none p-1.5 rounded-md hover:bg-zinc-900/50"
              aria-label={isOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={isOpen}
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer menu */}
      {isOpen && (
        <div className="md:hidden bg-zinc-950/95 border-b border-zinc-900 backdrop-blur-md absolute top-full left-0 w-full overflow-hidden shadow-xl animate-in fade-in slide-in-from-top-2 duration-200">
          <div className="px-4 pt-2 pb-6 space-y-2 flex flex-col">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                className={`text-base py-3 px-4 rounded-lg transition-colors ${
                  activeSection === link.href.substring(1)
                    ? 'text-blue-500 bg-blue-500/5 font-medium'
                    : 'text-zinc-400 hover:text-zinc-100 hover:bg-zinc-900/40'
                }`}
              >
                {link.label}
              </a>
            ))}
            
            <div className="pt-4 border-t border-zinc-900 px-4">
              {profile.resume ? (
                <Button
                  href={profile.resume}
                  download
                  variant="primary"
                  className="w-full flex items-center justify-center gap-2"
                >
                  <Download className="w-4 h-4" />
                  Download Resume
                </Button>
              ) : (
                <Button
                  variant="disabledPlaceholder"
                  className="w-full flex items-center justify-center gap-2"
                >
                  <Download className="w-4 h-4" />
                  Download Resume
                </Button>
              )}
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};
