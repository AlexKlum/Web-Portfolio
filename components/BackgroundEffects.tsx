
import React, { useEffect, useRef } from 'react';

// Particle Class to handle particle properties and behaviors
class Particle {
  x: number;
  y: number;
  size: number;
  speedX: number;
  speedY: number;
  opacity: number;
  canvas: HTMLCanvasElement;

  constructor(canvas: HTMLCanvasElement) {
    this.canvas = canvas;
    // Randomize initial position
    this.x = Math.random() * canvas.width;
    this.y = Math.random() * canvas.height;
    // Randomize size and speed
    this.size = Math.random() * 2 + 0.1;
    this.speedX = Math.random() * 0.5 - 0.25;
    this.speedY = Math.random() * 0.5 - 0.25;
    this.opacity = Math.random() * 0.5;
  }

  // Update position based on speed
  update() {
    this.x += this.speedX;
    this.y += this.speedY;

    // Wrap around screen edges (infinite scroll effect)
    if (this.x > this.canvas.width) this.x = 0;
    else if (this.x < 0) this.x = this.canvas.width;

    if (this.y > this.canvas.height) this.y = 0;
    else if (this.y < 0) this.y = this.canvas.height;
  }

  // Draw the particle on the canvas
  draw(ctx: CanvasRenderingContext2D) {
    ctx.fillStyle = `rgba(251, 191, 36, ${this.opacity})`; // Amber color
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fill();
  }
}

const BackgroundEffects = () => {
  // Ref to access the canvas DOM element
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let particles: Particle[] = [];

    // Initialize particles based on screen size
    const init = () => {
      particles = [];
      // Calculate number of particles (fewer on small screens)
      const numberOfParticles = Math.floor((canvas.width * canvas.height) / 15000);
      for (let i = 0; i < numberOfParticles; i++) {
        particles.push(new Particle(canvas));
      }
    };

    // Animation loop
    const animate = () => {
      // Clear previous frame
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Update and draw each particle
      particles.forEach(particle => {
        particle.update();
        particle.draw(ctx);
      });

      // Request next frame
      animationFrameId = requestAnimationFrame(animate);
    };

    // Handle window resize
    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      init();
    };

    // Set up listeners and start animation
    window.addEventListener('resize', handleResize);
    handleResize(); // Initial setup
    animate();

    // Cleanup on unmount
    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden bg-slate-950">
      {/* CSS Animation for breathing lights effect */}
      <style>{`
        @keyframes slow-breathing {
          100%, 60% { opacity: 0.8; }
          99.99% { opacity: 1; }
        }
        .animate-slow-breathing {
          animation: slow-breathing 15s ease-in infinite;
        }
      `}</style>

      {/* Abstract Background Gradients */}
      <div
        className="absolute inset-0 animate-slow-breathing blur-[25px]"
        style={{
          backgroundImage: `
            radial-gradient(circle at 18% 25%, rgba(109, 40, 217, 0.20) 0%, transparent 35%),
            radial-gradient(circle at 85% 85%, rgba(234, 179, 8, 0.20) 2%, transparent 25%)
          `,
          backgroundSize: '100% 100%'
        }}
      ></div>

      {/* Canvas for Particle Effects */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full"
      />

      {/* Dark Overlay for Depth */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-slate-950/80"></div>
    </div>
  );
};

export default BackgroundEffects;
