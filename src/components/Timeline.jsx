import React from 'react';
import { Briefcase, GraduationCap } from 'lucide-react';

export const Timeline = () => {
  const experienceList = [
    {
      role: 'Java Full Stack Intern',
      company: 'Pentagon Space',
      period: 'Feb 2026 — Aug 2026',
      details: [
        'Undergoing specialized training in full-stack web architectures, Java OOP concepts, and SQL.',
        'Learning Core and Advanced Java collections, interfaces, database mapping, and exceptions.',
        'Gaining hands-on exposure building scalable microservice backends and responsive frontend layouts.'
      ]
    }
  ];

  const educationList = [
    {
      degree: 'B.E. in Computer Science & Engineering',
      institution: 'Mysore College of Engineering and Management',
      period: '2022 — 2026',
      details: 'Deep study of OOPs, Database Management Systems, Data Structures, and Computer Networks. CGPA score: 8.63.'
    },
    {
      degree: 'Pre-University College (PCMB)',
      institution: "St. Philomena's P.U. College",
      period: '2020 — 2022',
      details: 'Completed Pre-University science education in Physics, Chemistry, Mathematics, and Biology with a score of 81%.'
    },
    {
      degree: 'Secondary School Education (10th)',
      institution: 'Presentation Public School (CBSE)',
      period: '2009 — 2020',
      details: 'Completed high school education with a final score of 74%.'
    }
  ];

  return (
    <section 
      id="experience" 
      className="py-24 max-w-[1200px] mx-auto px-6 border-t border-ash-gray/25"
    >
      {/* Section Header */}
      <div className="mb-16">
        <div className="flex items-center gap-3 mb-4">
          <span className="w-1.5 h-1.5 rounded-full bg-[#00827c]" />
          <span className="text-eyebrow text-fog-veil uppercase tracking-[2.4px]">
            Qualification
          </span>
        </div>
        
        <h2 className="text-heading-lg text-snow-sheet font-matter max-w-2xl leading-tight">
          Professional Chronology
        </h2>
      </div>

      {/* Dual Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
        
        {/* Left Column: Work Experience */}
        <div>
          <div className="flex items-center gap-3 mb-8">
            <div className="p-2 bg-tide-pool-teal/20 border border-ash-gray/20 rounded-md text-[#003734] dark:text-[#cbfffc]">
              <Briefcase size={16} />
            </div>
            <h3 className="text-heading-sm text-snow-sheet uppercase tracking-[1px] text-[16px]">
              Professional Experience
            </h3>
          </div>

          <div className="relative border-l border-tide-pool-teal/40 pl-6 ml-4 space-y-8">
            {experienceList.map((item, index) => (
              <div key={index} className="relative group">
                {/* Node connector beacon */}
                <div className="absolute -left-[31px] top-1.5 w-4.5 h-4.5 rounded-full bg-midnight-current border-2 border-tide-pool-teal group-hover:border-ice-mist transition-colors duration-200 flex items-center justify-center">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#00827c] group-hover:bg-[#cbfffc]" />
                </div>

                <div className="p-8 bg-midnight-current rounded-cards border border-ash-gray/10 hover:border-[#00827c]/25 transition-all duration-300">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4 gap-2">
                    <div>
                      <h4 className="text-heading-sm text-snow-sheet text-[18px]">
                        {item.role}
                      </h4>
                      <span className="text-body text-[#00827c] font-medium block sm:inline mt-0.5">
                        {item.company}
                      </span>
                    </div>
                    <span className="text-caption text-fog-veil bg-tide-pool-teal/10 border border-ash-gray/20 px-3 py-1 rounded-tags self-start sm:self-center font-mono whitespace-nowrap flex-shrink-0">
                      {item.period}
                    </span>
                  </div>

                  <ul className="space-y-2 list-disc list-outside pl-4 text-body text-fog-veil">
                    {item.details.map((detail, idx) => (
                      <li key={idx} className="leading-relaxed pl-1">{detail}</li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column: Education */}
        <div>
          <div className="flex items-center gap-3 mb-8">
            <div className="p-2 bg-tide-pool-teal/20 border border-ash-gray/20 rounded-md text-[#003734] dark:text-[#cbfffc]">
              <GraduationCap size={16} />
            </div>
            <h3 className="text-heading-sm text-snow-sheet uppercase tracking-[1px] text-[16px]">
              Academic Background
            </h3>
          </div>

          <div className="relative border-l border-tide-pool-teal/40 pl-6 ml-4 space-y-8">
            {educationList.map((item, index) => (
              <div key={index} className="relative group">
                {/* Node connector beacon */}
                <div className="absolute -left-[31px] top-1.5 w-4.5 h-4.5 rounded-full bg-midnight-current border-2 border-tide-pool-teal group-hover:border-ice-mist transition-colors duration-200 flex items-center justify-center">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#00827c] group-hover:bg-[#cbfffc]" />
                </div>

                <div className="p-8 bg-midnight-current rounded-cards border border-ash-gray/10 hover:border-[#00827c]/25 transition-all duration-300">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4 gap-2">
                    <div>
                      <h4 className="text-heading-sm text-snow-sheet text-[18px]">
                        {item.degree}
                      </h4>
                      <span className="text-body text-[#00827c] font-medium block sm:inline mt-0.5">
                        {item.institution}
                      </span>
                    </div>
                    <span className="text-caption text-fog-veil bg-tide-pool-teal/10 border border-ash-gray/20 px-3 py-1 rounded-tags self-start sm:self-center font-mono whitespace-nowrap flex-shrink-0">
                      {item.period}
                    </span>
                  </div>

                  <p className="text-body text-fog-veil leading-relaxed">
                    {item.details}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
