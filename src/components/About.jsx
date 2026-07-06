import React, { useEffect, useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Mail, MapPin, Globe, Calendar, CheckCircle } from 'lucide-react';

const AnimatedCounter = ({ value, label }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });

  useEffect(() => {
    if (isInView) {
      const end = parseFloat(value);
      if (isNaN(end)) return;

      const duration = 1500; // 1.5 seconds
      const steps = 50;
      const stepTime = duration / steps;
      let currentStep = 0;

      const timer = setInterval(() => {
        currentStep++;
        const progress = currentStep / steps;
        const easedProgress = progress * (2 - progress); // Ease out quad
        const currentCount = easedProgress * end;
        
        setCount(currentCount);

        if (currentStep >= steps) {
          setCount(end);
          clearInterval(timer);
        }
      }, stepTime);

      return () => clearInterval(timer);
    }
  }, [isInView, value]);

  return (
    <div ref={ref} className="p-8 bg-midnight-current rounded-cards border border-ash-gray/20 transition-all duration-300 hover:border-ice-mist/35 flex flex-col justify-center h-auto max-w-xs">
      <span className="text-[44px] md:text-[56px] tracking-tighter font-medium block leading-none mb-2 cgpa-value">
        {count.toFixed(2)}
      </span>
      <span className="text-caption text-fog-veil block font-matter leading-tight">
        {label}
      </span>
    </div>
  );
};

export const About = () => {
  const containerRef = useRef(null);
  const isContainerInView = useInView(containerRef, { once: true, amount: 0.15 });

  const infoDetails = [
    { icon: <MapPin size={16} className="text-[#00827c]" />, label: 'Location', value: 'Mysore, India' },
    { icon: <Mail size={16} className="text-[#00827c]" />, label: 'Email', value: 'fardeenkhann2003@gmail.com' },
    { icon: <Globe size={16} className="text-[#00827c]" />, label: 'GitHub Profile', value: 'github.com/Fardeenkhan17' },
    { icon: <Calendar size={16} className="text-[#00827c]" />, label: 'Practice', value: 'Internship' },
  ];


  return (
    <section 
      id="about" 
      ref={containerRef}
      className="py-24 max-w-[1200px] mx-auto px-6"
    >
      {/* Section Header */}
      <div className="mb-16">
        <div className="flex items-center gap-3 mb-4">
          <span className="w-1.5 h-1.5 rounded-full bg-[#00827c]" />
          <span className="text-eyebrow text-fog-veil uppercase tracking-[2.4px]">
            Explore
          </span>
        </div>
        
        <h2 className="text-heading-lg text-snow-sheet font-matter max-w-2xl leading-tight">
          About
        </h2>
      </div>

      {/* Grid Content Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        
        <div className="lg:col-span-8 flex flex-col h-full">
          <div className="bg-midnight-current rounded-cards p-10 border border-ash-gray/20 h-full flex flex-col justify-center">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
              {/* Left Column: Portrait Image */}
              <div className="rounded-md overflow-hidden bg-[#040807] min-h-[320px] md:min-h-[400px]">
                <img 
                  src="/profile.jpg" 
                  alt="Mohammed Fardeen Khan" 
                  className="w-full h-full object-cover object-top"
                />
              </div>

              {/* Right Column: Paragraph details */}
              <div className="flex flex-col justify-center">
                <h3 className="text-heading-sm text-snow-sheet mb-6">
                  Overview
                </h3>
                <p className="text-body text-fog-veil mb-6 leading-relaxed">
                  I am <strong className="text-snow-sheet font-medium">Mohammed Fardeen Khan</strong>, currently pursuing a Java Full Stack Internship at Pentagon Space while completing my Bachelor's of Engineering in Computer Science. Passionate about software development and gaining practical experience through hands-on learning and real-world projects.
                </p>
                <p className="text-body text-fog-veil leading-relaxed">
                  Aspiring to become a <strong className="text-snow-sheet font-medium">Java Full Stack Developer</strong> with a strong foundation in Core Java, HTML, CSS, JavaScript, SQL, React.js, and Manual Testing.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-4 flex flex-col justify-between items-center lg:items-start gap-4 h-full">
          <AnimatedCounter value="8.63" label="ACADEMIC CGPA SCORE IN ENGINEERING" />
          
          {/* Details mini-cards */}
          <div className="grid grid-cols-1 gap-4 w-full max-w-xs">
            {infoDetails.map((info, idx) => (
              <div 
                key={idx} 
                className="flex items-center gap-4 bg-midnight-current p-6 rounded-cards border border-ash-gray/10 hover:border-[#00827c]/25 transition-all duration-300"
              >
                <div className="p-3 bg-tide-pool-teal/20 rounded-md">
                  {info.icon}
                </div>
                <div>
                  <span className="text-eyebrow text-fog-veil/60 block">{info.label}</span>
                  <span className="text-body text-snow-sheet font-medium block mt-0.5">{info.value}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
