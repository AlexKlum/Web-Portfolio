
import React, { useState, useEffect } from 'react';

// Props interface to define what data this component expects
interface NavbarProps {
  scrolled: boolean;
}

const Navbar = ({ scrolled }: NavbarProps) => {
  // State to handle mobile menu visibility
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Navigation links data
  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Contact', href: '#contact' },
  ];

  // Effect to prevent body scrolling when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [isMobileMenuOpen]);

  // Function to handle smooth scrolling to sections
  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault(); // Stop default anchor jump behavior
    const element = document.querySelector(href);
    if (element) {
      setIsMobileMenuOpen(false); // Close mobile menu if open
      element.scrollIntoView({ behavior: 'smooth' }); // Smooth scroll to target
    }
  };

  return (
    <nav 
      // Dynamic classes based on scroll state: adds background and shadow when scrolled
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ease-in-out px-6 md:px-12 py-4 ${
        scrolled || isMobileMenuOpen ? 'bg-slate-950/80 backdrop-blur-md border-b border-slate-800 shadow-xl py-3' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        
        {/* Logo / Brand Name */}
        <a 
          href="#home" 
          onClick={(e) => scrollToSection(e, '#home')}
          className="text-amber-400 font-mono text-xl font-bold tracking-tight hover:opacity-80 transition-opacity z-50 relative"
        >
          Alexander Klum
        </a>

        {/* Desktop Navigation Menu (Hidden on mobile) */}
        <div className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={(e) => scrollToSection(e, link.href)}
              className="text-slate-300 hover:text-white text-sm font-medium transition-colors"
            >
              {link.name}
            </a>
          ))}
          
          <div className="h-4 w-[1px] bg-slate-700 mx-2"></div>
          
          {/* Resume Button with Glow Effect */}
          <a
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="relative overflow-hidden group bg-amber-400 hover:bg-amber-300 text-slate-950 px-5 py-2 rounded-md text-sm font-bold shadow-lg shadow-amber-400/10 active:scale-95 transition-all"
          >
            <span className="relative z-10">Resume</span>
            {/* Hover glow animation */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-0 h-0 bg-[radial-gradient(circle,rgba(255,255,255,0.4)_0%,transparent_70%)] rounded-full group-hover:w-32 group-hover:h-32 transition-all duration-500 ease-out"></div>
          </a>
        </div>

        {/* Mobile Menu Toggle Button (Hamburger) */}
        <button 
          className="md:hidden text-amber-400 focus:outline-none z-50 relative"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Toggle menu"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {isMobileMenuOpen ? (
               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /> // Close icon
            ) : (
               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" /> // Menu icon
            )}
          </svg>
        </button>
      </div>

      {/* Mobile Menu Overlay (Full screen) */}
      <div 
        className={`fixed inset-0 bg-slate-950/95 backdrop-blur-xl transition-all duration-300 md:hidden flex items-center justify-center ${
          isMobileMenuOpen ? 'opacity-100 visible' : 'opacity-0 invisible pointer-events-none'
        }`}
      >
        <div className="flex flex-col items-center space-y-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={(e) => scrollToSection(e, link.href)}
              className="text-2xl font-bold text-slate-300 hover:text-amber-400 transition-colors"
            >
              {link.name}
            </a>
          ))}
          <a
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 px-8 py-3 bg-amber-400 text-slate-950 rounded-full font-bold text-lg hover:bg-amber-300 transition-colors"
          >
            Resume
          </a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
