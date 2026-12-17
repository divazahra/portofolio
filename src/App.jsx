import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ExperienceAndEducation from './components/ExperienceAndEducation';
import Projects from './components/Projects';
import Posters from './components/Posters';
import TechStack from './components/TechStack';
import Contact from './components/Contact';

export default function App() {
  return (
    <div className="min-h-screen bg-dark-bg text-zinc-100">
      <Navbar />
      <main>
        <Hero />
        <ExperienceAndEducation />
        <Projects />
        <TechStack />
        <Posters />
      </main>
      <Contact />
    </div>
  );
}
