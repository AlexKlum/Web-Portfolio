
import React from 'react';
import RevealOnScroll from './RevealOnScroll';

const Projects = () => {
  // Project data array
  const projects = [
    {
      title: "School E-Commerce Project",
      description: "Built during my studies - features product filtering and basic cart functionality using vanilla JS and modern CSS layouts.",
      image: "https://picsum.photos/seed/shop/800/500",
      tags: ["HTML5", "CSS3", "JavaScript"],
      liveLink: "#",
      codeLink: "#",
    },
    {
      title: "Internship Weather App",
      description: "Developed during my internship - fetches real-time weather data from an external API with geolocation support and dynamic UI updates.",
      image: "https://picsum.photos/seed/weather/800/500",
      tags: ["React", "API", "Tailwind"],
      liveLink: "#",
      codeLink: "#",
    },
    {
      title: "Learning Project: Task Manager",
      description: "My first full CRUD application - tracks tasks using browser local storage with a clean, focus-oriented user interface.",
      image: "https://picsum.photos/seed/task/800/500",
      tags: ["JavaScript", "Local Storage", "UI Design"],
      liveLink: "#",
      codeLink: "#",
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
                    <a href={project.liveLink} className="p-3 bg-amber-400 text-slate-950 rounded-full hover:scale-110 transition-transform" title="View Live Site">
                       <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" /></svg>
                    </a>
                    <a href={project.codeLink} className="p-3 bg-white text-slate-950 rounded-full hover:scale-110 transition-transform" title="View Code">
                       <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.041-1.412-4.041-1.412-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22v3.293c0 .319.192.694.805.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>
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
                
                <p className="text-slate-400 text-sm leading-relaxed mb-6 flex-grow">
                  {project.description}
                </p>
                
                <div className="flex items-center space-x-6">
                  <a href={project.liveLink} className="text-indigo-400 hover:text-indigo-300 text-sm font-bold flex items-center group/link">
                    Live Demo
                    <svg className="w-4 h-4 ml-1 transform group-hover/link:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
                  </a>
                  <a href={project.codeLink} className="text-slate-500 hover:text-white text-sm font-medium transition-colors">
                    View Code
                  </a>
                </div>
              </div>
            </div>
          </RevealOnScroll>
        ))}
      </div>
    </div>
  );
};

export default Projects;
