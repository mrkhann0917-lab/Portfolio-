import React from 'react';
import { ArrowUp } from 'lucide-react';

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Skills', href: '#skills' },
    { label: 'Projects', href: '#projects' },
    { label: 'Qualification', href: '#experience' },
    { label: 'Achievements', href: '#certifications' },
    { label: 'Contact', href: '#contact' },
  ];

  const handleScrollToTop = (e) => {
    e.preventDefault();
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  const handleLinkClick = (e, href) => {
    e.preventDefault();
    const targetElement = document.querySelector(href);
    if (targetElement) {
      const offset = 80;
      const elementPosition = targetElement.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <footer className="w-full bg-midnight-current border-t border-ash-gray/25 py-12">
      <div className="max-w-[1200px] mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
        
        {/* Left Side: Copyright */}
        <div className="text-center md:text-left">
          <span className="text-[12px] font-mono tracking-widest text-[#00827c] block uppercase mb-1">Terminal</span>
          <span className="text-caption text-fog-veil/50">
            © {currentYear} Mohammed Fardeen Khan. All rights reserved. Precision Shipped.
          </span>
        </div>

        {/* Center: Quick Links */}
        <div className="flex flex-wrap items-center justify-center gap-6">
          {quickLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => handleLinkClick(e, link.href)}
              className="text-caption text-fog-veil hover:text-snow-sheet uppercase tracking-[1px] transition-colors duration-200"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Right Side: Back to Top */}
        <div>
          <a
            href="#home"
            onClick={handleScrollToTop}
            className="flex items-center gap-2 text-caption text-[#00827c] hover:text-[#cbfffc] uppercase tracking-[1.44px] group transition-colors duration-200"
          >
            Back to Top
            <div className="w-6 h-6 rounded-[6px] border border-ash-gray/45 flex items-center justify-center text-fog-veil group-hover:border-ice-mist group-hover:bg-ice-mist/10 transition-all duration-300">
              <ArrowUp size={12} className="transform transition-transform duration-300 group-hover:-translate-y-0.5" />
            </div>
          </a>
        </div>

      </div>
    </footer>
  );
};
