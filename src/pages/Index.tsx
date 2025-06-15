
import React from 'react';
import Navigation from '@/components/Navigation';
import HeroSection from '@/components/HeroSection';
import AboutSection from '@/components/AboutSection';
import ProjectsSection from '@/components/ProjectsSection';
import SkillsSection from '@/components/SkillsSection';
import ContactSection from '@/components/ContactSection';
import ParallaxBackground from '@/components/ParallaxBackground';

const Index = () => {
  return (
    <div className="min-h-screen bg-gradient-dark relative overflow-x-hidden">
      <ParallaxBackground />
      <div className="relative z-10">
        <Navigation />
        <HeroSection />
        <AboutSection />
        <ProjectsSection />
        <SkillsSection />
        <ContactSection />
        
        {/* Footer */}
        <footer className="py-6 sm:py-8 px-4 sm:px-6 lg:px-8 border-t border-electric-purple/20">
          <div className="max-w-7xl mx-auto text-center">
            <p className="text-text-light/60 text-sm sm:text-base">
              © 2024 Shashank. Built with React, TypeScript & Tailwind CSS
            </p>
          </div>
        </footer>
      </div>
    </div>
  );
};

export default Index;
