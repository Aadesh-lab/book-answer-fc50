import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X, Wine } from 'lucide-react';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm shadow-sm">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center gap-2">
            <Wine className="w-8 h-8 text-amber-600" />
            <span className="text-xl font-bold text-gray-900">Midnight Lounge</span>
          </Link>

          <nav className="hidden md:flex items-center gap-8">
            <Link to="/" className="text-gray-700 hover:text-amber-600 transition-colors">Home</Link>
            <Link to="/menu" className="text-gray-700 hover:text-amber-600 transition-colors">Menu</Link>
            <Link to="/about" className="text-gray-700 hover:text-amber-600 transition-colors">About</Link>
            <Link to="/contact" className="text-gray-700 hover:text-amber-600 transition-colors">Contact</Link>
          </nav>

          <div className="hidden md:flex items-center gap-4">
            <Link
              to="/reservations"
              className="bg-amber-600 hover:bg-amber-700 text-white px-4 py-2 rounded-lg font-medium transition-colors"
            >
              Reservations
            </Link>
          </div>

          <button
            onClick={toggleMenu}
            className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-200">
            <nav className="flex flex-col gap-4">
              <Link to="/" className="text-gray-700 hover:text-amber-600 transition-colors" onClick={toggleMenu}>Home</Link>
              <Link to="/menu" className="text-gray-700 hover:text-amber-600 transition-colors" onClick={toggleMenu}>Menu</Link>
              <Link to="/about" className="text-gray-700 hover:text-amber-600 transition-colors" onClick={toggleMenu}>About</Link>
              <Link to="/contact" className="text-gray-700 hover:text-amber-600 transition-colors" onClick={toggleMenu}>Contact</Link>
              <Link
                to="/reservations"
                className="bg-amber-600 hover:bg-amber-700 text-white px-4 py-2 rounded-lg font-medium transition-colors text-center"
                onClick={toggleMenu}
              >
                Reservations
              </Link>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;