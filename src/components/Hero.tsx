import React, { useEffect, useState } from 'react';

const Hero: React.FC = () => {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Parallax */}
      <div 
        className="absolute inset-0 z-0 will-change-transform"
        style={{ transform: `translateY(${scrollY * 0.5}px)` }}
      >
        <img 
          src="https://www.sandybeachhospitality.com/wp-content/uploads/2025/09/Spin-Models-9010-scaled.jpg" 
          alt="Sandy Beach Hospitality Lifestyle" 
          className="w-full h-full object-cover"
        />
        {/* Warm Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-ocean-900/50 via-ocean-500/10 to-transparent mix-blend-multiply" />
        <div className="absolute inset-0 bg-black/10" />
      </div>

      {/* Content with slight reverse parallax for depth */}
      <div 
        className="relative z-10 text-center px-4 max-w-5xl mx-auto text-white will-change-transform"
        style={{ transform: `translateY(${scrollY * 0.2}px)` }}
      >
        <h2 className="text-sm md:text-base font-bold uppercase tracking-widest mb-4 text-sand-100 animate-fade-in-up opacity-0" style={{ animationDelay: '0.2s' }}>
          Welcome to Sandy Beach Hospitality
        </h2>
        <h1 className="text-4xl md:text-7xl font-serif font-black mb-6 leading-tight drop-shadow-xl animate-fade-in-up opacity-0" style={{ animationDelay: '0.4s' }}>
          Experience and Comfort <br /> <span className="italic text-ocean-300">Redefined</span>
        </h1>
        <p className="text-lg md:text-2xl font-medium text-sand-50 mb-10 max-w-2xl mx-auto drop-shadow-md animate-fade-in-up opacity-0" style={{ animationDelay: '0.6s' }}>
          Crafted Just for You. Good times. Great Destinations.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-up opacity-0" style={{ animationDelay: '0.8s' }}>
          <a 
            href="#about-us"
            className="px-8 py-4 bg-white text-ocean-900 font-bold rounded-full text-sm hover:bg-sand-100 transition-transform transform hover:scale-105 shadow-lg"
          >
            Explore
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;