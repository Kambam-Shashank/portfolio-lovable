

import React from 'react';

const AboutSection = () => {
  const timelineItems = [
    {
      year: '2023',
      title: 'Frontend Developer',
      company: '',
      description: 'Built responsive web applications from concept to deployment, focusing on performance and user experience.'
    },
    {
      year: '2028',
      title: 'Computer Science UnderGraduate',
      company: 'Nxtwave Institution of Advanced Technology',
      description: 'Graduated with honors, specializing in web technologies and human-computer interaction.'
    }
  ];

  return (
    <section id="about" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-space-grotesk font-bold text-gradient mb-4">
            About Me
          </h2>
          <p className="text-xl text-text-light/80 max-w-3xl mx-auto">
            Passionate about creating digital experiences that make a difference
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Profile Image and Info */}
          <div className="animate-slide-in-left">
            <div className="relative">
              <div className="w-80 h-80 mx-auto lg:mx-0 rounded-2xl bg-jet-black p-1">
                <div className="w-full h-full bg-jet-black rounded-2xl overflow-hidden">
                  <img 
                    src="https://res.cloudinary.com/di7esue4w/image/upload/v1748721348/img2_m1guxo.jpg" 
                    alt="Shashank"
                    className="w-full h-full object-cover rounded-xl"
                  />
                </div>
              </div>
              
              {/* Floating elements */}
              <div className="absolute -top-4 -right-4 w-8 h-8 bg-electric-purple rounded-full animate-float opacity-60"></div>
              <div className="absolute -bottom-4 -left-4 w-6 h-6 bg-neon-pink rounded-full animate-float opacity-50"></div>
            </div>
            
            <div className="mt-8 text-center lg:text-left">
              <h3 className="text-2xl font-space-grotesk font-semibold text-white mb-4">
                Shashank
              </h3>
              <p className="text-lg text-text-light/80 leading-relaxed">
                Hi, I'm Shashank — a passionate frontend developer with a love for crafting beautiful, responsive, and interactive web experiences. I specialize in React, Tailwind CSS, and modern web animations. Whether it's building elegant UIs or solving real-world problems with clean code, I aim to deliver work that blends creativity with performance
              </p>
            </div>
          </div>

          {/* Timeline */}
          <div className="animate-slide-in-right">
            <h3 className="text-2xl font-space-grotesk font-semibold text-white mb-8">
              My Journey
            </h3>
            
            <div className="relative">
              {/* Timeline line */}
              <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-gradient-to-b from-electric-purple to-neon-pink"></div>
              
              {timelineItems.map((item, index) => (
                <div key={index} className="relative mb-8 last:mb-0">
                  <div className="flex items-start">
                    <div className="flex-shrink-0 w-8 h-8 bg-electric-purple rounded-full flex items-center justify-center z-10 relative">
                      <div className="w-3 h-3 bg-white rounded-full"></div>
                    </div>
                    
                    <div className="ml-6 card-hover">
                      <div className="bg-midnight-indigo/50 backdrop-blur-sm border border-electric-purple/20 rounded-lg p-6">
                        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-2">
                          <h4 className="text-lg font-semibold text-white">{item.title}</h4>
                          <span className="text-sm text-electric-purple font-medium">{item.year}</span>
                        </div>
                        <p className="text-neon-pink font-medium mb-2">{item.company}</p>
                        <p className="text-text-light/80">{item.description}</p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;

