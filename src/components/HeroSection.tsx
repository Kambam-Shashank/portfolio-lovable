
import React, { useState, useEffect } from 'react';

const HeroSection = () => {
  const [displayedText, setDisplayedText] = useState('');
  const fullText = 'Full Stack Developer';
  
  useEffect(() => {
    let currentIndex = 0;
    const typingInterval = setInterval(() => {
      if (currentIndex <= fullText.length) {
        setDisplayedText(fullText.slice(0, currentIndex));
        currentIndex++;
      } else {
        clearInterval(typingInterval);
      }
    }, 100);

    return () => clearInterval(typingInterval);
  }, []);

  const scrollToProjects = () => {
    const element = document.getElementById('projects');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden px-4 sm:px-6 lg:px-8">
      {/* Animated background particles */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-electric-purple rounded-full animate-float opacity-60"></div>
        <div className="absolute top-1/3 right-1/4 w-1 h-1 bg-neon-pink rounded-full animate-float opacity-40 animation-delay-1000"></div>
        <div className="absolute bottom-1/4 left-1/3 w-1.5 h-1.5 bg-electric-purple rounded-full animate-float opacity-50 animation-delay-2000"></div>
        <div className="absolute top-1/2 right-1/3 w-2 h-2 bg-neon-pink rounded-full animate-float opacity-30 animation-delay-3000"></div>
      </div>

      <div className="max-w-4xl mx-auto text-center relative z-10">
        <div className="animate-fade-in">
          <h1 className="text-3xl sm:text-4xl md:text-6xl lg:text-7xl font-space-grotesk font-bold mb-4 sm:mb-6">
            Hi, I'm{' '}
            <span className="text-gradient">Shashank</span>
          </h1>
          
          <div className="h-8 sm:h-10 md:h-12 mb-6 sm:mb-8">
            <p className="text-lg sm:text-xl md:text-2xl text-text-light font-inter">
              {displayedText}
              <span className="animate-pulse text-electric-purple">|</span>
            </p>
          </div>
          
          <p className="text-base sm:text-lg md:text-xl text-text-light/80 mb-8 sm:mb-12 max-w-2xl mx-auto leading-relaxed px-4">
            Creating beautiful, functional, and user-centered digital experiences 
            with modern web technologies and thoughtful design.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center px-4">
            <button
              onClick={scrollToProjects}
              className="w-full sm:w-auto px-6 sm:px-8 py-3 sm:py-4 bg-gradient-blue text-white font-semibold rounded-lg 
                       transform transition-all duration-300 hover:scale-105 hover:shadow-lg 
                       hover:shadow-blue-500/25 glow-effect text-sm sm:text-base"
            >
              View My Work
            </button>
            
            <a
              href="#contact"
              className="w-full sm:w-auto px-6 sm:px-8 py-3 sm:py-4 border-2 border-electric-purple text-electric-purple 
                       font-semibold rounded-lg transform transition-all duration-300 
                       hover:bg-electric-purple hover:text-white hover:scale-105 
                       hover:shadow-lg hover:shadow-electric-purple/25 text-sm sm:text-base text-center"
            >
              Get In Touch
            </a>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-4 sm:bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-5 sm:w-6 h-8 sm:h-10 border-2 border-electric-purple/50 rounded-full flex justify-center">
            <div className="w-1 h-2 sm:h-3 bg-electric-purple rounded-full mt-1 sm:mt-2 animate-pulse"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
