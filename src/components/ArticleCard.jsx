import React from 'react';
import { Calendar, Clock, ArrowRight } from 'lucide-react';

const ArticleCard = ({ 
  title, 
  excerpt, 
  date, 
  readTime, 
  category, 
  image, 
  categoryIcon: CategoryIcon 
}) => {
  return (
    <article className="bg-white rounded-xl shadow-lg overflow-hidden hover-lift transition-all duration-300 group">
      {/* Image */}
      <div className="relative h-48 bg-gradient-to-br from-[var(--blog-primary)] to-[var(--blog-secondary)] overflow-hidden">
        {image ? (
          <img 
            src={image} 
            alt={title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            {CategoryIcon && <CategoryIcon size={48} className="text-white opacity-80" />}
          </div>
        )}
        
        {/* Category Badge */}
        <div className="absolute top-4 left-4">
          <span className="bg-white bg-opacity-90 text-[var(--blog-primary)] px-3 py-1 rounded-full text-sm font-semibold">
            {category}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        <h3 className="text-xl font-bold blog-primary mb-3 line-clamp-2 group-hover:text-[var(--blog-secondary)] transition-colors">
          {title}
        </h3>
        
        <p className="text-gray-600 mb-4 line-clamp-3 leading-relaxed">
          {excerpt}
        </p>

        {/* Meta Information */}
        <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-1">
              <Calendar size={16} />
              <span>{date}</span>
            </div>
            <div className="flex items-center space-x-1">
              <Clock size={16} />
              <span>{readTime} min</span>
            </div>
          </div>
        </div>

        {/* Read More Button */}
        <button className="flex items-center space-x-2 text-[var(--blog-primary)] hover:text-[var(--blog-secondary)] font-semibold group-hover:translate-x-1 transition-all duration-200">
          <span>Ler mais</span>
          <ArrowRight size={16} />
        </button>
      </div>
    </article>
  );
};

export default ArticleCard;

