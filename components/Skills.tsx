
import React from 'react';
import RevealOnScroll from './RevealOnScroll';

const Skills = () => {
  // Array of skills to render, making it easy to add/remove skills
  const skills = [
    {
      name: 'HTML5',
      description: 'Solid foundation in semantic structure and accessibility',
      color: 'border-orange-500/30 text-orange-500',
      icon: <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 4l2 16l6 2l6-2l2-16H4z M12 6v6 M12 18v-2" strokeLinecap="round" strokeLinejoin="round"/></svg>
    },
    {
      name: 'CSS3',
      description: 'Proficient with Flexbox, Grid and responsive layouts',
      color: 'border-blue-500/30 text-blue-500',
      icon: <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 4l2 16l6 2l6-2l2-16H4z M9 10h6 M9 14h6" strokeLinecap="round" strokeLinejoin="round"/></svg>
    },
    {
      name: 'JavaScript',
      description: 'Comfortable with ES6+ features and DOM manipulation',
      color: 'border-yellow-500/30 text-yellow-500',
      icon: <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="18" height="18" rx="2" /><path d="M12 8v8 M16 8l-4 4 4 4" strokeLinecap="round" strokeLinejoin="round"/></svg>
    },
    {
      name: 'React',
      description: 'Learning React fundamentals through personal projects',
      color: 'border-cyan-500/30 text-cyan-500',
      icon: <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="3"/><path d="M12 3a9 9 0 0 0-9 9 9 9 0 0 0 9 9 9 9 0 0 0 9-9 9 9 0 0 0-9-9z"/><path d="M12 3v18M3 12h18"/></svg>
    },
    {
      name: 'WordPress',
      description: 'CMS development with WooCommerce & Yoast SEO plugins',
      color: 'border-sky-500/30 text-sky-500',
      icon: <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><path d="M16 8l-4 8-4-8"/></svg>
    },
    {
      name: 'Responsive',
      description: 'Mobile-first design and media queries',
      color: 'border-emerald-500/30 text-emerald-500',
      icon: <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="5" y="3" width="14" height="18" rx="2"/><path d="M12 18h.01"/></svg>
    },
    {
      name: 'Git',
      description: 'Experience with version control in team projects',
      color: 'border-red-500/30 text-red-500',
      icon: <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="18" cy="18" r="3"/><circle cx="6" cy="6" r="3"/><path d="M6 9v7a3 3 0 0 0 3 3h7"/></svg>
    },
    {
      name: 'Tailwind',
      description: 'Utility-first CSS framework enthusiast',
      color: 'border-teal-500/30 text-teal-500',
      icon: <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>
    },
    {
      name: 'Figma',
      description: 'UI/UX design and prototyping skills',
      color: 'border-purple-500/30 text-purple-500',
      icon: <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 5.5A2.5 2.5 0 0 1 7.5 3H12v5H7.5A2.5 2.5 0 0 1 5 5.5z"/><path d="M12 8h4.5a2.5 2.5 0 0 1 0 5H12V8z"/><path d="M5 13a2.5 2.5 0 0 1 2.5-2.5H12v5H7.5A2.5 2.5 0 0 1 5 13z"/><path d="M5 20.5a2.5 2.5 0 0 1 2.5-2.5H12v5H7.5A2.5 2.5 0 0 1 5 20.5z"/></svg>
    },
    {
      name: 'APIs',
      description: 'Experience working with REST APIs and JSON',
      color: 'border-indigo-500/30 text-indigo-500',
      icon: <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 2v20M2 12h20"/><circle cx="12" cy="12" r="4"/></svg>
    },
    {
      name: 'SEO',
      description: 'Search engine optimization best practices',
      color: 'border-lime-500/30 text-lime-500',
      icon: <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
    },
    {
      name: 'TypeScript',
      description: 'Developing type-safe frontend applications',
      color: 'border-blue-600/30 text-blue-600',
      icon: <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 3h18v18H3z"/><path d="M8 7h5v1h-2v7h-1V8H8z"/><path d="M14 12c.5 1 2 1.5 3 1s1-2 0-2.5-2-1-3-2 .5-3 3-2 2 .5 2.5 1.5"/></svg>
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-6 md:px-12">
      <RevealOnScroll>
        <h2 className="text-3xl md:text-5xl font-black text-center mb-4">My Skills</h2>
        <div className="w-20 h-1.5 bg-amber-400 mx-auto mb-16 rounded-full"></div>
      </RevealOnScroll>

      {/* Grid Layout for Skills */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {skills.map((skill, index) => (
          // Stagger animation delay based on index
          <RevealOnScroll key={skill.name} delay={index * 50}>
            <div 
              className={`group relative h-full bg-slate-900/40 backdrop-blur-sm border-2 ${skill.color} p-6 rounded-xl transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-slate-950/50 hover:bg-slate-800/60 overflow-hidden`}
            >
              {/* Subtle gradient background on hover */}
              <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              
              <div className="relative z-10">
                {/* Icon with hover animation */}
                <div className="mb-4 transform group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300">
                  {skill.icon}
                </div>
                <h3 className="text-xl font-bold text-white mb-2 group-hover:text-amber-400 transition-colors">
                  {skill.name}
                </h3>
                <p className="text-slate-400 text-sm leading-relaxed">
                  {skill.description}
                </p>
              </div>

              {/* Decorative corner shape */}
              <div className="absolute top-0 right-0 w-8 h-8 bg-current opacity-5 rounded-bl-3xl"></div>
            </div>
          </RevealOnScroll>
        ))}
      </div>
    </div>
  );
};

export default Skills;
