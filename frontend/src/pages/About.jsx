import React from 'react';
import AboutHero from '../components/AboutHero';
import AboutContent from '../components/AboutContent';
import TeamSection from '../components/TeamSection';

const About = () => {
  return (
    <div className="min-h-screen bg-white">
      <AboutHero />
      <AboutContent />
      <TeamSection />
    </div>
  );
};

export default About;