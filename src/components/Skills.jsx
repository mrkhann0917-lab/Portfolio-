import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const SkillItem = ({ name, percentage, isInView }) => {
  return (
    <div className="mb-6">
      <div className="flex justify-between items-center mb-2">
        <span className="text-body text-snow-sheet font-medium">{name}</span>
        <span className="text-caption text-[#011d1c] dark:text-fog-veil font-mono">{percentage}%</span>
      </div>
      {/* Outer track */}
      <div className="h-[4px] w-full bg-tide-pool-teal/60 rounded-full relative">
        {/* Animated fill */}
        <motion.div
          initial={{ width: 0 }}
          animate={isInView ? { width: `${percentage}%` } : { width: 0 }}
          transition={{ duration: 1.5, ease: 'easeOut' }}
          className="h-full bg-gradient-current rounded-full relative"
        >
          {/* Bioluminescent glow beacon at the leading tip of the bar */}
          <div className="absolute right-0 top-1/2 -translate-y-1/2 w-[8px] h-[8px] rounded-full bg-[#00827c] dark:bg-[#cbfffc] shadow-[0_0_8px_rgba(0,130,124,0.4)] dark:shadow-[0_0_8px_#cbfffc] animate-pulse" />
        </motion.div>
      </div>
    </div>
  );
};

const SkillCategory = ({ title, skills }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  return (
    <div 
      ref={ref}
      className="p-10 bg-midnight-current rounded-cards border border-ash-gray/20 transition-all duration-300 hover:border-ice-mist/35 flex flex-col justify-start h-full"
    >
      <h3 className="text-heading-sm text-snow-sheet mb-8 tracking-tight">
        {title}
      </h3>
      <div>
        {skills.map((skill, index) => (
          <SkillItem 
            key={index} 
            name={skill.name} 
            percentage={skill.percentage} 
            isInView={isInView}
          />
        ))}
      </div>
    </div>
  );
};

export const Skills = () => {
  const categories = [
    {
      title: 'Core Languages',
      skills: [
        { name: 'Java', percentage: 92 },
        { name: 'JavaScript', percentage: 85 },
        { name: 'HTML5 & CSS3', percentage: 94 },
      ]
    },
    {
      title: 'Frameworks & Libraries',
      skills: [
        { name: 'React.js', percentage: 85 },
        { name: 'Spring Boot', percentage: 80 },
        { name: 'Tailwind CSS & Bootstrap', percentage: 88 },
      ]
    },
    {
      title: 'Databases & Storage',
      skills: [
        { name: 'MySQL', percentage: 91 },
        { name: 'MongoDB', percentage: 78 },
      ]
    },
    {
      title: 'Tools & Quality Assurance',
      skills: [
        { name: 'GitHub & Version Control', percentage: 85 },
        { name: 'Manual Testing', percentage: 92 },
        { name: 'Figma & Design', percentage: 78 },
        { name: 'MS Excel', percentage: 82 },
      ]
    }
  ];

  return (
    <section 
      id="skills" 
      className="py-24 max-w-[1200px] mx-auto px-6 border-t border-ash-gray/25"
    >
      {/* Section Header */}
      <div className="mb-16">
        <div className="flex items-center gap-3 mb-4">
          <span className="w-1.5 h-1.5 rounded-full bg-[#00827c]" />
          <span className="text-eyebrow text-fog-veil uppercase tracking-[2.4px]">
            Capabilities
          </span>
        </div>
        
        <h2 className="text-heading-lg text-snow-sheet font-matter max-w-2xl leading-tight">
          Skill Set
        </h2>
      </div>

      {/* Grid of Categories */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {categories.map((cat, index) => (
          <SkillCategory 
            key={index}
            title={cat.title} 
            skills={cat.skills} 
          />
        ))}
      </div>
    </section>
  );
};
