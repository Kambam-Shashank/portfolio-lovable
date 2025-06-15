
import React, { useEffect, useState } from 'react';

const ParallaxBackground = () => {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
      {/* Layer 1 - Slowest moving shapes */}
      <div 
        className="absolute inset-0"
        style={{ transform: `translateY(${scrollY * 0.1}px)` }}
      >
        <div className="absolute top-20 left-10 w-32 h-32 bg-electric-purple/5 rounded-full blur-xl animate-pulse"></div>
        <div className="absolute top-60 right-20 w-24 h-24 bg-neon-pink/5 rounded-full blur-lg animate-pulse animation-delay-1000"></div>
        <div className="absolute bottom-40 left-1/4 w-40 h-40 bg-gradient-blue opacity-5 rounded-full blur-2xl animate-pulse animation-delay-2000"></div>
      </div>

      {/* Layer 2 - Medium speed geometric shapes */}
      <div 
        className="absolute inset-0"
        style={{ transform: `translateY(${scrollY * 0.3}px)` }}
      >
        <div className="absolute top-32 right-1/3 w-6 h-6 border border-electric-purple/20 rotate-45 animate-spin-slow"></div>
        <div className="absolute top-96 left-1/2 w-8 h-8 border border-neon-pink/20 rotate-45 animate-reverse-spin"></div>
        <div className="absolute bottom-60 right-1/4 w-4 h-4 bg-electric-purple/30 rotate-45"></div>
        <div className="absolute top-1/2 left-20 w-12 h-1 bg-gradient-to-r from-transparent via-electric-purple/20 to-transparent rotate-12"></div>
      </div>

      {/* Layer 3 - Fastest moving particles */}
      <div 
        className="absolute inset-0"
        style={{ transform: `translateY(${scrollY * 0.5}px)` }}
      >
        <div className="absolute top-24 left-1/3 w-2 h-2 bg-electric-purple/40 rounded-full animate-float"></div>
        <div className="absolute top-80 right-1/2 w-1 h-1 bg-neon-pink/60 rounded-full animate-float animation-delay-1500"></div>
        <div className="absolute bottom-32 left-2/3 w-1.5 h-1.5 bg-electric-purple/50 rounded-full animate-float animation-delay-3000"></div>
        <div className="absolute top-1/3 right-10 w-3 h-3 bg-neon-pink/30 rounded-full animate-float animation-delay-500"></div>
      </div>

      {/* Floating grid lines */}
      <div 
        className="absolute inset-0 opacity-10"
        style={{ transform: `translateY(${scrollY * 0.2}px)` }}
      >
        <div className="absolute top-40 left-0 w-full h-px bg-gradient-to-r from-transparent via-electric-purple to-transparent"></div>
        <div className="absolute top-96 left-0 w-full h-px bg-gradient-to-r from-transparent via-neon-pink to-transparent"></div>
        <div className="absolute bottom-80 left-0 w-full h-px bg-gradient-to-r from-transparent via-electric-purple to-transparent"></div>
      </div>

      {/* Animated orbs */}
      <div 
        className="absolute inset-0"
        style={{ transform: `translateY(${scrollY * 0.15}px) rotate(${scrollY * 0.05}deg)` }}
      >
        <div className="absolute top-72 left-1/4 w-20 h-20 bg-gradient-radial from-electric-purple/10 to-transparent rounded-full animate-pulse"></div>
        <div className="absolute bottom-96 right-1/3 w-16 h-16 bg-gradient-radial from-neon-pink/10 to-transparent rounded-full animate-pulse animation-delay-2000"></div>
      </div>
    </div>
  );
};

export default ParallaxBackground;
