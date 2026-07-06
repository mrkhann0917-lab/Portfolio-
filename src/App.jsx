import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUp } from 'lucide-react';
import { ThemeProvider } from './context/ThemeContext';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Skills } from './components/Skills';
import { Projects } from './components/Projects';
import { Timeline } from './components/Timeline';
import { Certifications } from './components/Certifications';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

// Section Scroll Reveal Wrapper
const SectionReveal = ({ children }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 35 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-15%" }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
};

function PortfolioApp() {
  const [isLoading, setIsLoading] = useState(true);
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    // Premium loading effect to load all canvas/asset pieces
    const loadTimer = setTimeout(() => {
      setIsLoading(false);
    }, 1400);

    const handleScroll = () => {
      if (window.scrollY > 400) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => {
      clearTimeout(loadTimer);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <div className="relative min-h-screen selection:bg-[#00827c] selection:text-[#cbfffc]">
      {/* Loading Animation overlay */}
      <AnimatePresence>
        {isLoading && (
          <motion.div 
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="fixed inset-0 z-50 bg-[#012624] flex flex-col items-center justify-center"
          >
            {/* Spinning network nodes beacon */}
            <div className="relative w-16 h-16 flex items-center justify-center">
              {/* Outer track */}
              <div className="absolute inset-0 rounded-full border border-tide-pool-teal/40" />
              
              {/* Rotating glowing arc */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ repeat: Infinity, duration: 1.2, ease: 'linear' }}
                className="absolute inset-0 rounded-full border-t border-r border-[#cbfffc] shadow-[0_0_8px_#cbfffc]"
              />
              
              {/* Center triangle mark */}
              <svg width="24" height="24" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                <polygon points="50,20 20,80 80,80" className="stroke-white stroke-[8] fill-none" />
              </svg>
            </div>
            
            <span className="mt-6 text-eyebrow text-fog-veil tracking-[2.4px] animate-pulse">
              Welcome to Fardeen's Portfolio
            </span>
          </motion.div>
        )}
      </AnimatePresence>

      {!isLoading && (
        <>
          {/* Header */}
          <Navbar />

          {/* Page body content sections */}
          <main>
            <Hero />
            
            <SectionReveal>
              <About />
            </SectionReveal>

            <SectionReveal>
              <Skills />
            </SectionReveal>

            <SectionReveal>
              <Projects />
            </SectionReveal>

            <SectionReveal>
              <Timeline />
            </SectionReveal>

            <SectionReveal>
              <Certifications />
            </SectionReveal>

            <SectionReveal>
              <Contact />
            </SectionReveal>
          </main>

          {/* Footer */}
          <Footer />

          {/* Floating Scroll to Top Beacon */}
          <AnimatePresence>
            {showScrollTop && (
              <motion.button
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                onClick={scrollToTop}
                className="fixed bottom-8 right-8 z-40 w-10 h-10 rounded-buttons bg-tide-pool-teal/80 border border-ice-mist/20 backdrop-blur-sm flex items-center justify-center text-snow-sheet hover:bg-tide-pool-teal hover:border-ice-mist transition-all duration-300 shadow-md shadow-black/30"
                aria-label="Scroll to top"
              >
                <ArrowUp size={16} />
              </motion.button>
            )}
          </AnimatePresence>
        </>
      )}
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <PortfolioApp />
    </ThemeProvider>
  );
}
