import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { ParticleSphere } from './ParticleSphere';

export const Hero = () => {
  return (
    <section 
      id="home" 
      className="relative min-h-screen flex items-center justify-center pt-24 pb-16 overflow-hidden bg-abyssal-teal"
    >
      {/* Background Gradient Wash Spotlight */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {/* Radial spotlight of twilight gradient at very low opacity */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-gradient-twilight opacity-[0.06] blur-[120px]" />
        {/* Linear spotlight */}
        <div className="absolute top-[20%] left-0 w-full h-[60%] bg-gradient-current opacity-[0.03] rotate-12 blur-[100px]" />
      </div>

      {/* Particle Sphere Container - Floating behind the text content */}
      <div className="absolute inset-0 z-0 flex items-center justify-center pointer-events-none">
        <div className="w-[220px] h-[220px] sm:w-[440px] sm:h-[440px] lg:w-[660px] lg:h-[660px] rounded-full overflow-hidden opacity-75">
          <ParticleSphere />
        </div>
      </div>

      {/* Hero Content Container */}
      <div className="relative z-10 max-w-[1200px] mx-auto px-6 text-center flex flex-col items-center">
        
        {/* Section Eyebrow */}
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex items-center gap-3 mb-10"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-[#00827c]" />
          <span className="text-[13px] sm:text-[15px] uppercase tracking-[3px] font-medium hero-eyebrow">
            Full Stack Developer
          </span>
        </motion.div>

        {/* Large Display Title */}
        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-[clamp(36px,8.5vw,100px)] font-matter mb-12 w-full tracking-tighter leading-none uppercase select-all hero-name"
        >
          Mohammed Fardeen Khan
        </motion.h1>

        {/* Hero Subhead */}
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="text-body-lg text-fog-veil max-w-xl mb-32 font-matter leading-relaxed"
        >
          Strong foundation in Java, React.js, Spring Boot, REST APIs, and database engineering. Building highly performant, scalable, and responsive web solutions.
        </motion.p>

        {/* Action Buttons */}
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="flex flex-col sm:flex-row items-center gap-10 justify-center"
        >
          {/* Primary CTA (Gradient Action) */}
          <a
            href="/MD_Fardeen_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 px-7 py-[14px] rounded-md bg-gradient-to-r from-[#00827c] to-[#cbfffc] text-[#011d1c] hover:text-[#011d1c] font-matter text-[12px] font-medium tracking-[1.44px] uppercase transition-all duration-300 hover:scale-[1.02] active:scale-95 shadow-lg shadow-[#00827c]/15"
          >
            View Resume
            <div className="w-4 h-4 flex items-center justify-center">
              <ArrowUpRight size={14} className="stroke-[2.5]" />
            </div>
          </a>

          {/* Secondary CTA (Same style as View Resume) */}
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              const el = document.getElementById('contact');
              if (el) el.scrollIntoView({ behavior: 'smooth' });
            }}
            className="flex items-center justify-center gap-2 px-7 py-[14px] rounded-md bg-gradient-to-r from-[#00827c] to-[#cbfffc] text-[#011d1c] hover:text-[#011d1c] font-matter text-[12px] font-medium tracking-[1.44px] uppercase transition-all duration-300 hover:scale-[1.02] active:scale-95 shadow-lg shadow-[#00827c]/15"
          >
            Contact Me
            <div className="w-4 h-4 flex items-center justify-center">
              <ArrowUpRight size={14} className="stroke-[2.5]" />
            </div>
          </a>
        </motion.div>

      </div>
    </section>
  );
};
