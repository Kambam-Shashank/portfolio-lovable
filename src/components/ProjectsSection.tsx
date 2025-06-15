import React from 'react';
import { ExternalLink, Github } from 'lucide-react';

const ProjectsSection = () => {
  const projects = [
    {
      id: 1,
      title: 'Online liquor mart',
      category: 'Frontend Responsive Website',
      description: 'A modern online liquor mart platform offering a wide selection of premium wines, spirits, and beverages with an intuitive shopping experience, detailed product information, and seamless checkout process.',
      technologies: ['HTML', 'CSS', 'JavaScript', 'AI Tools'],
      image: 'https://res.cloudinary.com/di7esue4w/image/upload/v1748881410/Screenshot_2025-06-02_211323_asizbf.png',
      demoUrl: 'https://majestic-sprite-e0c18e.netlify.app/',
      githubUrl: 'https://github.com/Kambam-Shashank/Kick-Starter'
    },
    {
      id: 2,
      title: 'Food Munch',
      category: 'Dynamic Website',
      description: 'A dynamic food delivery website offering seamless ordering experience with interactive menu browsing, real-time order tracking, and responsive design for optimal user experience across all devices.',
      technologies: ['HTML', 'CSS', 'JavaScript'],
      image: 'https://res.cloudinary.com/di7esue4w/image/upload/v1748881520/Screenshot_2025-06-02_212021_smolrg.png',
      demoUrl: 'https://heroic-faloodeh-4fdb83.netlify.app/',
      githubUrl: '#'
    },
    {
      id: 3,
      title: 'LoanWise',
      category: 'Online loan providing website',
      description: 'LoanWise is an innovative loan giving app designed to simplify the borrowing process. Get quick and easy access to financial solutions tailored to your needs, all through a user-friendly platform that streamlines applications.',
      technologies: ['HTML', 'CSS', 'JavaScript', 'React.js', 'AI Tools'],
      image: 'https://res.cloudinary.com/di7esue4w/image/upload/v1748883959/Screenshot_2025-06-02_223534_mvefaq.png',
      demoUrl: 'https://p-6055.lovable.app/',
      githubUrl: '#'
    },
    {
      id: 4,
      title: 'JobbyApp',
      category: 'Jobs search website',
      description: 'JobbyApp is a dynamic platform for discovering your dream job. It seamlessly connects talented individuals with exciting career opportunities, making your job search efficient and effective. Find roles that match your skills and aspirations.',
      technologies: ['HTML', 'CSS', 'JavaScript', 'React.js'],
      image: 'https://res.cloudinary.com/di7esue4w/image/upload/v1748881903/Screenshot_2025-06-02_220130_nxrl7m.png',
      demoUrl: 'https://jobs-search-phi.vercel.app/',
      githubUrl: 'https://github.com/Kambam-Shashank/Jobs-Search'
    },
    {
      id: 5,
      title: 'Hotelier',
      category: 'Rooms Booking App',
      description: 'Hotelier offers a seamless online platform for discovering and booking a wide range of hotel accommodations to suit every traveler\'s needs.',
      technologies: ['HTML', 'CSS'],
      image: 'https://res.cloudinary.com/ddmjgxxon/image/upload/v1749012434/Screenshot_2025-06-04_093515_h3tssu.png',
      demoUrl: 'https://shashank1234.niat.tech/',
      githubUrl: '#'
    },
    {
      id: 6,
      title: 'HealthTracker Pro',
      category: 'Health & Fitness App',
      description: 'A modern health tracking application that monitors daily activities, nutrition, sleep patterns, and wellness goals. Includes personalized insights, progress charts, and integration with wearable devices for comprehensive health management.',
      technologies: ['React.js', 'Chart.js', 'CSS3', 'Local Storage API'],
      image: 'https://res.cloudinary.com/di7esue4w/image/upload/v1748884300/health-tracker-screenshot_example.png',
      demoUrl: '#',
      githubUrl: '#'
    }
  ];

  return (
    <section id="projects" className="py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8 bg-jet-black/50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-space-grotesk font-bold text-gradient mb-4">
            Featured Projects
          </h2>
          <p className="text-lg sm:text-xl text-text-light/80 max-w-3xl mx-auto">
            A showcase of my recent work and creative solutions
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-10 sm:gap-12">
          {projects.map((project, index) => {
            const isFoodMunch = project.title === 'Food Munch';
            return (
              <React.Fragment key={project.id}>
                <div
                  className={`
                    group relative bg-midnight-indigo/80 backdrop-blur-sm rounded-2xl overflow-visible
                    transition-transform duration-500 hover:shadow-2xl hover:shadow-electric-purple/40 hover:-translate-y-2 hover:scale-105
                    flex flex-col h-full min-h-[530px] max-h-[620px] mb-12
                    ${isFoodMunch ? 'lg:mb-4' : ''}
                  `}
                  style={{ animationDelay: `${index * 0.2}s` }}
                >
                  {/* Project Image */}
                  <div className="relative w-full aspect-[16/9] bg-midnight-indigo flex items-center justify-center">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover transition-transform duration-500 z-10"
                      onError={() => {
                        console.log('Image failed to load:', project.image);
                      }}
                      style={{ backgroundColor: '#1f1f47' }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-midnight-indigo/40 to-transparent pointer-events-none z-20"></div>
                  </div>
                  {/* Card Content (Title, description, tech) */}
                  <div className="flex flex-col flex-1 px-4 sm:px-6 pt-4 sm:pt-6 pb-2">
                    <div>
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-xs sm:text-sm text-neon-pink font-medium px-2 sm:px-3 py-1 bg-neon-pink/10 rounded-full">
                          {project.category}
                        </span>
                      </div>
                      <h3 className="text-lg sm:text-xl font-space-grotesk font-semibold text-white mb-2 group-hover:text-gradient transition-all duration-300">
                        {project.title}
                      </h3>
                      <p
                        className={`
                          text-text-light/80 mb-3 text-sm sm:text-base transition-all duration-300
                          line-clamp-2
                        `}
                      >
                        {project.description}
                      </p>
                    </div>
                    {/* Technologies */}
                    <div className="flex flex-wrap gap-1 sm:gap-2 mb-4">
                      {project.technologies.map((tech, techIndex) => (
                        <span
                          key={techIndex}
                          className="text-xs px-2 py-1 bg-electric-purple/10 text-electric-purple rounded-md"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                    {/* Button group: Only render here if NOT (Food Munch on large screens) */}
                    <div className={`mt-auto ${isFoodMunch ? 'lg:hidden' : ''}`}>
                      <div className="flex gap-4">
                        <a
                          href={project.demoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex-1 px-3 sm:px-4 py-2 bg-gradient-blue text-white text-center rounded-lg 
                                    transition-all duration-300 hover:scale-105 hover:shadow-lg 
                                    hover:shadow-blue-500/25 flex items-center justify-center gap-2 text-sm sm:text-base min-w-0 font-semibold"
                        >
                          Live Demo
                          <span className="ml-2"><ExternalLink size={16} /></span>
                        </a>
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex-1 px-3 sm:px-4 py-2 border-2 border-electric-purple text-electric-purple
                                    text-center rounded-lg transition-all duration-300 hover:bg-electric-purple 
                                    hover:text-white hover:scale-105 flex items-center justify-center gap-2 text-sm sm:text-base min-w-0 font-semibold border-solid"
                        >
                          GitHub
                          <span className="ml-2"><Github size={16} /></span>
                        </a>
                      </div>
                      <div className="h-2 sm:h-3"></div>
                    </div>
                  </div>
                  {/* Subtle Overlay on hover */}
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
                    <div className="absolute inset-0 bg-gradient-to-r from-electric-purple/5 to-neon-pink/5"></div>
                  </div>
                </div>
                {/* For Food Munch: Button group OUTSIDE card only on lg+ screens */}
                {isFoodMunch && (
                  <div className="hidden lg:flex w-full -mt-2 mb-12">
                    <div className="flex gap-4 w-full">
                      <a
                        href={project.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 px-3 sm:px-4 py-2 bg-gradient-blue text-white text-center rounded-lg 
                                  transition-all duration-300 hover:scale-105 hover:shadow-lg 
                                  hover:shadow-blue-500/25 flex items-center justify-center gap-2 text-sm sm:text-base min-w-0 font-semibold"
                      >
                        Live Demo
                        <span className="ml-2"><ExternalLink size={16} /></span>
                      </a>
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 px-3 sm:px-4 py-2 border-2 border-electric-purple text-electric-purple
                                  text-center rounded-lg transition-all duration-300 hover:bg-electric-purple 
                                  hover:text-white hover:scale-105 flex items-center justify-center gap-2 text-sm sm:text-base min-w-0 font-semibold border-solid"
                      >
                        GitHub
                        <span className="ml-2"><Github size={16} /></span>
                      </a>
                    </div>
                  </div>
                )}
              </React.Fragment>
            );
          })}
        </div>

        <div className="text-center mt-8 sm:mt-12">
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center px-6 sm:px-8 py-3 sm:py-4 border-2 border-electric-purple text-electric-purple 
                     font-semibold rounded-lg transition-all duration-300 hover:bg-electric-purple 
                     hover:text-white hover:scale-105 hover:shadow-lg hover:shadow-electric-purple/25 text-sm sm:text-base"
          >
            View All Projects on GitHub
          </a>
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
