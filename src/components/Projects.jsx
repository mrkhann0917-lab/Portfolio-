import React from 'react';
import { ArrowUpRight, ExternalLink } from 'lucide-react';
import { Github } from './Icons';

export const Projects = () => {
  const projectsList = [
    {
      title: 'FitMe — Fabric & Trial Room',
      description: 'An AI-driven fabric estimation suite and virtual try-on room using OpenCV and TensorFlow for body measurement detection, with a responsive React dashboard.',
      image: '/fitme.jpg',
      tech: ['React.js', 'TailwindCSS', 'Flask', 'MongoDB', 'OpenCV', 'TensorFlow'],
      github: 'https://github.com/Fardeenkhan17/FitMe-AI-TrialRoom',
      demo: 'https://fit-me-1wqp.vercel.app/'
    },
    {
      title: 'PetHub — Veterinary System',
      description: 'A full-stack veterinary care management system managing database relations for appointments, users, pets, and roles, secured with Spring Security.',
      image: '/pethub.jpg',
      tech: ['React.js', 'Spring Boot', 'Spring Security', 'MySQL', 'REST APIs'],
      github: 'https://github.com/Fardeenkhan17/PetHub-Management',
      demo: 'https://pethub.fardeen.dev'
    }
  ];

  return (
    <section 
      id="projects" 
      className="py-24 max-w-[1200px] mx-auto px-6 border-t border-ash-gray/25"
    >
      {/* Section Header */}
      <div className="mb-16 flex flex-col md:flex-row md:items-end md:justify-between gap-6">
        <div>
          <div className="flex items-center gap-3 mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-[#00827c]" />
            <span className="text-eyebrow text-fog-veil uppercase tracking-[2.4px]">
              Deployments
            </span>
          </div>
          <h2 className="text-heading-lg text-snow-sheet font-matter max-w-2xl leading-tight">
            Featured Projects & Systems
          </h2>
        </div>
      </div>

      {/* Grid of Projects */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full">
        {projectsList.map((project, index) => (
          <div
            key={index}
            className="group bg-midnight-current rounded-cards border border-ash-gray/20 overflow-hidden flex flex-col justify-between transition-all duration-300 hover:border-ice-mist/35 min-h-[580px] md:min-h-[620px]"
          >
            {/* Top Image block */}
            <div className="relative h-[360px] overflow-hidden bg-white flex items-center justify-center">
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-contain p-6 transform transition-transform duration-700 group-hover:scale-105"
                loading="lazy"
              />
              
              {/* Top-right subtle card link button */}
              <a 
                href={project.demo}
                target="_blank"
                rel="noreferrer"
                className="absolute top-4 right-4 z-20 w-8 h-8 rounded-buttons border border-ice-mist/20 bg-midnight-current/75 backdrop-blur-md flex items-center justify-center text-snow-sheet hover:bg-gradient-aurora hover:text-[#011d1c] transition-all duration-300"
              >
                <ArrowUpRight size={14} />
              </a>
            </div>

            {/* Content area */}
            <div className="p-8 flex flex-col justify-between flex-grow">
              <div>
                <h3 className="text-heading-sm text-snow-sheet mb-3 group-hover:text-gradient-current">
                  {project.title}
                </h3>
                <p className="text-body text-fog-veil mb-6 line-clamp-3 leading-relaxed">
                  {project.description}
                </p>
              </div>

              {/* Action triggers */}
              <div>

                {/* Bottom Action buttons */}
                <div className="flex items-center gap-3">
                  {/* GitHub button (Ghost outline) */}
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-buttons border border-ash-gray/45 bg-transparent hover:border-snow-sheet text-[12px] uppercase font-medium tracking-[1px] text-snow-sheet transition-all duration-200"
                  >
                    <Github size={12} /> Repo
                  </a>
                  
                  {/* Demo button (Teal Pool block) */}
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noreferrer"
                    className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-buttons bg-tide-pool-teal border border-ice-mist/10 hover:border-ice-mist/35 text-[12px] uppercase font-medium tracking-[1px] text-snow-sheet transition-all duration-200"
                  >
                    <ExternalLink size={12} /> Launch
                  </a>
                </div>
              </div>

            </div>

          </div>
        ))}
      </div>
    </section>
  );
};
