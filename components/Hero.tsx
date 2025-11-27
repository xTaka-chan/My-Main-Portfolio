import React from 'react';
import { ArrowRight, Github, Linkedin, Facebook } from 'lucide-react';
import { RevealOnScroll } from './RevealOnScroll';

const Hero: React.FC = () => {
  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      {/* Background blobs */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-primary/20 rounded-full blur-[100px] opacity-30 animate-pulse"></div>
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-secondary/20 rounded-full blur-[100px] opacity-30 animate-pulse delay-1000"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <RevealOnScroll>
          <div className="inline-block px-4 py-1.5 mb-6 rounded-full border border-gray-700 bg-gray-800/50 backdrop-blur-sm">
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary font-medium text-sm">
              Available for new projects
            </span>
          </div>
        </RevealOnScroll>

        <RevealOnScroll delay={200}>
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6">
            Hi, I'm <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary via-blue-400 to-secondary">Jerry T. Gecto</span>
          </h1>
        </RevealOnScroll>

        <RevealOnScroll delay={400}>
          <p className="mt-4 text-xl md:text-2xl text-gray-400 max-w-2xl mx-auto leading-relaxed">
            I craft accessible, pixel-perfect, and performant web experiences.
            Specialized in building modern interfaces that are easy on the eyes.
          </p>
        </RevealOnScroll>

        <RevealOnScroll delay={600}>
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <a 
              href="#projects" 
              onClick={(e) => scrollToSection(e, 'projects')}
              className="group px-8 py-3.5 rounded-full bg-gradient-to-r from-primary to-secondary text-white font-semibold transition-all hover:shadow-[0_0_20px_rgba(56,189,248,0.5)] hover:scale-105 flex items-center justify-center cursor-pointer"
            >
              View My Work
              <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </a>
            <a 
              href="#contact" 
              onClick={(e) => scrollToSection(e, 'contact')}
              className="px-8 py-3.5 rounded-full border border-gray-600 hover:border-gray-400 text-gray-300 hover:text-white font-medium transition-all hover:bg-white/5 flex items-center justify-center cursor-pointer"
            >
              Contact Me
            </a>
          </div>
        </RevealOnScroll>

        <RevealOnScroll delay={800}>
          <div className="mt-12 flex justify-center space-x-6 text-gray-400">
            <a href="https://github.com/xTaka-chan" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors transform hover:scale-110">
              <Github className="h-6 w-6" />
            </a>
            <a href="https://www.linkedin.com/in/jerry-gecto-8322b9243/" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors transform hover:scale-110">
              <Linkedin className="h-6 w-6" />
            </a>
            <a href="https://www.facebook.com/gectojerry" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors transform hover:scale-110">
              <Facebook className="h-6 w-6" />
            </a>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
};

export default Hero;