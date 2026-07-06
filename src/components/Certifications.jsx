import React from 'react';
import { Award, Trophy, Sparkles } from 'lucide-react';

export const Certifications = () => {
  const achievementsList = [
    {
      title: 'Project Expo Runner-up (2×)',
      description: 'Secured Runner-up positions in two separate college project exhibitions showcasing the FitMe AI-based fabric trial room.',
      metric: 'Exhibition',
      icon: <Trophy size={18} className="text-black dark:text-[#cbfffc]" />
    },
    {
      title: '5+ Hackathons Completed',
      description: 'Competed in over 5 college-level software hackathons, building innovative applications under tight time limits.',
      metric: 'Hackathons',
      icon: <Sparkles size={18} className="text-black dark:text-[#cbfffc]" />
    },
    {
      title: 'Star Performer of the Year',
      description: 'Awarded outstanding communication and leadership recognition for corporate-level teamwork and active debate participation.',
      metric: 'Teamwork',
      icon: <Award size={18} className="text-black dark:text-[#cbfffc]" />
    },
    {
      title: 'Modeling Competition Winner (2×)',
      description: 'Recognized as 2× Winner & 1× Runner-up in regional modeling and runway shows, demonstrating presentation confidence.',
      metric: 'Leadership',
      icon: <Award size={18} className="text-black dark:text-[#cbfffc]" />
    }
  ];

  return (
    <section 
      id="certifications" 
      className="py-24 max-w-[1200px] mx-auto px-6 border-t border-ash-gray/25"
    >
      {/* Section Header */}
      <div className="mb-16">
        <div className="flex items-center gap-3 mb-4">
          <span className="w-1.5 h-1.5 rounded-full bg-[#00827c]" />
          <span className="text-eyebrow text-fog-veil uppercase tracking-[2.4px]">
            Milestones
          </span>
        </div>
        
        <h2 className="text-heading-lg text-snow-sheet font-matter max-w-2xl leading-tight">
          Achievements
        </h2>
      </div>

      {/* Grid of Achievements */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {achievementsList.map((ach, index) => (
          <div 
            key={index}
            className="flex items-start gap-4 p-6 bg-midnight-current rounded-cards border border-ash-gray/10 hover:border-ice-mist/35 transition-all duration-300"
          >
            <div className="p-3 bg-tide-pool-teal/20 rounded-md mt-0.5">
              {ach.icon}
            </div>
            <div className="flex-1">
              <div className="flex justify-between items-start gap-2 mb-2">
                <h3 className="text-body text-snow-sheet font-medium">
                  {ach.title}
                </h3>
                <span className="text-[10px] uppercase font-mono tracking-widest text-[#00827c] bg-[#00827c]/10 border border-[#00827c]/25 px-2 py-0.5 rounded-tags">
                  {ach.metric}
                </span>
              </div>
              <p className="text-body text-fog-veil leading-relaxed">
                {ach.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
