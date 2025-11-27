import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Footer from './components/Footer';
import EcommerceDemo from './components/EcommerceDemo';
import DashboardDemo from './components/DashboardDemo';
import TaskDemo from './components/TaskDemo';
import WeatherDemo from './components/WeatherDemo';
import QACaseStudy from './components/QACaseStudy';

type ViewState = 'home' | 'ecommerce' | 'dashboard' | 'tasks' | 'weather' | 'qa-case-study';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<ViewState>('home');

  const renderView = () => {
      switch (currentView) {
          case 'ecommerce':
              return <EcommerceDemo onBack={() => setCurrentView('home')} />;
          case 'dashboard':
              return <DashboardDemo onBack={() => setCurrentView('home')} />;
          case 'tasks':
              return <TaskDemo onBack={() => setCurrentView('home')} />;
          case 'weather':
              return <WeatherDemo onBack={() => setCurrentView('home')} />;
          case 'qa-case-study':
              return <QACaseStudy onBack={() => setCurrentView('home')} />;
          default:
              return (
                <div className="bg-background min-h-screen text-slate-200 selection:bg-primary/30 selection:text-white">
                  <Navbar />
                  <main>
                    <Hero />
                    <About />
                    <Skills />
                    <Projects onViewProject={(id) => setCurrentView(id as ViewState)} />
                    <Contact />
                  </main>
                  <Footer />
                </div>
              );
      }
  };

  return renderView();
};

export default App;