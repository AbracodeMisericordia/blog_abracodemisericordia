import React from 'react';
import { BookOpen, Heart, Users, Home } from 'lucide-react';
import iconReflexoes from '../assets/icon_reflexoes_biblicas.png';
import iconVida from '../assets/icon_vida_crista.png';
import iconOracao from '../assets/icon_oracao.png';

const Categories = () => {
  const categories = [
    {
      id: 1,
      name: 'Reflexões Bíblicas',
      description: 'Estudos profundos das Escrituras Sagradas e análises teológicas para fortalecer sua fé.',
      icon: iconReflexoes,
      fallbackIcon: BookOpen,
      count: 24,
      color: 'from-blue-500 to-blue-600'
    },
    {
      id: 2,
      name: 'Vida Cristã',
      description: 'Orientações práticas para viver uma vida cristã autêntica no dia a dia.',
      icon: iconVida,
      fallbackIcon: Heart,
      count: 18,
      color: 'from-green-500 to-green-600'
    },
    {
      id: 3,
      name: 'Oração e Espiritualidade',
      description: 'Guias de oração, meditações e exercícios espirituais para crescimento interior.',
      icon: iconOracao,
      fallbackIcon: Users,
      count: 15,
      color: 'from-purple-500 to-purple-600'
    },
    {
      id: 4,
      name: 'Comunidade e Missão',
      description: 'Atividades comunitárias, projetos sociais e iniciativas de evangelização.',
      icon: null,
      fallbackIcon: Home,
      count: 12,
      color: 'from-orange-500 to-orange-600'
    }
  ];

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold blog-primary mb-4 font-display">
            Explore por Categoria
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Encontre conteúdo específico para sua jornada espiritual
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((category) => {
            const FallbackIcon = category.fallbackIcon;
            
            return (
              <div
                key={category.id}
                className="group cursor-pointer bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden hover-lift"
              >
                {/* Icon Section */}
                <div className={`h-32 bg-gradient-to-br ${category.color} flex items-center justify-center relative overflow-hidden`}>
                  {category.icon ? (
                    <img 
                      src={category.icon} 
                      alt={category.name}
                      className="w-16 h-16 object-contain filter brightness-0 invert opacity-90 group-hover:scale-110 transition-transform duration-300"
                    />
                  ) : (
                    <FallbackIcon size={48} className="text-white opacity-90 group-hover:scale-110 transition-transform duration-300" />
                  )}
                  
                  {/* Article Count Badge */}
                  <div className="absolute top-3 right-3 bg-white bg-opacity-20 text-white px-2 py-1 rounded-full text-sm font-semibold">
                    {category.count}
                  </div>
                </div>

                {/* Content Section */}
                <div className="p-6">
                  <h3 className="text-xl font-bold blog-primary mb-3 group-hover:text-[var(--blog-secondary)] transition-colors">
                    {category.name}
                  </h3>
                  
                  <p className="text-gray-600 text-sm leading-relaxed mb-4">
                    {category.description}
                  </p>

                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-500">
                      {category.count} artigos
                    </span>
                    
                    <button className="text-[var(--blog-primary)] hover:text-[var(--blog-secondary)] font-semibold text-sm group-hover:translate-x-1 transition-all duration-200">
                      Explorar →
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-12">
          <div className="bg-gradient-to-r from-[var(--blog-primary)] to-[var(--blog-secondary)] rounded-2xl p-8 text-white">
            <h3 className="text-2xl font-bold mb-4">
              Não encontrou o que procurava?
            </h3>
            <p className="text-lg mb-6 opacity-90">
              Use nossa busca avançada para encontrar conteúdo específico
            </p>
            <button className="bg-white text-[var(--blog-primary)] hover:bg-gray-100 px-6 py-3 rounded-full font-semibold transition-all duration-300 hover-lift">
              Buscar Artigos
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Categories;

