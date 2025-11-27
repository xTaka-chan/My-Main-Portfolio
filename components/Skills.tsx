import React from 'react';
import { RevealOnScroll } from './RevealOnScroll';

const skills = [
  { name: "React / React.js", level: 90, color: "bg-blue-400" },
  { name: "Laravel (PHP)", level: 85, color: "bg-red-600" },
  { name: "MySQL / Database", level: 85, color: "bg-orange-400" },
  { name: "RESTful APIs", level: 90, color: "bg-green-500" },
  { name: "TypeScript", level: 80, color: "bg-blue-600" },
  { name: "Tailwind CSS", level: 95, color: "bg-cyan-400" },
  { name: "JavaScript (ES6+)", level: 90, color: "bg-yellow-400" },
  { name: "Git/GitHub", level: 85, color: "bg-slate-500" }
];

const Skills: React.FC = () => {
  return (
    <section id="skills" className="py-24 relative scroll-mt-32">
        {/* Background gradient element */}
        <div className="absolute left-0 top-1/2 -translate-y-1/2 w-full h-1/2 bg-gradient-to-b from-transparent to-surface/20 -z-10"></div>
        
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <RevealOnScroll>
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">My Skills</h2>
            <p className="text-gray-400">Specializing in Full Stack Development (TALL/MERN Stack)</p>
          </div>
        </RevealOnScroll>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-8">
          {skills.map((skill, index) => (
            <RevealOnScroll key={skill.name} width="100%" delay={index * 100}>
              <div className="mb-6">
                <div className="flex justify-between mb-2">
                  <span className="text-gray-200 font-medium">{skill.name}</span>
                  <span className="text-gray-400 text-sm">{skill.level}%</span>
                </div>
                <div className="w-full bg-gray-800 rounded-full h-2.5 overflow-hidden">
                  <div 
                    className={`h-2.5 rounded-full ${skill.color} shadow-[0_0_10px_rgba(255,255,255,0.3)]`} 
                    style={{ width: `${skill.level}%`, transition: 'width 1.5s ease-in-out' }}
                  ></div>
                </div>
              </div>
            </RevealOnScroll>
          ))}
        </div>

        <RevealOnScroll delay={600}>
          <div className="mt-16 flex flex-wrap justify-center gap-4">
             {["VS Code", "Postman", "Composer", "XAMPP", "Docker", "Jira", "Figma"].map((tool) => (
               <span key={tool} className="px-4 py-2 bg-surface border border-gray-700 rounded-lg text-gray-400 text-sm hover:text-white hover:border-primary transition-colors cursor-default">
                 {tool}
               </span>
             ))}
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
};

export default Skills;