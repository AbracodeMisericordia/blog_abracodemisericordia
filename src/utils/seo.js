// Utilitários para SEO

/**
 * Gera slug amigável para URLs
 * @param {string} text - Texto para converter em slug
 * @returns {string} - Slug formatado
 */
export const generateSlug = (text) => {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '') // Remove acentos
    .replace(/[^a-z0-9\s-]/g, '') // Remove caracteres especiais
    .replace(/\s+/g, '-') // Substitui espaços por hífens
    .replace(/-+/g, '-') // Remove hífens duplicados
    .trim('-'); // Remove hífens do início e fim
};

/**
 * Gera meta description otimizada
 * @param {string} content - Conteúdo do artigo
 * @param {number} maxLength - Tamanho máximo (padrão: 160)
 * @returns {string} - Meta description
 */
export const generateMetaDescription = (content, maxLength = 160) => {
  // Remove HTML tags e quebras de linha
  const cleanContent = content
    .replace(/<[^>]*>/g, '')
    .replace(/\n/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  
  if (cleanContent.length <= maxLength) {
    return cleanContent;
  }
  
  // Corta no último espaço antes do limite
  const truncated = cleanContent.substring(0, maxLength);
  const lastSpace = truncated.lastIndexOf(' ');
  
  return lastSpace > 0 
    ? truncated.substring(0, lastSpace) + '...'
    : truncated + '...';
};

/**
 * Gera palavras-chave baseadas no conteúdo
 * @param {string} title - Título do artigo
 * @param {string} content - Conteúdo do artigo
 * @param {string} category - Categoria do artigo
 * @returns {string[]} - Array de palavras-chave
 */
export const generateKeywords = (title, content, category) => {
  const baseKeywords = [
    'blog cristão',
    'reflexões bíblicas',
    'vida cristã',
    'oração',
    'espiritualidade',
    'fé',
    'Jesus Cristo',
    'misericórdia',
    'católico'
  ];
  
  // Adiciona palavras do título
  const titleWords = title
    .toLowerCase()
    .split(' ')
    .filter(word => word.length > 3)
    .slice(0, 3);
  
  // Adiciona categoria
  const categoryKeywords = category ? [category.toLowerCase()] : [];
  
  // Combina todas as palavras-chave
  const allKeywords = [...baseKeywords, ...titleWords, ...categoryKeywords];
  
  // Remove duplicatas e retorna
  return [...new Set(allKeywords)];
};

/**
 * Calcula tempo estimado de leitura
 * @param {string} content - Conteúdo do artigo
 * @param {number} wordsPerMinute - Palavras por minuto (padrão: 200)
 * @returns {number} - Tempo em minutos
 */
export const calculateReadingTime = (content, wordsPerMinute = 200) => {
  const cleanContent = content.replace(/<[^>]*>/g, '');
  const wordCount = cleanContent.split(/\s+/).length;
  const readingTime = Math.ceil(wordCount / wordsPerMinute);
  
  return Math.max(1, readingTime); // Mínimo de 1 minuto
};

/**
 * Gera URL canônica
 * @param {string} slug - Slug do artigo
 * @param {string} baseUrl - URL base do site
 * @returns {string} - URL canônica
 */
export const generateCanonicalUrl = (slug, baseUrl = 'https://abracodemisericordia.com') => {
  return `${baseUrl}/artigos/${slug}`;
};

/**
 * Gera dados estruturados para artigo
 * @param {Object} article - Dados do artigo
 * @returns {Object} - Dados estruturados
 */
export const generateArticleStructuredData = (article) => {
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "headline": article.title,
    "description": article.description,
    "image": article.image || "https://abracodemisericordia.com/logo_principal.png",
    "datePublished": article.datePublished,
    "dateModified": article.dateModified || article.datePublished,
    "author": {
      "@type": "Organization",
      "name": "Missão Abraço de Misericórdia",
      "url": "https://abracodemisericordia.com"
    },
    "publisher": {
      "@type": "Organization",
      "name": "Missão Abraço de Misericórdia",
      "logo": {
        "@type": "ImageObject",
        "url": "https://abracodemisericordia.com/logo_principal.png"
      }
    },
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": article.url
    },
    "articleSection": article.category,
    "keywords": article.keywords?.join(", "),
    "inLanguage": "pt-BR"
  };
};

/**
 * Valida e otimiza título para SEO
 * @param {string} title - Título original
 * @param {number} maxLength - Tamanho máximo (padrão: 60)
 * @returns {string} - Título otimizado
 */
export const optimizeTitle = (title, maxLength = 60) => {
  if (title.length <= maxLength) {
    return title;
  }
  
  // Tenta cortar em uma palavra completa
  const truncated = title.substring(0, maxLength);
  const lastSpace = truncated.lastIndexOf(' ');
  
  return lastSpace > 0 
    ? truncated.substring(0, lastSpace) + '...'
    : truncated + '...';
};

/**
 * Gera sitemap entry para um artigo
 * @param {Object} article - Dados do artigo
 * @returns {Object} - Entry do sitemap
 */
export const generateSitemapEntry = (article) => {
  return {
    url: article.url,
    lastModified: article.dateModified || article.datePublished,
    changeFrequency: 'monthly',
    priority: article.featured ? 0.8 : 0.6
  };
};

/**
 * Extrai texto limpo de HTML
 * @param {string} html - HTML content
 * @returns {string} - Texto limpo
 */
export const extractTextFromHTML = (html) => {
  return html
    .replace(/<[^>]*>/g, '') // Remove HTML tags
    .replace(/&nbsp;/g, ' ') // Replace &nbsp; with space
    .replace(/&[a-zA-Z0-9#]+;/g, '') // Remove HTML entities
    .replace(/\s+/g, ' ') // Replace multiple spaces with single space
    .trim();
};

/**
 * Valida dados de SEO
 * @param {Object} seoData - Dados de SEO
 * @returns {Object} - Resultado da validação
 */
export const validateSEOData = (seoData) => {
  const errors = [];
  const warnings = [];
  
  // Validações obrigatórias
  if (!seoData.title) {
    errors.push('Título é obrigatório');
  } else if (seoData.title.length > 60) {
    warnings.push('Título muito longo (máximo 60 caracteres)');
  }
  
  if (!seoData.description) {
    errors.push('Meta description é obrigatória');
  } else if (seoData.description.length > 160) {
    warnings.push('Meta description muito longa (máximo 160 caracteres)');
  }
  
  if (!seoData.url) {
    errors.push('URL é obrigatória');
  }
  
  // Validações de qualidade
  if (seoData.keywords && seoData.keywords.length === 0) {
    warnings.push('Nenhuma palavra-chave definida');
  }
  
  return {
    isValid: errors.length === 0,
    errors,
    warnings
  };
};

