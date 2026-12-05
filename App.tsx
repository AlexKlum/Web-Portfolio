
import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Footer from './components/Footer';
import BackgroundEffects from './components/BackgroundEffects';

const App = () => {
  // State to track if the user has scrolled down
  // We use this to change the navbar styling (e.g., make it transparent or solid)
  const [scrolled, setScrolled] = useState(false);

  // useEffect to handle scroll event listener
  useEffect(() => {
    const handleScroll = () => {
      // If user scrolls down more than 50px, set scrolled to true
      setScrolled(window.scrollY > 50);
    };

    // Add event listener when component mounts
    window.addEventListener('scroll', handleScroll);

    // Clean up event listener when component unmounts (best practice)
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    // Main container with global selection color styles
    <div className="relative min-h-screen selection:bg-amber-400 selection:text-black">
      
      {/* Animated background that stays behind content */}
      <BackgroundEffects />
      
      {/* Navigation bar at the top */}
      <Navbar scrolled={scrolled} />

      {/* Main content area */}
      <main className="relative z-10">
        
        {/* Home / Hero Section */}
        <section id="home" className="min-h-screen flex items-center">
          <Hero />
        </section>

        {/* Skills Section */}
        <section id="skills" className="py-24 md:py-32">
          <Skills />
        </section>

        {/* Projects Section */}
        <section id="projects" className="py-24 md:py-32">
          <Projects />
        </section>

        {/* Contact Section */}
        <section id="contact" className="py-24 md:py-32">
          <Contact />
        </section>
      </main>

      {/* Footer at the bottom */}
      <Footer />
    </div>
  );
};

export default App;
