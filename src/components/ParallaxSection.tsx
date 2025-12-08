import React, { useEffect, useRef, useState } from 'react';

interface ParallaxSectionProps {
  backgroundImage: string;
  children: React.ReactNode;
  speed?: number;
  className?: string;
  overlayClassName?: string;
  id?: string;
}

const ParallaxSection: React.FC<ParallaxSectionProps> = ({
  backgroundImage,
  children,
  speed = 0.3,
  className = '',
  overlayClassName = 'bg-black/40',
  id,
}) => {
  const sectionRef = useRef<HTMLElement>(null);
  const [offsetY, setOffsetY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current) return;
      
      const rect = sectionRef.current.getBoundingClientRect();
      const windowHeight = window.innerHeight;
      
      // Check if element is roughly in view
      if (rect.top < windowHeight && rect.bottom > 0) {
         // Calculate a simple parallax offset.
         // We center the effect so that when the element is in the middle of the screen, the offset is roughly 0.
         const scrollCenter = rect.top - (windowHeight / 2) + (rect.height / 2);
         setOffsetY(scrollCenter * speed); 
      }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Initial calculation
    return () => window.removeEventListener('scroll', handleScroll);
  }, [speed]);

  return (
    <section id={id} ref={sectionRef} className={`relative overflow-hidden ${className}`}>
      <div 
        className="absolute inset-0 z-0 pointer-events-none will-change-transform"
        style={{ 
          height: '140%', // Make container taller than section
          top: '-20%',    // Center the overflow vertically
          transform: `translateY(${offsetY}px)` 
        }}
      >
        <img src={backgroundImage} alt="Parallax Background" className="w-full h-full object-cover" />
        <div className={`absolute inset-0 ${overlayClassName}`} />
      </div>
      <div className="relative z-10 h-full">
        {children}
      </div>
    </section>
  );
};

export default ParallaxSection;