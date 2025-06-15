import React from 'react';

const SkillsSection = () => {
  const skillCategories = [
    {
      title: 'Frontend Development',
      skills: [
        { name: 'React/Next.js', level: 95 },
        { name: 'TypeScript', level: 90 },
        { name: 'Vue.js', level: 85 },
        { name: 'CSS/Sass', level: 92 },
      ]
    },
    {
      title: 'Backend & Tools',
      skills: [
        { name: 'Node.js', level: 88 },
        { name: 'Python', level: 82 },
        { name: 'Docker', level: 78 },
        { name: 'AWS', level: 75 },
      ]
    },
    {
      title: 'Design & UX',
      skills: [
        { name: 'Figma', level: 90 },
        { name: 'Adobe XD', level: 85 },
        { name: 'UI/UX Design', level: 88 },
        { name: 'Prototyping', level: 92 },
      ]
    }
  ];

  // Updated technologies list as requested by the user.
  const technologies = [
    'HTML5', 'CSS3', 'Tailwind CSS', 'JavaScript', 'Python', 'C++', 'Node.js', 'SQL', 'Bootstrap'
  ];

  return (
    <section id="skills" className="py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-space-grotesk font-bold text-gradient mb-4">
            Skills & Expertise
          </h2>
          <p className="text-lg sm:text-xl text-text-light/80 max-w-3xl mx-auto">
            Technologies and tools I use to bring ideas to life
          </p>
        </div>

        {/* Skill Progress Bars */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 mb-12 sm:mb-16">
          {skillCategories.map((category, categoryIndex) => (
            <div
              key={categoryIndex}
              className="bg-midnight-indigo/30 backdrop-blur-sm border border-electric-purple/20 
                         rounded-2xl p-4 sm:p-6 card-hover animate-scale-in"
              style={{ animationDelay: `${categoryIndex * 0.2}s` }}
            >
              <h3 className="text-lg sm:text-xl font-space-grotesk font-semibold text-white mb-4 sm:mb-6 text-center">
                {category.title}
              </h3>
              
              <div className="space-y-3 sm:space-y-4">
                {category.skills.map((skill, skillIndex) => (
                  <div key={skillIndex}>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-text-light font-medium text-sm sm:text-base">{skill.name}</span>
                      <span className="text-electric-purple font-semibold text-sm sm:text-base">{skill.level}%</span>
                    </div>
                    
                    <div className="w-full bg-jet-black/50 rounded-full h-2 sm:h-3 overflow-hidden">
                      <div
                        className="h-full bg-gradient-blue rounded-full transition-all duration-1000 ease-out animate-glow"
                        style={{ 
                          width: `${skill.level}%`,
                          animationDelay: `${(categoryIndex * 4 + skillIndex) * 0.3}s`
                        }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Technology Tags */}
        <div className="text-center">
          <h3 className="text-xl sm:text-2xl font-space-grotesk font-semibold text-white mb-6 sm:mb-8">
            Technologies I Work With
          </h3>
          
          <div className="flex flex-wrap justify-center gap-2 sm:gap-3">
            {technologies.map((tech, index) => (
              <span
                key={index}
                className="px-3 sm:px-4 py-2 bg-midnight-indigo/50 border border-electric-purple/20 
                         text-text-light rounded-full transition-all duration-300 
                         hover:bg-electric-purple/20 hover:border-electric-purple 
                         hover:text-electric-purple hover:scale-105 animate-fade-in text-sm sm:text-base"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <span className="inline-block transition-transform duration-700 hover:animate-rotate-360">
                  {tech}
                </span>
              </span>
            ))}
          </div>
        </div>

        {/* Floating Icons Animation */}
        <div className="relative mt-12 sm:mt-16 h-24 sm:h-32 overflow-hidden">
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="relative w-full max-w-4xl">
              {[...Array(6)].map((_, index) => (
                <div
                  key={index}
                  className={`absolute w-8 sm:w-12 h-8 sm:h-12 bg-gradient-purple rounded-full flex items-center 
                             justify-center text-white font-bold animate-float opacity-60 text-xs sm:text-base`}
                  style={{
                    left: `${15 + index * 14}%`,
                    animationDelay: `${index * 0.5}s`,
                    animationDuration: `${3 + index * 0.5}s`
                  }}
                >
                  {'</>'}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
