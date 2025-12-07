import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Star, ArrowRight } from 'lucide-react';

const MenuPreview = () => {
  const [menuItems, setMenuItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // TODO: Connect to the backend API when ready
    // const fetchMenuItems = async () => {
    //   try {
    //     const response = await fetch('http://localhost:8000/api/home');
    //     const data = await response.json();
    //     setMenuItems(data.featuredMenuItems);
    //   } catch (error) {
    //     console.error('Error fetching menu items:', error);
    //   } finally {
    //     setLoading(false);
    //   }
    // };
    // fetchMenuItems();

    // Mock data for demonstration
    const mockMenuItems = [
      {
        id: 1,
        name: "Midnight Old Fashioned",
        category: "Signature Cocktails",
        price: "$14",
        description: "Bourbon, demerara syrup, angostura bitters, orange twist",
        rating: 4.9,
        image: "/api/placeholder/300/400"
      },
      {
        id: 2,
        name: "Lavender Gin Fizz",
        category: "Premium Selection",
        price: "$16",
        description: "Empress gin, lavender syrup, lemon juice, egg white",
        rating: 4.8,
        image: "/api/placeholder/300/400"
      },
      {
        id: 3,
        name: "Smoked Maple Manhattan",
        category: "Barrel Aged",
        price: "$18",
        description: "Rye whiskey, sweet vermouth, maple syrup, cherry wood smoke",
        rating: 4.9,
        image: "/api/placeholder/300/400"
      }
    ];
    
    setTimeout(() => {
      setMenuItems(mockMenuItems);
      setLoading(false);
    }, 800);
  }, []);

  if (loading) {
    return (
      <section id="menu-preview" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <div className="w-64 h-10 bg-gray-300 rounded-lg mx-auto mb-4" />
            <div className="w-96 h-6 bg-gray-300 rounded mx-auto" />
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[1, 2, 3].map((i) => (
              <div key={i} className="bg-white rounded-xl shadow-lg overflow-hidden animate-pulse">
                <div className="h-64 bg-gray-300" />
                <div className="p-6">
                  <div className="w-48 h-6 bg-gray-300 rounded mb-2" />
                  <div className="w-32 h-4 bg-gray-300 rounded mb-4" />
                  <div className="w-full h-4 bg-gray-300 rounded mb-4" />
                  <div className="w-24 h-8 bg-gray-300 rounded-full" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="menu-preview" className="py-20 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Featured Creations
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Handcrafted cocktails made with premium spirits and fresh ingredients
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {menuItems.map((item) => (
            <div key={item.id} className="group bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
              <div className="relative h-64 overflow-hidden">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full flex items-center gap-1">
                  <Star className="w-4 h-4 text-amber-500 fill-current" />
                  <span className="text-sm font-semibold">{item.rating}</span>
                </div>
              </div>
              
              <div className="p-6">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-xl font-bold text-gray-900 group-hover:text-amber-600 transition-colors">
                    {item.name}
                  </h3>
                  <span className="text-xl font-bold text-amber-600">
                    {item.price}
                  </span>
                </div>
                
                <p className="text-sm text-amber-600 font-medium mb-3">
                  {item.category}
                </p>
                
                <p className="text-gray-600 mb-4 line-clamp-2">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
        
        <div className="text-center">
          <Link
            to="/menu"
            className="inline-flex items-center gap-2 bg-gradient-to-r from-gray-900 to-gray-800 hover:from-gray-800 hover:to-gray-700 text-white px-8 py-4 rounded-full text-lg font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg"
          >
            View Full Menu
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default MenuPreview;