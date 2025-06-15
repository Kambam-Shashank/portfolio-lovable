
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

  const technologies = [
    'JavaScript', 'TypeScript', 'React', 'Vue.js', 'Node.js', 'Python',
    'HTML5', 'CSS3', 'Sass', 'Tailwind CSS', 'MongoDB', 'PostgreSQL',
    'Firebase', 'AWS', 'Docker', 'Git', 'Figma', 'Adobe XD'
  ];

  return (
    <section id="skills" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-space-grotesk font-bold text-gradient mb-4">
            Skills & Expertise
          </h2>
          <p className="text-xl text-text-light/80 max-w-3xl mx-auto">
            Technologies and tools I use to bring ideas to life
          </p>
        </div>

        {/* Skill Progress Bars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {skillCategories.map((category, categoryIndex) => (
            <div
              key={categoryIndex}
              className="bg-midnight-indigo/30 backdrop-blur-sm border border-electric-purple/20 
                         rounded-2xl p-6 card-hover animate-scale-in"
              style={{ animationDelay: `${categoryIndex * 0.2}s` }}
            >
              <h3 className="text-xl font-space-grotesk font-semibold text-white mb-6 text-center">
                {category.title}
              </h3>
              
              <div className="space-y-4">
                {category.skills.map((skill, skillIndex) => (
                  <div key={skillIndex}>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-text-light font-medium">{skill.name}</span>
                      <span className="text-electric-purple font-semibold">{skill.level}%</span>
                    </div>
                    
                    <div className="w-full bg-jet-black/50 rounded-full h-3 overflow-hidden">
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
          <h3 className="text-2xl font-space-grotesk font-semibold text-white mb-8">
            Technologies I Work With
          </h3>
          
          <div className="flex flex-wrap justify-center gap-3">
            {technologies.map((tech, index) => (
              <span
                key={index}
                className="px-4 py-2 bg-midnight-indigo/50 border border-electric-purple/20 
                         text-text-light rounded-full transition-all duration-300 
                         hover:bg-electric-purple/20 hover:border-electric-purple 
                         hover:text-electric-purple hover:scale-105 animate-fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Floating Icons Animation */}
        <div className="relative mt-16 h-32 overflow-hidden">
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="relative w-full max-w-4xl">
              {[...Array(6)].map((_, index) => (
                <div
                  key={index}
                  className={`absolute w-12 h-12 bg-gradient-purple rounded-full flex items-center 
                             justify-center text-white font-bold animate-float opacity-60`}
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
