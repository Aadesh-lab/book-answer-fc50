import React from 'react';
import Header from '../components/Header';
import HeroSection from '../components/HeroSection';
import MenuPreview from '../components/MenuPreview';
import AboutSection from '../components/AboutSection';
import ContactInfo from '../components/ContactInfo';
import Footer from '../components/Footer';

const Home = () => {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main>
        <HeroSection />
        <MenuPreview />
        <AboutSection />
        <ContactInfo />
      </main>
      <Footer />
    </div>
  );
};

export default Home;