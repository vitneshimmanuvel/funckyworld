
import React, { useState } from 'react';
import { Menu, X, Wallet } from 'lucide-react';
import Logo from './Logo';

interface NavbarProps {
  onNavigate: (page: string) => void;
  currentPage: string;
}

const Navbar: React.FC<NavbarProps> = ({ onNavigate, currentPage }) => {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { name: 'Home', id: 'home' },
    { name: 'Games', id: 'games' },
    { name: 'Book Now', id: 'book' },
    { name: 'My Tickets', id: 'wallet' },
  ];

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-black/80 backdrop-blur-md border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-24">
          {/* Logo Section */}
          <div 
            className="flex items-center cursor-pointer group transition-all duration-300 transform hover:scale-105" 
            onClick={() => onNavigate('home')}
          >
            <Logo className="h-20" />
            <div className="absolute inset-0 -z-10 bg-pink-500/10 blur-2xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></div>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className={`text-sm font-bold uppercase tracking-widest transition-colors ${
                  currentPage === item.id ? 'text-pink-500' : 'text-gray-300 hover:text-white'
                }`}
              >
                {item.name}
              </button>
            ))}
            <button
              onClick={() => onNavigate('wallet')}
              className="flex items-center space-x-2 bg-white/5 hover:bg-white/10 border border-white/20 px-4 py-2 rounded-full transition-all"
            >
              <Wallet className="w-4 h-4 text-pink-500" />
              <span className="text-xs font-bold uppercase">Wallet</span>
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-400 hover:text-white transition-colors"
            >
              {isOpen ? <X className="w-8 h-8" /> : <Menu className="w-8 h-8" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <div className="md:hidden bg-black/95 border-b border-white/10 animate-in slide-in-from-top duration-300">
          <div className="px-4 pt-2 pb-6 space-y-4">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  onNavigate(item.id);
                  setIsOpen(false);
                }}
                className={`block w-full text-left px-3 py-4 text-lg font-bold uppercase tracking-widest ${
                  currentPage === item.id ? 'text-pink-500' : 'text-gray-300'
                }`}
              >
                {item.name}
              </button>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
