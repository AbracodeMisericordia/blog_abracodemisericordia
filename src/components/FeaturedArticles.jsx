import React from 'react';
import { BookOpen, Heart, Users } from 'lucide-react';
import ArticleCard from './ArticleCard';

const FeaturedArticles = () => {
  const articles = [
    {
      id: 1,
      title: "Você está pronto para morrer? — A lição esquecida de Lucas 12,13-21",
      excerpt: "Queridos irmãos e irmãs em Cristo, hoje o Senhor nos convida a mergulhar numa das passagens mais provocadoras do Evangelho segundo São Lucas. A Palavra de Deus nos apresenta a conhecida parábola do rico insensato...",
      date: "3 de agosto, 2025",
      readTime: 8,
      category: "Reflexões Bíblicas",
      categoryIcon: BookOpen,
      image: null
    },
    {
      id: 2,
      title: "Pai Nosso - Um Convite à Transformação Interior",
      excerpt: "Três vidas, um Pai Nosso. Descobra como a oração mais conhecida do cristianismo pode transformar completamente nossa perspectiva de vida através de histórias reais de conversão e renovação espiritual...",
      date: "1 de agosto, 2025",
      readTime: 12,
      category: "Oração e Espiritualidade",
      categoryIcon: Users,
      image: null
    },
    {
      id: 3,
      title: "A Misericórdia de Deus em Tempos Difíceis",
      excerpt: "Como encontrar esperança e consolo nos momentos mais desafiadores da vida? Explore as escrituras que nos mostram como a misericórdia divina se manifesta especialmente quando mais precisamos...",
      date: "28 de julho, 2025",
      readTime: 6,
      category: "Vida Cristã",
      categoryIcon: Heart,
      image: null
    },
    {
      id: 4,
      title: "O Poder da Oração Comunitária",
      excerpt: "Descubra como a oração em comunidade fortalece nossa fé e cria laços profundos entre os irmãos. Uma reflexão sobre a importância de orarmos juntos e como isso transforma nossas vidas...",
      date: "25 de julho, 2025",
      readTime: 5,
      category: "Oração e Espiritualidade",
      categoryIcon: Users,
      image: null
    },
    {
      id: 5,
      title: "Servir com Amor: O Exemplo de Cristo",
      excerpt: "Jesus nos ensinou que servir é a maior forma de amor. Explore como podemos aplicar esse ensinamento em nossa vida cotidiana e fazer a diferença na vida das pessoas ao nosso redor...",
      date: "22 de julho, 2025",
      readTime: 7,
      category: "Vida Cristã",
      categoryIcon: Heart,
      image: null
    },
    {
      id: 6,
      title: "As Parábolas de Jesus: Lições Atemporais",
      excerpt: "Uma análise profunda das parábolas de Jesus e como seus ensinamentos continuam relevantes para nossa vida moderna. Descubra as camadas de significado por trás dessas histórias sagradas...",
      date: "20 de julho, 2025",
      readTime: 10,
      category: "Reflexões Bíblicas",
      categoryIcon: BookOpen,
      image: null
    }
  ];

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold blog-primary mb-4 font-display">
            Artigos em Destaque
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Reflexões profundas sobre fé, esperança e amor cristão para nutrir sua jornada espiritual
          </p>
        </div>

        {/* Articles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {articles.map((article) => (
            <ArticleCard
              key={article.id}
              title={article.title}
              excerpt={article.excerpt}
              date={article.date}
              readTime={article.readTime}
              category={article.category}
              categoryIcon={article.categoryIcon}
              image={article.image}
            />
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center mt-12">
          <button className="bg-[var(--blog-primary)] hover:bg-[var(--blog-secondary)] text-white px-8 py-4 rounded-full font-semibold text-lg transition-all duration-300 hover-lift">
            Ver Todos os Artigos
          </button>
        </div>
      </div>
    </section>
  );
};

export default FeaturedArticles;

