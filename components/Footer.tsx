
import React from 'react';

const Footer = () => {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="py-12 px-6 md:px-12 border-t border-slate-900 bg-slate-950/50 backdrop-blur-sm relative z-10">
      <div className="max-w-7xl mx-auto flex flex-col items-center">
        
        {/* Copyright Text */}
        <p className="text-slate-500 text-sm mb-6">
          © {currentYear} Alexander Klum - Frontend Web Developer
        </p>
        
        {/* Email Text */}
        <p className="text-slate-500 text-sm">
          alexanderklum@gmail.com
        </p>
      </div>
    </footer>
  );
};

export default Footer;
