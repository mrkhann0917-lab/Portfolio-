import React, { useState, useEffect } from 'react';
import { useTheme } from '../context/ThemeContext';
import { useActiveSection } from '../hooks/useActiveSection';
import { Sun, Moon, Menu, X, ArrowUpRight } from 'lucide-react';

export const Navbar = () => {
  const { isDark, toggleTheme } = useTheme();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const sectionIds = ['home', 'about', 'skills', 'projects', 'experience', 'certifications', 'contact'];
  const activeSection = useActiveSection(sectionIds);

  const navLinks = [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Skills', href: '#skills' },
    { label: 'Projects', href: '#projects' },
    { label: 'Qualification', href: '#experience' },
    { label: 'Achievements', href: '#certifications' },
    { label: 'Contact', href: '#contact' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (e, href) => {
    e.preventDefault();
    setIsOpen(false);
    const targetElement = document.querySelector(href);
    if (targetElement) {
      const offset = 80; // height of navbar + margin
      const elementPosition = targetElement.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
      scrolled 
        ? 'bg-abyssal-teal/85 backdrop-blur-md border-b border-ash-gray/20 py-4' 
        : 'bg-transparent py-6'
    }`}>
      <div className="max-w-[1200px] mx-auto px-6 flex items-center justify-between">
        
        {/* Logo (Removed Auros icon/text as requested, keeping spacer for alignment) */}
        <div className="w-10 lg:w-24 h-6" />

        {/* Desktop Navigation Links */}
        <div className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => {
            const isActive = activeSection === link.href.slice(1);
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                className={`text-[12px] uppercase font-medium tracking-[1.44px] transition-colors duration-200 relative py-1 ${
                  isActive 
                    ? 'text-snow-sheet' 
                    : 'text-fog-veil hover:text-snow-sheet'
                }`}
              >
                {link.label}
                {isActive && (
                  <span className="absolute bottom-0 left-0 w-full h-[1.5px] bg-gradient-to-r from-[#00827c] to-[#cbfffc]" />
                )}
              </a>
            );
          })}
        </div>

        {/* Desktop CTAs (Theme toggle & Ghost CTA) */}
        <div className="hidden lg:flex items-center gap-4">
          {/* Light/Dark Toggle */}
          <button
            onClick={toggleTheme}
            className="p-2 text-fog-veil hover:text-snow-sheet transition-colors duration-200 rounded-md border border-ash-gray/35 bg-tide-pool-teal/10 hover:bg-tide-pool-teal/20"
            aria-label="Toggle Theme"
          >
            {isDark ? <Sun size={16} /> : <Moon size={16} />}
          </button>

        </div>

        {/* Mobile Action Controls */}
        <div className="flex lg:hidden items-center gap-3">
          {/* Theme Toggle for mobile */}
          <button
            onClick={toggleTheme}
            className="p-2 text-fog-veil hover:text-snow-sheet transition-colors duration-200 rounded-md border border-ash-gray/30 bg-tide-pool-teal/10"
            aria-label="Toggle Theme"
          >
            {isDark ? <Sun size={16} /> : <Moon size={16} />}
          </button>

          {/* Hamburger Menu Toggle */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="p-2 text-fog-veil hover:text-snow-sheet transition-colors duration-200 rounded-md border border-ash-gray/30 bg-tide-pool-teal/10"
            aria-label="Toggle Menu"
          >
            {isOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

      </div>

      {/* Mobile Drawer menu */}
      <div className={`fixed inset-y-0 right-0 w-72 bg-midnight-current border-l border-ash-gray/30 z-40 transform transition-transform duration-300 ease-in-out lg:hidden flex flex-col p-8 pt-24 ${
        isOpen ? 'translate-x-0' : 'translate-x-full'
      }`}>
        <div className="flex flex-col gap-6">
          {navLinks.map((link) => {
            const isActive = activeSection === link.href.slice(1);
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                className={`text-[13px] uppercase font-medium tracking-[1.44px] border-b border-ash-gray/10 pb-2 block transition-colors duration-200 ${
                  isActive 
                    ? 'text-snow-sheet font-semibold' 
                    : 'text-fog-veil hover:text-snow-sheet'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </div>


      </div>

      {/* Mobile Drawer Overlay */}
      {isOpen && (
        <div 
          onClick={() => setIsOpen(false)}
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-30 lg:hidden"
        />
      )}
    </nav>
  );
};
