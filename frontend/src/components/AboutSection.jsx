import React, { useState, useEffect } from 'react';
import { Award, Users, Clock, Wine } from 'lucide-react';

const AboutSection = () => {
  const [aboutData, setAboutData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // TODO: Connect to the backend API when ready
    // const fetchAboutData = async () => {
    //   try {
    //     const response = await fetch('http://localhost:8000/api/home');
    //     const data = await response.json();
    //     setAboutData(data.about);
    //   } catch (error) {
    //     console.error('Error fetching about data:', error);
    //   } finally {
    //     setLoading(false);
    //   }
    // };
    // fetchAboutData();

    // Mock data for demonstration
    const mockAboutData = {
      title: "Our Story",
      subtitle: "Crafting Memories Since 2015",
      description: "Founded by three friends with a passion for mixology and hospitality, The Midnight Lounge has become a cornerstone of the city's nightlife. We believe that a great bar is more than just drinks – it's about creating experiences, fostering connections, and crafting memories that last long after the last sip.",
      story: "What started as a small speakeasy-style bar has grown into a beloved destination for cocktail enthusiasts and casual drinkers alike. Our commitment to quality ingredients, innovative techniques, and warm hospitality has earned us recognition as one of the top bars in the region.",
      stats: [
        { icon: Award, value: "50+", label: "Awards Won" },
        { icon: Users, value: "100K+", label: "Happy Guests" },
        { icon: Clock, value: "9+", label: "Years of Service" },
        { icon: Wine, value: "200+", label: "Signature Drinks" }
      ],
      image: "/api/placeholder/600/800"
    };
    
    setTimeout(() => {
      setAboutData(mockAboutData);
      setLoading(false);
    }, 1000);
  }, []);

  if (loading) {
    return (
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="animate-pulse">
              <div className="w-48 h-10 bg-gray-300 rounded-lg mb-4" />
              <div className="w-64 h-6 bg-gray-300 rounded mb-6" />
              <div className="space-y-3">
                <div className="w-full h-4 bg-gray-300 rounded" />
                <div className="w-full h-4 bg-gray-300 rounded" />
                <div className="w-3/4 h-4 bg-gray-300 rounded" />
              </div>
            </div>
            <div className="h-96 bg-gray-300 rounded-xl" />
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                {aboutData.title}
              </h2>
              <h3 className="text-2xl text-amber-600 font-medium mb-6">
                {aboutData.subtitle}
              </h3>
            </div>
            
            <p className="text-lg text-gray-700 leading-relaxed">
              {aboutData.description}
            </p>
            
            <p className="text-lg text-gray-700 leading-relaxed">
              {aboutData.story}
            </p>
            
            <div className="grid grid-cols-2 gap-6 pt-6">
              {aboutData.stats.map((stat, index) => {
                const IconComponent = stat.icon;
                return (
                  <div key={index} className="text-center p-4 bg-gray-50 rounded-lg hover:bg-amber-50 transition-colors">
                    <IconComponent className="w-8 h-8 text-amber-600 mx-auto mb-2" />
                    <div className="text-2xl font-bold text-gray-900">{stat.value}</div>
                    <div className="text-sm text-gray-600">{stat.label}</div>
                  </div>
                );
              })}
            </div>
          </div>
          
          <div className="relative">
            <div className="relative rounded-xl overflow-hidden shadow-2xl">
              <img
                src={aboutData.image}
                alt="Bar Interior"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
            </div>
            
            <div className="absolute -bottom-6 -right-6 bg-amber-600 text-white p-6 rounded-xl shadow-xl">
              <div className="text-3xl font-bold">Open</div>
              <div className="text-sm">Daily 5PM - 2AM</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;