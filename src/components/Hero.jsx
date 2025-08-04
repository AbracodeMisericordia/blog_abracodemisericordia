import React from 'react';
import { ArrowDown } from 'lucide-react';
import headerBanner from '../assets/header_banner.png';

const Hero = () => {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${headerBanner})` }}
      >
        <div className="absolute inset-0 bg-black bg-opacity-30"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center text-white max-w-4xl mx-auto px-4">
        <h1 className="text-5xl md:text-7xl font-bold mb-6 font-display">
          Missão Abraço de
          <span className="block text-[var(--blog-accent)]">Misericórdia</span>
        </h1>
        
        <p className="text-xl md:text-2xl mb-8 font-light max-w-2xl mx-auto leading-relaxed">
          Um espaço de reflexão, oração e crescimento espiritual. 
          Venha descobrir a misericórdia de Deus em sua vida.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <button className="bg-[var(--blog-primary)] hover:bg-[var(--blog-secondary)] text-white px-8 py-4 rounded-full font-semibold text-lg transition-all duration-300 hover-lift">
            Explorar Artigos
          </button>
          
          <button className="border-2 border-white text-white hover:bg-white hover:text-[var(--blog-primary)] px-8 py-4 rounded-full font-semibold text-lg transition-all duration-300">
            Sobre Nossa Missão
          </button>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <ArrowDown size={32} className="text-white opacity-70" />
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-white to-transparent"></div>
    </section>
  );
};

export default Hero;

