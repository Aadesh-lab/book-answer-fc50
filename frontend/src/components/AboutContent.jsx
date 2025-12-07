import React, { useState, useEffect } from 'react';
import { CheckCircle, Target, Users, Award } from 'lucide-react';

const AboutContent = () => {
  const [aboutData, setAboutData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // TODO: Connect to the backend API when ready.
    // const fetchAboutData = async () => {
    //   try {
    //     const response = await fetch('/api/about');
    //     const data = await response.json();
    //     setAboutData(data);
    //   } catch (error) {
    //     console.error('Error fetching about data:', error);
    //   } finally {
    //     setLoading(false);
    //   }
    // };
    // fetchAboutData();

    // Using mock data for now
    const mockAboutData = {
      companyDescription: "Founded in 2015, we've grown from a small startup to a leading provider of innovative solutions. Our commitment to excellence and customer satisfaction drives everything we do.",
      mission: "To empower businesses with cutting-edge technology solutions that drive growth and innovation.",
      vision: "To be the most trusted partner in digital transformation, creating lasting value for our clients and communities.",
      values: [
        "Integrity in every interaction",
        "Innovation that drives progress",
        "Excellence in execution",
        "Collaboration for success"
      ],
      stats: [
        { label: "Years in Business", value: "8+" },
        { label: "Team Members", value: "150+" },
        { label: "Projects Completed", value: "500+" },
        { label: "Client Satisfaction", value: "98%" }
      ]
    };
    
    setTimeout(() => {
      setAboutData(mockAboutData);
      setLoading(false);
    }, 1000);
  }, []);

  if (loading) {
    return (
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="animate-pulse">
            <div className="h-8 bg-gray-200 rounded w-1/4 mb-6"></div>
            <div className="h-4 bg-gray-200 rounded w-full mb-4"></div>
            <div className="h-4 bg-gray-200 rounded w-full mb-4"></div>
            <div className="h-4 bg-gray-200 rounded w-3/4"></div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-6">
              Our Story
            </h2>
            <p className="text-lg text-gray-600 mb-6">
              {aboutData.companyDescription}
            </p>
            
            <div className="space-y-6">
              <div className="flex items-start">
                <Target className="h-6 w-6 text-blue-600 mt-1 mr-3 flex-shrink-0" />
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">Our Mission</h3>
                  <p className="text-gray-600">{aboutData.mission}</p>
                </div>
              </div>
              
              <div className="flex items-start">
                <Award className="h-6 w-6 text-blue-600 mt-1 mr-3 flex-shrink-0" />
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">Our Vision</h3>
                  <p className="text-gray-600">{aboutData.vision}</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="bg-gray-50 rounded-lg p-8">
            <h3 className="text-xl font-semibold text-gray-900 mb-6">Our Values</h3>
            <div className="space-y-4">
              {aboutData.values.map((value, index) => (
                <div key={index} className="flex items-center">
                  <CheckCircle className="h-5 w-5 text-green-500 mr-3 flex-shrink-0" />
                  <span className="text-gray-700">{value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
        
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8">
          {aboutData.stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-4xl font-bold text-blue-600 mb-2">{stat.value}</div>
              <div className="text-gray-600">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutContent;