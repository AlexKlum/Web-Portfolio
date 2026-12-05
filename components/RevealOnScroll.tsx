
import React, { useEffect, useRef, useState } from 'react';

// Props for customization
interface RevealOnScrollProps {
  children: React.ReactNode;
  direction?: 'up' | 'down' | 'left' | 'right'; // Direction the element slides from
  delay?: number; // Delay in milliseconds
  className?: string; // Extra classes
}

const RevealOnScroll = ({ 
  children, 
  direction = 'up', 
  delay = 0,
  className = ''
}: RevealOnScrollProps) => {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // IntersectionObserver allows us to detect when an element enters the viewport
    const observer = new IntersectionObserver(
      ([entry]) => {
        // If element is visible on screen
        if (entry.isIntersecting) {
          // Add delay if specified, then set visible state
          setTimeout(() => setIsVisible(true), delay);
          // Stop observing once visible (triggers animation only once)
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.1 } // Trigger when 10% of the element is visible
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    // Cleanup observer on component unmount
    return () => observer.disconnect();
  }, [delay]);

  // CSS classes for different starting positions
  const transformClasses = {
    up: 'translate-y-12',
    down: '-translate-y-12',
    left: '-translate-x-12',
    right: 'translate-x-12',
  };

  // If visible, reset transform and opacity. If not, apply offset and hide.
  const baseClass = isVisible 
    ? 'translate-y-0 translate-x-0 opacity-100' 
    : `${transformClasses[direction]} opacity-0`;

  return (
    <div 
      ref={ref}
      className={`transition-all duration-1000 ease-out ${baseClass} ${className}`}
    >
      {children}
    </div>
  );
};

export default RevealOnScroll;
