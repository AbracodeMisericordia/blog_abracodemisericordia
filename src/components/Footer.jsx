import React from 'react';
import { Mail, Phone, MapPin, Facebook, Instagram, Youtube, Heart } from 'lucide-react';
import logoImage from '../assets/logo_principal.png';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { label: 'Início', href: '#home' },
    { label: 'Reflexões Bíblicas', href: '#reflexoes' },
    { label: 'Vida Cristã', href: '#vida-crista' },
    { label: 'Oração', href: '#oracao' },
    { label: 'Sobre Nós', href: '#sobre' },
    { label: 'Contato', href: '#contato' }
  ];

  const categories = [
    { label: 'Estudos Bíblicos', href: '#estudos' },
    { label: 'Testemunhos', href: '#testemunhos' },
    { label: 'Meditações', href: '#meditacoes' },
    { label: 'Comunidade', href: '#comunidade' },
    { label: 'Recursos', href: '#recursos' },
    { label: 'Newsletter', href: '#newsletter' }
  ];

  return (
    <footer className="bg-gray-900 text-white">
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          
          {/* Logo and Description */}
          <div className="lg:col-span-1">
            <div className="flex items-center space-x-3 mb-4">
              <img 
                src={logoImage} 
                alt="Missão Abraço de Misericórdia" 
                className="h-12 w-12"
              />
              <div>
                <h3 className="text-lg font-bold">
                  Missão Abraço de Misericórdia
                </h3>
                <p className="text-sm text-gray-400">
                  Mission Embrace of Mercy
                </p>
              </div>
            </div>
            
            <p className="text-gray-300 mb-6 leading-relaxed">
              Somos um grupo católico inspirado pelo Espírito Santo, 
              dedicado a compartilhar a misericórdia de Deus através 
              de reflexões, orações e vivência cristã autêntica.
            </p>

            {/* Social Media */}
            <div className="flex space-x-4">
              <a 
                href="#" 
                className="text-gray-400 hover:text-[var(--blog-accent)] transition-colors duration-200"
                aria-label="Facebook"
              >
                <Facebook size={24} />
              </a>
              <a 
                href="#" 
                className="text-gray-400 hover:text-[var(--blog-accent)] transition-colors duration-200"
                aria-label="Instagram"
              >
                <Instagram size={24} />
              </a>
              <a 
                href="#" 
                className="text-gray-400 hover:text-[var(--blog-accent)] transition-colors duration-200"
                aria-label="YouTube"
              >
                <Youtube size={24} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-[var(--blog-accent)]">
              Links Rápidos
            </h4>
            <ul className="space-y-2">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <a 
                    href={link.href}
                    className="text-gray-300 hover:text-white transition-colors duration-200"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-[var(--blog-accent)]">
              Categorias
            </h4>
            <ul className="space-y-2">
              {categories.map((category, index) => (
                <li key={index}>
                  <a 
                    href={category.href}
                    className="text-gray-300 hover:text-white transition-colors duration-200"
                  >
                    {category.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-[var(--blog-accent)]">
              Contato
            </h4>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <Mail size={18} className="text-[var(--blog-accent)]" />
                <span className="text-gray-300">contato@abracodemisericordia.com</span>
              </div>
              
              <div className="flex items-center space-x-3">
                <Phone size={18} className="text-[var(--blog-accent)]" />
                <span className="text-gray-300">+55 (11) 99999-9999</span>
              </div>
              
              <div className="flex items-start space-x-3">
                <MapPin size={18} className="text-[var(--blog-accent)] mt-1" />
                <span className="text-gray-300">
                  São Paulo, SP<br />
                  Brasil
                </span>
              </div>
            </div>

            {/* Newsletter Signup */}
            <div className="mt-6">
              <h5 className="font-semibold mb-2">Receba nossas reflexões</h5>
              <div className="flex">
                <input 
                  type="email" 
                  placeholder="Seu e-mail"
                  className="flex-1 px-3 py-2 bg-gray-800 border border-gray-700 rounded-l-lg focus:outline-none focus:border-[var(--blog-accent)] text-sm"
                />
                <button className="bg-[var(--blog-primary)] hover:bg-[var(--blog-secondary)] px-4 py-2 rounded-r-lg transition-colors duration-200">
                  <Mail size={16} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-gray-400 text-sm">
              © {currentYear} Missão Abraço de Misericórdia. Todos os direitos reservados.
            </div>
            
            <div className="flex items-center space-x-1 text-gray-400 text-sm">
              <span>Feito com</span>
              <Heart size={16} className="text-red-500" />
              <span>para a glória de Deus</span>
            </div>
            
            <div className="flex space-x-6 text-sm">
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                Política de Privacidade
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                Termos de Uso
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

