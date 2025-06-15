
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
    <section id="about" className="py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-space-grotesk font-bold text-gradient mb-4">
            About Me
          </h2>
          <p className="text-lg sm:text-xl text-text-light/80 max-w-3xl mx-auto px-4">
            Passionate about creating digital experiences that make a difference
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 items-center">
          {/* Profile/Image/Info section - now appears on the left */}
          <div className="animate-slide-in-left order-1">
            <div className="relative">
              <div className="w-64 h-64 sm:w-72 sm:h-72 lg:w-80 lg:h-80 mx-auto lg:mx-0 rounded-2xl bg-jet-black p-1">
                <div className="w-full h-full bg-jet-black rounded-2xl overflow-hidden">
                  <img 
                    src="https://res.cloudinary.com/di7esue4w/image/upload/v1748721348/img2_m1guxo.jpg" 
                    alt="Shashank"
                    className="w-full h-full object-cover rounded-xl"
                  />
                </div>
              </div>
              
              {/* Floating elements */}
              <div className="absolute -top-2 sm:-top-4 -right-2 sm:-right-4 w-6 sm:w-8 h-6 sm:h-8 bg-electric-purple rounded-full animate-float opacity-60"></div>
              <div className="absolute -bottom-2 sm:-bottom-4 -left-2 sm:-left-4 w-4 sm:w-6 h-4 sm:h-6 bg-neon-pink rounded-full animate-float opacity-50"></div>
            </div>
            
            <div className="mt-6 sm:mt-8 text-center lg:text-left px-4 lg:px-0">
              <h3 className="text-xl sm:text-2xl font-space-grotesk font-semibold text-white mb-3 sm:mb-4">
                Shashank
              </h3>
              <p className="text-base sm:text-lg text-text-light/80 leading-relaxed">
                Hi, I'm Shashank — a passionate frontend developer with a love for crafting beautiful, responsive, and interactive web experiences. I specialize in React, Tailwind CSS, and modern web animations. Whether it's building elegant UIs or solving real-world problems with clean code, I aim to deliver work that blends creativity with performance
              </p>
            </div>
          </div>

          {/* Timeline - now appears on the right */}
          <div className="animate-slide-in-right order-2">
            <h3 className="text-xl sm:text-2xl font-space-grotesk font-semibold text-white mb-6 sm:mb-8 text-center lg:text-left">
              My Journey
            </h3>
            
            <div className="relative px-4 lg:px-0">
              {/* Timeline line */}
              <div className="absolute left-6 lg:left-4 top-0 bottom-0 w-0.5 bg-gradient-to-b from-electric-purple to-neon-pink"></div>
              
              {timelineItems.map((item, index) => (
                <div key={index} className="relative mb-6 sm:mb-8 last:mb-0">
                  <div className="flex items-start">
                    <div className="flex-shrink-0 w-6 sm:w-8 h-6 sm:h-8 bg-electric-purple rounded-full flex items-center justify-center z-10 relative">
                      <div className="w-2 sm:w-3 h-2 sm:h-3 bg-white rounded-full"></div>
                    </div>
                    
                    <div className="ml-4 sm:ml-6 card-hover flex-1">
                      <div className="bg-midnight-indigo/50 backdrop-blur-sm border border-electric-purple/20 rounded-lg p-4 sm:p-6">
                        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-2">
                          <h4 className="text-base sm:text-lg font-semibold text-white">{item.title}</h4>
                          <span className="text-sm text-electric-purple font-medium mt-1 sm:mt-0">{item.year}</span>
                        </div>
                        <p className="text-neon-pink font-medium mb-2 text-sm sm:text-base">{item.company}</p>
                        <p className="text-text-light/80 text-sm sm:text-base">{item.description}</p>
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

