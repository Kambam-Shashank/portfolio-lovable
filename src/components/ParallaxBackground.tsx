
import React, { useEffect, useState } from 'react';

const ParallaxBackground = () => {
  const [scrollY, setScrollY] = useState(0);
  const [mouseX, setMouseX] = useState(0);
  const [mouseY, setMouseY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    const handleMouseMove = (e: MouseEvent) => {
      setMouseX(e.clientX / window.innerWidth);
      setMouseY(e.clientY / window.innerHeight);
    };

    window.addEventListener('scroll', handleScroll);
    window.addEventListener('mousemove', handleMouseMove);
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
      {/* Deep background layer - Slowest */}
      <div 
        className="absolute inset-0"
        style={{ 
          transform: `translateY(${scrollY * 0.05}px) translateX(${mouseX * 10}px)` 
        }}
      >
        <div className="absolute top-10 left-1/4 w-96 h-96 bg-electric-purple/3 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-1/3 w-80 h-80 bg-neon-pink/3 rounded-full blur-3xl animate-pulse animation-delay-2000"></div>
        <div className="absolute top-1/2 left-10 w-64 h-64 bg-gradient-blue opacity-5 rounded-full blur-3xl animate-pulse animation-delay-1000"></div>
      </div>

      {/* Floating geometric shapes - Medium speed */}
      <div 
        className="absolute inset-0"
        style={{ 
          transform: `translateY(${scrollY * 0.15}px) translateX(${mouseX * -20}px) rotate(${scrollY * 0.02}deg)` 
        }}
      >
        <div className="absolute top-32 right-1/4 w-8 h-8 border-2 border-electric-purple/30 rotate-45 animate-spin-slow"></div>
        <div className="absolute top-96 left-1/3 w-12 h-12 border border-neon-pink/20 rotate-45 animate-reverse-spin"></div>
        <div className="absolute bottom-40 right-1/2 w-6 h-6 bg-electric-purple/20 rotate-45 transform hover:scale-110 transition-transform"></div>
        <div className="absolute top-1/3 left-1/4 w-16 h-2 bg-gradient-to-r from-transparent via-electric-purple/30 to-transparent rotate-12 animate-float"></div>
        <div className="absolute bottom-96 left-2/3 w-10 h-10 border-2 border-neon-pink/25 rounded-full animate-bounce-slow"></div>
      </div>

      {/* Interactive mouse-following layer */}
      <div 
        className="absolute inset-0"
        style={{ 
          transform: `translateY(${scrollY * 0.25}px) translateX(${mouseX * 30}px) translateY(${mouseY * 20}px)` 
        }}
      >
        <div className="absolute top-24 left-1/2 w-4 h-4 bg-electric-purple/40 rounded-full animate-float"></div>
        <div className="absolute top-80 right-1/3 w-2 h-2 bg-neon-pink/60 rounded-full animate-float animation-delay-1500"></div>
        <div className="absolute bottom-32 left-1/3 w-3 h-3 bg-electric-purple/50 rounded-full animate-float animation-delay-3000"></div>
        <div className="absolute top-1/2 right-20 w-5 h-5 bg-neon-pink/40 rounded-full animate-float animation-delay-500"></div>
      </div>

      {/* Fast-moving particle layer */}
      <div 
        className="absolute inset-0"
        style={{ 
          transform: `translateY(${scrollY * 0.4}px) translateX(${mouseX * -40}px)` 
        }}
      >
        <div className="absolute top-16 left-20 w-1 h-1 bg-electric-purple/70 rounded-full animate-twinkle"></div>
        <div className="absolute top-48 right-40 w-1.5 h-1.5 bg-neon-pink/80 rounded-full animate-twinkle animation-delay-1000"></div>
        <div className="absolute bottom-24 left-1/2 w-1 h-1 bg-electric-purple/60 rounded-full animate-twinkle animation-delay-2000"></div>
        <div className="absolute top-2/3 right-1/4 w-2 h-2 bg-neon-pink/50 rounded-full animate-twinkle animation-delay-1500"></div>
        <div className="absolute top-1/4 left-3/4 w-1 h-1 bg-electric-purple/80 rounded-full animate-twinkle animation-delay-500"></div>
      </div>

      {/* Dynamic grid lines */}
      <div 
        className="absolute inset-0 opacity-10"
        style={{ 
          transform: `translateY(${scrollY * 0.2}px) skewY(${mouseX * 2}deg)` 
        }}
      >
        <div className="absolute top-40 left-0 w-full h-px bg-gradient-to-r from-transparent via-electric-purple to-transparent animate-pulse"></div>
        <div className="absolute top-96 left-0 w-full h-px bg-gradient-to-r from-transparent via-neon-pink to-transparent animate-pulse animation-delay-1000"></div>
        <div className="absolute bottom-80 left-0 w-full h-px bg-gradient-to-r from-transparent via-electric-purple to-transparent animate-pulse animation-delay-2000"></div>
        <div className="absolute top-0 left-1/4 w-px h-full bg-gradient-to-b from-transparent via-electric-purple/30 to-transparent"></div>
        <div className="absolute top-0 right-1/3 w-px h-full bg-gradient-to-b from-transparent via-neon-pink/30 to-transparent"></div>
      </div>

      {/* Rotating orbital elements */}
      <div 
        className="absolute inset-0"
        style={{ 
          transform: `translateY(${scrollY * 0.1}px) rotate(${scrollY * 0.1}deg)` 
        }}
      >
        <div className="absolute top-1/2 left-1/2 w-32 h-32 border border-electric-purple/20 rounded-full animate-spin-slow transform -translate-x-1/2 -translate-y-1/2">
          <div className="absolute top-0 left-1/2 w-2 h-2 bg-electric-purple/60 rounded-full transform -translate-x-1/2 -translate-y-1/2"></div>
        </div>
        <div className="absolute top-1/3 left-1/3 w-24 h-24 border border-neon-pink/15 rounded-full animate-reverse-spin">
          <div className="absolute bottom-0 right-0 w-1.5 h-1.5 bg-neon-pink/70 rounded-full"></div>
        </div>
      </div>

      {/* Breathing glow orbs */}
      <div 
        className="absolute inset-0"
        style={{ 
          transform: `translateY(${scrollY * 0.08}px) translateX(${mouseY * 15}px)` 
        }}
      >
        <div className="absolute top-72 left-1/5 w-24 h-24 bg-gradient-radial from-electric-purple/15 to-transparent rounded-full animate-breathe"></div>
        <div className="absolute bottom-96 right-1/4 w-20 h-20 bg-gradient-radial from-neon-pink/15 to-transparent rounded-full animate-breathe animation-delay-2000"></div>
        <div className="absolute top-1/4 right-1/5 w-28 h-28 bg-gradient-radial from-electric-purple/10 to-transparent rounded-full animate-breathe animation-delay-1000"></div>
      </div>

      {/* Constellation connecting lines */}
      <div 
        className="absolute inset-0"
        style={{ 
          transform: `translateY(${scrollY * 0.3}px) rotate(${mouseX * 5}deg)` 
        }}
      >
        <svg className="absolute inset-0 w-full h-full" style={{ filter: 'blur(0.5px)' }}>
          <line x1="20%" y1="30%" x2="40%" y2="20%" stroke="url(#gradient1)" strokeWidth="1" opacity="0.3" />
          <line x1="60%" y1="40%" x2="80%" y2="30%" stroke="url(#gradient2)" strokeWidth="1" opacity="0.3" />
          <line x1="30%" y1="70%" x2="50%" y2="80%" stroke="url(#gradient1)" strokeWidth="1" opacity="0.3" />
          <defs>
            <linearGradient id="gradient1" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#6c5ce7" stopOpacity="0.3" />
              <stop offset="100%" stopColor="#fd79a8" stopOpacity="0.1" />
            </linearGradient>
            <linearGradient id="gradient2" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#fd79a8" stopOpacity="0.3" />
              <stop offset="100%" stopColor="#6c5ce7" stopOpacity="0.1" />
            </linearGradient>
          </defs>
        </svg>
      </div>
    </div>
  );
};

export default ParallaxBackground;
