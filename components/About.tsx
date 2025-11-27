import React, { useState } from 'react';
import { RevealOnScroll } from './RevealOnScroll';
import { User, Code, Sparkles, CheckCircle } from 'lucide-react';

const About: React.FC = () => {
  return (
    <section id="about" className="py-24 relative bg-surface/30 scroll-mt-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <RevealOnScroll>
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">About Me</h2>
            <div className="w-20 h-1 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full"></div>
          </div>
        </RevealOnScroll>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <RevealOnScroll delay={200}>
            <div className="relative group max-w-md mx-auto md:max-w-none">
              <div className="absolute -inset-1 bg-gradient-to-r from-primary to-secondary rounded-2xl blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
              <div className="relative rounded-2xl overflow-hidden aspect-square border border-gray-700 bg-surface shadow-2xl">
                <img 
                  src="https://github.com/xTaka-chan.png" 
                  alt="Jerry T. Gecto" 
                  className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
                />
              </div>
            </div>
          </RevealOnScroll>

          <div className="space-y-8">
            <RevealOnScroll delay={400}>
              <h3 className="text-2xl font-semibold text-white">
                Frontend Developer & <span className="text-primary">QA Analyst</span>
              </h3>
            </RevealOnScroll>

            <RevealOnScroll delay={500}>
              <p className="text-gray-400 leading-relaxed text-lg">
                Hello! I'm Jerry T. Gecto, a passionate developer based in Manila. My journey in tech is driven by a dual focus: crafting beautiful <strong>Frontend</strong> experiences and ensuring software reliability through rigorous <strong>Quality Assurance</strong>. 
              </p>
              <p className="text-gray-400 leading-relaxed text-lg mt-4">
                I specialize in building modern, responsive web applications that are not only functional but also visually striking—"di masakit sa mata" (easy on the eyes). Whether I'm coding a pixel-perfect UI or hunting down edge-case bugs, I am dedicated to delivering excellence in every digital product I touch.
              </p>
            </RevealOnScroll>

            <RevealOnScroll delay={600}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-gray-800/50 border border-gray-700/50 hover:border-primary/50 transition-colors">
                  <User className="h-6 w-6 text-primary mb-2" />
                  <h4 className="font-medium text-white">Experience</h4>
                  <p className="text-sm text-gray-500">Dev & QA Background</p>
                </div>
                <div className="p-4 rounded-xl bg-gray-800/50 border border-gray-700/50 hover:border-primary/50 transition-colors">
                  <CheckCircle className="h-6 w-6 text-green-400 mb-2" />
                  <h4 className="font-medium text-white">QA Testing</h4>
                  <p className="text-sm text-gray-500">Manual Testing & Test Plans</p>
                </div>
                <div className="p-4 rounded-xl bg-gray-800/50 border border-gray-700/50 hover:border-primary/50 transition-colors sm:col-span-2">
                  <Sparkles className="h-6 w-6 text-yellow-400 mb-2" />
                  <h4 className="font-medium text-white">Focus</h4>
                  <p className="text-sm text-gray-500">UI/UX, Code Quality, Bug Hunting</p>
                </div>
              </div>
            </RevealOnScroll>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;