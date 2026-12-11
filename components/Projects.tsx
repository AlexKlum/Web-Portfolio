
import React from 'react';
import RevealOnScroll from './RevealOnScroll';

const Projects = () => {
  // Project data array
  const projects = [
    {
      title: "Local Lumber Project",
      description: "Built for my fathers local wood supply company. \n\nI designed and developed a new website for his company, with a focus on showcasing their products and services. The site is built with a modern design and is fully responsive. \n\nThe site is not live yet, but you can view the code on my GitHub via the link above.",
      image: "https://picsum.photos/seed/shop/800/500",
      tags: ["React", "TypeScript", "Tailwind", "Vite"],
      link: "https://github.com/AlexKlum/Mellby-Ved",
    },
    {
      title: "Internship Webshop Project",
      description: "Designed and developed during my internship at Litt Reklambyrå. \n\nI was tasked with updating a webshop for one of their customers. I was responsible for designing a new design and layout based on their current one, then updating all pages & sub-pages based on my designs. \n\nYou can view the site live at the link above.",
      image: "https://picsum.photos/seed/weather/800/500",
      tags: ["Figma", "Wordpress", "WooCommerce"],
      link: "https://kalenderspecialisten.se/",
    },
    {
      title: "Web Portfolio Project",
      description: "My personal web portfolio, built with React and TypeScript. \n\nIt showcases my skills and projects in a clean, responsive, and user-friendly interface with animated background elements. \n\nIt's the site you are currently viewing, and you can view the code on my GitHub via the link above.",
      image: "https://picsum.photos/seed/task/800/500",
      tags: ["React", "TypeScript", "Tailwind", "Vite"],
      link: "https://github.com/AlexKlum/Web-Portfolio",
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-6 md:px-12">
      <RevealOnScroll>
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-black mb-4">My Projects</h2>
          <div className="w-20 h-1.5 bg-amber-400 mx-auto rounded-full"></div>
        </div>
      </RevealOnScroll>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((project, index) => (
          <RevealOnScroll key={project.title} delay={index * 150}>
            {/* Project Card */}
            <div className="group bg-slate-900/50 border border-slate-800 rounded-2xl overflow-hidden hover:border-amber-400/50 transition-all duration-500 flex flex-col h-full shadow-lg hover:shadow-2xl hover:shadow-amber-400/5">

              {/* Image Container with Overlay */}
              <div className="relative overflow-hidden aspect-video">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />

                {/* Hover Overlay with Buttons */}
                <div className="absolute inset-0 bg-slate-950/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
                  <div className="flex space-x-4 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                    <a href={project.link} className="p-3 bg-amber-400 text-slate-950 rounded-full hover:scale-110 transition-transform" title="View Site/Code">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" /></svg>
                    </a>
                  </div>
                </div>
              </div>

              {/* Card Content */}
              <div className="p-8 flex flex-col flex-grow">
                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map(tag => (
                    <span key={tag} className="px-2 py-0.5 bg-slate-800 text-slate-400 text-[10px] font-mono uppercase tracking-widest rounded-md border border-slate-700">
                      {tag}
                    </span>
                  ))}
                </div>

                <h3 className="text-xl font-bold text-white mb-3 group-hover:text-amber-400 transition-colors">
                  {project.title}
                </h3>

                <p className="text-slate-400 text-sm leading-relaxed mb-6 flex-grow whitespace-pre-line">
                  {project.description}
                </p>
              </div>
            </div>
          </RevealOnScroll>
        ))}
      </div>
    </div>
  );
};

export default Projects;
