import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { MetricsBar } from './components/MetricsBar';
import { AboutSection } from './components/AboutSection';
import { ProjectsSection } from './components/ProjectsSection';
import { ServicesSection } from './components/ServicesSection';
import { EngineeringTeamSection } from './components/EngineeringTeamSection';
import { WhyChooseUsSection } from './components/WhyChooseUsSection';
import { EstimatorAndContactSection } from './components/EstimatorAndContactSection';
import { Footer } from './components/Footer';

export function App() {
  const [prefilledNote, setPrefilledNote] = useState('');

  const handleRequestQuote = () => {
    setPrefilledNote(
      'Requesting a formal architectural, structural & civil engineering consultation and itemized BOQ construction quote.'
    );
  };

  const handleInquireProject = (project) => {
    setPrefilledNote(
      `Inquiry regarding "${project.title}" (${project.category}, ${project.area}) — interested in commissioning a similar development or reviewing architectural & structural specifications.`
    );
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-alabaster text-charcoal">
      <Navbar onRequestQuote={handleRequestQuote} />

      <main className="flex-1">
        <HeroSection onBookConsultation={handleRequestQuote} />
        <MetricsBar />
        <AboutSection />
        <ProjectsSection onInquireProject={handleInquireProject} />
        <ServicesSection />
        <EngineeringTeamSection />
        <WhyChooseUsSection />
        <EstimatorAndContactSection prefilledNote={prefilledNote} />
      </main>

      <Footer />
    </div>
  );
}

export default App;
