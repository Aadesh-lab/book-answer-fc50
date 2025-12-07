import React from 'react';
import { Link } from 'react-router-dom';
import { Wine, Facebook, Instagram, Twitter } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid md:grid-cols-4 gap-8">
          <div className="space-y-4">
            <Link to="/" className="flex items-center gap-2">
              <Wine className="w-8 h-8 text-amber-500" />
              <span className="text-xl font-bold">Midnight Lounge</span>
            </Link>
            <p className="text-gray-400 text-sm">
              Crafting unforgettable experiences one cocktail at a time.
            </p>
            <div className="flex gap-4">
              <a href="#" className="text-gray-400 hover:text-amber-500 transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-amber-500 transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-amber-500 transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Quick Links</h3>
            <nav className="space-y-2">
              <Link to="/" className="block text-gray-400 hover:text-white transition-colors">Home</Link>
              <Link to="/menu" className="block text-gray-400 hover:text-white transition-colors">Menu</Link>
              <Link to="/about" className="block text-gray-400 hover:text-white transition-colors">About</Link>
              <Link to="/contact" className="block text-gray-400 hover:text-white transition-colors">Contact</Link>
            </nav>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Services</h3>
            <nav className="space-y-2">
              <Link to="/reservations" className="block text-gray-400 hover:text-white transition-colors">Reservations</Link>
              <Link to="/events" className="block text-gray-400 hover:text-white transition-colors">Private Events</Link>
              <Link to="/catering" className="block text-gray-400 hover:text-white transition-colors">Catering</Link>
              <Link to="/gift-cards" className="block text-gray-400 hover:text-white transition-colors">Gift Cards</Link>
            </nav>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Newsletter</h3>
            <p className="text-gray-400 text-sm mb-4">
              Subscribe to get special offers and updates.
            </p>
            <form className="space-y-2">
              <input
                type="email"
                placeholder="Your email"
                className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg focus:outline-none focus:border-amber-500 transition-colors"
              />
              <button
                type="submit"
                className="w-full bg-amber-600 hover:bg-amber-700 text-white py-2 rounded-lg font-medium transition-colors"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-12 pt-8 text-center text-gray-400 text-sm">
          <p>&copy; 2024 Midnight Lounge. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;