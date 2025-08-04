import React, { useState } from 'react';
import { Menu, X, Search, Home, BookOpen, Heart, Users, Mail } from 'lucide-react';
import logoImage from '../assets/logo_principal.png';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const menuItems = [
    { icon: Home, label: 'Início', href: '#home' },
    { icon: BookOpen, label: 'Reflexões Bíblicas', href: '#reflexoes' },
    { icon: Heart, label: 'Vida Cristã', href: '#vida-crista' },
    { icon: Users, label: 'Oração', href: '#oracao' },
    { icon: Mail, label: 'Contato', href: '#contato' }
  ];

  return (
    <header className="bg-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          {/* Logo */}
          <div className="flex items-center space-x-3">
            <img 
              src={logoImage} 
              alt="Missão Abraço de Misericórdia" 
              className="h-12 w-12"
            />
            <div className="hidden sm:block">
              <h1 className="text-xl font-bold blog-primary">
                Missão Abraço de Misericórdia
              </h1>
              <p className="text-sm text-gray-600">
                Mission Embrace of Mercy
              </p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {menuItems.map((item) => {
              const Icon = item.icon;
              return (
                <a
                  key={item.label}
                  href={item.href}
                  className="flex items-center space-x-2 text-gray-700 hover:text-[var(--blog-primary)] transition-colors duration-200"
                >
                  <Icon size={18} />
                  <span className="font-medium">{item.label}</span>
                </a>
              );
            })}
          </nav>

          {/* Search and Mobile Menu */}
          <div className="flex items-center space-x-4">
            <button className="p-2 text-gray-700 hover:text-[var(--blog-primary)] transition-colors">
              <Search size={20} />
            </button>
            
            {/* Mobile menu button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-2 text-gray-700 hover:text-[var(--blog-primary)] transition-colors"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-200">
            <nav className="flex flex-col space-y-4">
              {menuItems.map((item) => {
                const Icon = item.icon;
                return (
                  <a
                    key={item.label}
                    href={item.href}
                    className="flex items-center space-x-3 text-gray-700 hover:text-[var(--blog-primary)] transition-colors duration-200 py-2"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    <Icon size={20} />
                    <span className="font-medium">{item.label}</span>
                  </a>
                );
              })}
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;

