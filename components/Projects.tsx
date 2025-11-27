import React, { useState } from 'react';
import { ExternalLink, X, PlayCircle, ClipboardList } from 'lucide-react';
import { RevealOnScroll } from './RevealOnScroll';
import { Project } from '../types';

interface ProjectsProps {
    onViewProject: (projectId: string) => void;
}

const projects: Project[] = [
  {
    id: 1,
    title: "React & Laravel Dashboard",
    description: "A practice dashboard I made to learn how to connect React with a Laravel backend.",
    fullDescription: "I built this project to practice Full Stack development using the TALL/MERN stack concepts. It uses React for the user interface and communicates with a Laravel API. I learned how to fetch data from a database and display it in tables and charts. It features basic data viewing and simple management logic.",
    tags: ["Laravel", "React", "MySQL", "PHP", "Tailwind"],
    imageUrl: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80",
    link: "#demo-dashboard",
    githubLink: "#",
    features: [
        "Basic Authentication Setup",
        "Fetching data from API",
        "Displaying data in tables",
        "Simple Admin Layout"
    ]
  },
  {
    id: 2,
    title: "Simple To-Do App",
    description: "A simple app to list down daily tasks and track what needs to be done.",
    fullDescription: "This is a classic beginner project I built to practice React state management. You can add new tasks, cross them out when they are finished, and delete them from the list. It really helped me understand how to handle forms, arrays, and props in React without making things too complicated.",
    tags: ["React", "TypeScript", "Basics"],
    imageUrl: "https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?auto=format&fit=crop&w=800&q=80",
    link: "#demo-tasks",
    githubLink: "#",
    features: [
        "Add and Delete Tasks",
        "Mark tasks as done",
        "Filter by category",
        "Clean and simple design"
    ]
  },
  {
    id: 3,
    title: "Weather Widget",
    description: "A small tool that checks the weather for a specific city.",
    fullDescription: "I made this to practice working with APIs and conditional rendering. You can type in a city name, and it simulates fetching weather data to show if it's sunny, rainy, or cloudy. The background color also changes depending on the weather condition, which was fun to implement.",
    tags: ["React", "API Practice", "CSS"],
    imageUrl: "https://images.unsplash.com/photo-1592210454359-9043f067919b?auto=format&fit=crop&w=800&q=80",
    link: "#demo-weather",
    githubLink: "#",
    features: [
        "Dynamic Background Colors",
        "Simulated Data Fetching",
        "Search functionality",
        "Responsive Card"
    ]
  },
  {
    id: 4,
    title: "Mini Online Store",
    description: "A practice e-commerce site where you can browse items and add them to a cart.",
    fullDescription: "This was a project to practice building a slightly larger app. It's a mock online clothing store where users can filter products by category (like 'Shoes' or 'Bags') and add items to a shopping cart. I learned a lot about managing state across different components (like updating the cart count in the navbar).",
    tags: ["React", "TypeScript", "Tailwind CSS"],
    imageUrl: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=800&q=80",
    link: "#demo-ecommerce",
    githubLink: "#",
    features: [
        "Filter products by category",
        "Add to Cart functionality",
        "Responsive Grid Layout",
        "Slide-out Cart view"
    ]
  },
  {
    id: 5,
    title: "Manual Testing Practice",
    description: "Documenting how I tested my e-commerce project for bugs.",
    fullDescription: "Since I also have experience in Quality Assurance (QA), I created a simple test plan for my e-commerce project. I listed down test cases (like 'What happens if I leave the email blank?') and documented the expected results versus what actually happened. It shows my process for finding and reporting bugs.",
    tags: ["QA Testing", "Manual Testing", "Bug Reporting"],
    imageUrl: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=800&q=80",
    link: "#demo-qa-case-study",
    githubLink: "#",
    features: [
        "Basic Test Plan",
        "Writing Test Cases",
        "Bug Reporting format",
        "Root Cause Analysis"
    ]
  }
];

const Projects: React.FC<ProjectsProps> = ({ onViewProject }) => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const handleDemoClick = (link: string | undefined) => {
      if (!link) return;
      if (link.startsWith("#demo-")) {
          const projectId = link.replace("#demo-", "");
          onViewProject(projectId);
          setSelectedProject(null);
      } else {
          window.open(link, '_blank');
      }
  };

  return (
    <section id="projects" className="py-24 bg-surface/30 scroll-mt-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <RevealOnScroll>
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Featured Projects</h2>
            <div className="w-20 h-1 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full"></div>
            <p className="mt-4 text-gray-400">My practice projects in Development & QA</p>
          </div>
        </RevealOnScroll>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {projects.map((project, index) => (
            <RevealOnScroll key={project.id} delay={index * 150} className="h-full">
              <div 
                onClick={() => setSelectedProject(project)}
                className="group bg-surface rounded-xl overflow-hidden border border-gray-700 hover:border-primary/50 transition-all duration-300 hover:shadow-[0_0_30px_rgba(56,189,248,0.15)] h-full flex flex-col cursor-pointer hover:-translate-y-2"
              >
                <div className="relative overflow-hidden h-56 shrink-0">
                  {/* Overlay fades out on hover */}
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors duration-500 z-10"></div>
                  {/* Image zooms in slightly and smoothly */}
                  <img 
                    src={project.imageUrl} 
                    alt={project.title} 
                    className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700 ease-out"
                  />
                  <div className="absolute top-4 right-4 z-20 bg-black/60 backdrop-blur-md px-3 py-1 rounded-full text-xs font-medium text-white border border-white/10">
                      {project.tags.includes("QA Testing") ? "Case Study" : "Personal Project"}
                  </div>
                </div>
                
                <div className="p-6 flex-1 flex flex-col">
                  <h3 className="text-xl font-bold text-white mb-2 group-hover:text-primary transition-colors duration-300">{project.title}</h3>
                  <p className="text-gray-400 text-sm mb-4 line-clamp-3 flex-1">{project.description}</p>
                  
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tags.slice(0, 3).map(tag => (
                      <span key={tag} className={`text-xs font-medium px-2.5 py-1 rounded-full border ${tag === 'Laravel' || tag === 'PHP' ? 'bg-red-900/20 border-red-700 text-red-300' : 'bg-background border-gray-700 text-gray-300'}`}>
                        {tag}
                      </span>
                    ))}
                  </div>
                  
                  <div className="flex justify-between items-center pt-4 border-t border-gray-700/50 mt-auto">
                    <span className="flex items-center text-sm text-primary group-hover:text-secondary transition-colors font-medium duration-300">
                      View Details 
                      {/* Arrow moves up-right on hover */}
                      <ExternalLink className="w-4 h-4 ml-1.5 transform group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300" />
                    </span>
                  </div>
                </div>
              </div>
            </RevealOnScroll>
          ))}
        </div>
      </div>

      {/* Project Modal */}
      {selectedProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
          <div 
            className="absolute inset-0 bg-black/80 backdrop-blur-sm transition-opacity"
            onClick={() => setSelectedProject(null)}
          ></div>
          
          <div className="relative w-full max-w-4xl bg-surface rounded-2xl border border-gray-700 shadow-2xl overflow-hidden flex flex-col max-h-[90vh] animate-fade-in">
            {/* Close Button */}
            <button 
              onClick={() => setSelectedProject(null)} 
              className="absolute top-4 right-4 z-20 p-2 bg-black/50 hover:bg-primary text-white rounded-full transition-colors backdrop-blur-md border border-white/10"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="overflow-y-auto custom-scrollbar">
                {/* Hero Image */}
                <div className="relative h-64 sm:h-80 w-full">
                    <img 
                        src={selectedProject.imageUrl} 
                        alt={selectedProject.title} 
                        className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-surface via-transparent to-transparent"></div>
                </div>

                <div className="p-6 sm:p-8 space-y-6">
                    <div>
                        <h3 className="text-3xl font-bold text-white mb-3">{selectedProject.title}</h3>
                        <div className="flex flex-wrap gap-2">
                            {selectedProject.tags.map(tag => (
                                <span key={tag} className={`text-sm font-medium px-3 py-1 rounded-full border ${tag === 'Laravel' ? 'bg-red-500/10 text-red-400 border-red-500/30' : 'bg-primary/10 text-primary border-primary/20'}`}>
                                    {tag}
                                </span>
                            ))}
                        </div>
                    </div>

                    <div className="prose prose-invert max-w-none">
                        <p className="text-gray-300 leading-relaxed text-lg">
                            {selectedProject.fullDescription || selectedProject.description}
                        </p>
                    </div>

                    {selectedProject.features && (
                        <div className="bg-background/50 rounded-xl p-6 border border-gray-700/50">
                            <h4 className="text-lg font-semibold text-white mb-4 flex items-center">
                                <span className="w-1 h-6 bg-secondary rounded-full mr-3"></span>
                                Key Features
                            </h4>
                            <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                {selectedProject.features.map((feature, idx) => (
                                    <li key={idx} className="flex items-start text-gray-400">
                                        <div className="w-1.5 h-1.5 bg-primary rounded-full mt-2 mr-3 shrink-0"></div>
                                        {feature}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    )}

                    <div className="flex flex-col sm:flex-row gap-4 pt-4 mt-6 border-t border-gray-700/50">
                        <button 
                            onClick={() => handleDemoClick(selectedProject.link)}
                            className="w-full bg-gradient-to-r from-primary to-blue-500 hover:from-blue-400 hover:to-blue-600 text-white font-bold py-3.5 px-6 rounded-xl flex items-center justify-center transition-all hover:scale-[1.02] hover:shadow-[0_0_20px_rgba(56,189,248,0.3)] cursor-pointer"
                        >
                            {selectedProject.tags.includes("QA Testing") ? (
                                <><ClipboardList className="w-5 h-5 mr-2" /> View Case Study</>
                            ) : (
                                <><PlayCircle className="w-5 h-5 mr-2" /> Live Demo</>
                            )}
                        </button>
                    </div>
                </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Projects;