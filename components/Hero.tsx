
import React from 'react';
import RevealOnScroll from './RevealOnScroll';

const Hero = () => {
  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-6 md:px-12 w-full pt-20 flex flex-col items-center text-center">

      {/* Text Content */}
      <RevealOnScroll direction="up">
        <div className="flex flex-col md:flex-row items-center justify-center gap-10">
          <div className="w-48 h-48 md:w-64 md:h-64 shrink-0 overflow-hidden rounded-full border-4 border-amber-400 shadow-lg shadow-amber-400/20">
            <img
              src="/profilePicture.png"
              alt="Portrait of Alex"
              className="w-full h-full object-cover scale-[2.25] -translate-x-12"
            />
          </div>

          <div className="flex flex-col items-center md:items-start text-center md:text-left">
            <h1 className="text-5xl md:text-7xl font-black text-amber-400 mb-2 leading-[1.1]">
              Hi, I'm Alex
            </h1>
            <h2 className="text-2xl md:text-3xl font-mono text-amber-400/90 mb-8 tracking-wide">
              Frontend Web Developer
            </h2>

            <p className="text-slate-400 text-lg md:text-xl max-w-2xl mb-10 leading-relaxed font-light">
              I’m a junior frontend developer who enjoys turning ideas into clear, responsive web experiences. I completed a web development program at IT-Högskolan in Stockholm and have gained hands-on experience through an internship and personal projects. I enjoy collaborating on group projects and look forward to contributing to a team while continuing to grow.
            </p>
            {/* Buttons */}
            <div className="flex flex-wrap justify-center gap-4 mb-10">

              {/* Projects Button */}
              <a
                href="#projects"
                onClick={(e) => scrollToSection(e, '#projects')}
                className="relative overflow-hidden group px-8 py-3 bg-indigo-600 hover:bg-indigo-500 text-white rounded-md font-bold transition-all shadow-xl shadow-indigo-600/20 active:scale-95"
              >
                <span className="relative z-10">View My Work</span>
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-0 h-0 bg-[radial-gradient(circle,rgba(255,255,255,0.3)_0%,transparent_70%)] rounded-full group-hover:w-64 group-hover:h-64 transition-all duration-500 ease-out"></div>
              </a>

              {/* Contact Button */}
              <a
                href="#contact"
                onClick={(e) => scrollToSection(e, '#contact')}
                className="relative overflow-hidden group px-8 py-3 bg-slate-900 border border-slate-700 hover:bg-slate-800 text-white rounded-md font-bold transition-all active:scale-95"
              >
                <span className="relative z-10">Say Hello</span>
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-0 h-0 bg-[radial-gradient(circle,rgba(255,255,255,0.15)_0%,transparent_70%)] rounded-full group-hover:w-64 group-hover:h-64 transition-all duration-500 ease-out"></div>
              </a>

              {/* View Resume Button */}
              <a
                href="/resume.pdf"
                className="relative overflow-hidden group px-8 py-3 bg-amber-400 hover:bg-amber-300 text-slate-950 rounded-md font-bold transition-all shadow-xl shadow-amber-400/20 active:scale-95"
              >
                <span className="relative z-10">View Resume</span>
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-0 h-0 bg-[radial-gradient(circle,rgba(255,255,255,0.4)_0%,transparent_70%)] rounded-full group-hover:w-64 group-hover:h-64 transition-all duration-500 ease-out"></div>
              </a>
            </div>

            {/* Status Indicator */}
            <div className="flex flex-col md:flex-row items-center space-y-4 md:space-y-0 md:space-x-6 text-sm font-mono">
              <div className="flex items-center space-x-2">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
                <span className="text-emerald-500">Open to new opportunities</span>
              </div>
              <span className="hidden md:inline text-slate-600">•</span>
              <span className="text-slate-400">Based in Stockholm</span>
            </div>
          </div>
        </div>
      </RevealOnScroll >
    </div >
  );
};

export default Hero;
