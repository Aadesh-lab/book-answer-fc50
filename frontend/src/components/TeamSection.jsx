import React, { useState, useEffect } from 'react';
import { Mail, Linkedin, Twitter } from 'lucide-react';

const TeamSection = () => {
  const [teamMembers, setTeamMembers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // TODO: Connect to the backend API when ready.
    // const fetchTeamMembers = async () => {
    //   try {
    //     const response = await fetch('/api/about/team');
    //     const data = await response.json();
    //     setTeamMembers(data);
    //   } catch (error) {
    //     console.error('Error fetching team members:', error);
    //   } finally {
    //     setLoading(false);
    //   }
    // };
    // fetchTeamMembers();

    // Using mock data for now
    const mockTeamMembers = [
      {
        id: 1,
        name: "Sarah Johnson",
        role: "CEO & Founder",
        bio: "With over 15 years of industry experience, Sarah leads our company with vision and passion.",
        image: "https://images.unsplash.com/photo-1494790108755-2616b612b5bc?w=400&h=400&fit=crop&crop=face",
        email: "sarah@company.com",
        linkedin: "#",
        twitter: "#"
      },
      {
        id: 2,
        name: "Michael Chen",
        role: "CTO",
        bio: "Michael brings deep technical expertise and innovation to drive our product development.",
        image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face",
        email: "michael@company.com",
        linkedin: "#",
        twitter: "#"
      },
      {
        id: 3,
        name: "Emily Rodriguez",
        role: "Head of Design",
        bio: "Emily creates beautiful, user-centric designs that delight our customers.",
        image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop&crop=face",
        email: "emily@company.com",
        linkedin: "#",
        twitter: "#"
      },
      {
        id: 4,
        name: "David Thompson",
        role: "VP of Sales",
        bio: "David's strategic approach to sales has helped us build lasting client relationships.",
        image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop&crop=face",
        email: "david@company.com",
        linkedin: "#",
        twitter: "#"
      }
    ];
    
    setTimeout(() => {
      setTeamMembers(mockTeamMembers);
      setLoading(false);
    }, 1500);
  }, []);

  if (loading) {
    return (
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="h-8 bg-gray-200 rounded w-1/4 mx-auto mb-4"></div>
            <div className="h-4 bg-gray-200 rounded w-1/2 mx-auto"></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="animate-pulse">
                <div className="bg-gray-200 rounded-full w-32 h-32 mx-auto mb-4"></div>
                <div className="h-4 bg-gray-200 rounded w-3/4 mx-auto mb-2"></div>
                <div className="h-3 bg-gray-200 rounded w-1/2 mx-auto mb-4"></div>
                <div className="h-3 bg-gray-200 rounded w-full mb-2"></div>
                <div className="h-3 bg-gray-200 rounded w-full"></div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Meet Our Team
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            We're a diverse group of passionate individuals dedicated to delivering exceptional results.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {teamMembers.map((member) => (
            <div key={member.id} className="bg-white rounded-lg shadow-md p-6 text-center hover:shadow-lg transition-shadow">
              <img
                src={member.image}
                alt={member.name}
                className="w-32 h-32 rounded-full mx-auto mb-4 object-cover"
              />
              <h3 className="text-xl font-semibold text-gray-900 mb-1">{member.name}</h3>
              <p className="text-blue-600 font-medium mb-3">{member.role}</p>
              <p className="text-gray-600 text-sm mb-4">{member.bio}</p>
              
              <div className="flex justify-center space-x-3">
                <a
                  href={`mailto:${member.email}`}
                  className="text-gray-400 hover:text-gray-600 transition-colors"
                  aria-label="Email"
                >
                  <Mail className="h-5 w-5" />
                </a>
                <a
                  href={member.linkedin}
                  className="text-gray-400 hover:text-blue-600 transition-colors"
                  aria-label="LinkedIn"
                >
                  <Linkedin className="h-5 w-5" />
                </a>
                <a
                  href={member.twitter}
                  className="text-gray-400 hover:text-blue-400 transition-colors"
                  aria-label="Twitter"
                >
                  <Twitter className="h-5 w-5" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TeamSection;