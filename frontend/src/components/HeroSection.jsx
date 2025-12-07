import React, { useState, useEffect } from 'react';
import { ChevronDown, Wine, GlassWater, Beer } from 'lucide-react';

const HeroSection = () => {
  const [heroData, setHeroData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // TODO: Connect to the backend API when ready
    // const fetchHeroData = async () => {
    //   try {
    //     const response = await fetch('http://localhost:8000/api/home');
    //     const data = await response.json();
    //     setHeroData(data.hero);
    //   } catch (error) {
    //     console.error('Error fetching hero data:', error);
    //   } finally {
    //     setLoading(false);
    //   }
    // };
    // fetchHeroData();

    // Mock data for demonstration
    const mockHeroData = {
      title: "The Midnight Lounge",
      subtitle: "Where Every Night Tells a Story",
      description: "Experience the perfect blend of craft cocktails, premium spirits, and unforgettable ambiance in the heart of the city.",
      ctaText: "Explore Our Menu",
      backgroundImage: "/api/placeholder/1920/1080"
    };
    
    setTimeout(() => {
      setHeroData(mockHeroData);
      setLoading(false);
    }, 1000);
  }, []);

  const scrollToMenu = () => {
    document.getElementById('menu-preview')?.scrollIntoView({ behavior: 'smooth' });
  };

  if (loading) {
    return (
      <section className="relative h-screen bg-gray-900 animate-pulse">
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 to-black/70" />
        <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-4">
          <div className="w-96 h-16 bg-gray-700 rounded-lg mb-4" />
          <div className="w-80 h-8 bg-gray-700 rounded mb-8" />
          <div className="w-64 h-12 bg-gray-700 rounded-full" />
        </div>
      </section>
    );
  }

  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url(${heroData.backgroundImage})`,
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/60 to-black/80" />
      
      <div className="relative z-10 max-w-6xl mx-auto px-4 text-center text-white">
        <div className="mb-8 flex justify-center gap-8">
          <Wine className="w-12 h-12 text-amber-400 animate-pulse" />
          <GlassWater className="w-12 h-12 text-rose-400 animate-pulse" style={{ animationDelay: '0.2s' }} />
          <Beer className="w-12 h-12 text-amber-500 animate-pulse" style={{ animationDelay: '0.4s' }} />
        </div>
        
        <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-tight">
          {heroData.title}
        </h1>
        
        <p className="text-xl md:text-2xl mb-4 text-amber-400 font-light">
          {heroData.subtitle}
        </p>
        
        <p className="text-lg md:text-xl mb-12 max-w-3xl mx-auto leading-relaxed text-gray-200">
          {heroData.description}
        </p>
        
        <button
          onClick={scrollToMenu}
          className="bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white px-8 py-4 rounded-full text-lg font-semibold transition-all duration-300 transform hover:scale-105 shadow-2xl"
        >
          {heroData.ctaText}
        </button>
      </div>
      
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <ChevronDown className="w-8 h-8 text-white" />
      </div>
    </section>
  );
};

export default HeroSection;