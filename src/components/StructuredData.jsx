import React from 'react';
import { Helmet } from 'react-helmet-async';

const StructuredData = ({ 
  type = "BlogPosting",
  title,
  description,
  author = "Missão Abraço de Misericórdia",
  datePublished,
  dateModified,
  image,
  url,
  category,
  keywords = [],
  readingTime
}) => {
  
  const articleStructuredData = {
    "@context": "https://schema.org",
    "@type": type,
    "headline": title,
    "description": description,
    "image": image ? [image] : ["https://abracodemisericordia.com/logo_principal.png"],
    "datePublished": datePublished,
    "dateModified": dateModified || datePublished,
    "author": {
      "@type": "Organization",
      "name": author,
      "url": "https://abracodemisericordia.com"
    },
    "publisher": {
      "@type": "Organization",
      "name": "Missão Abraço de Misericórdia",
      "logo": {
        "@type": "ImageObject",
        "url": "https://abracodemisericordia.com/logo_principal.png",
        "width": 512,
        "height": 512
      }
    },
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": url
    },
    "url": url,
    "articleSection": category,
    "keywords": keywords.join(", "),
    "wordCount": readingTime ? readingTime * 200 : undefined, // Estimativa: 200 palavras por minuto
    "timeRequired": readingTime ? `PT${readingTime}M` : undefined,
    "inLanguage": "pt-BR",
    "isAccessibleForFree": true,
    "genre": "Religião e Espiritualidade"
  };

  const breadcrumbStructuredData = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Início",
        "item": "https://abracodemisericordia.com"
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": category || "Artigos",
        "item": `https://abracodemisericordia.com/categoria/${category?.toLowerCase().replace(/\s+/g, '-')}`
      },
      {
        "@type": "ListItem",
        "position": 3,
        "name": title,
        "item": url
      }
    ]
  };

  return (
    <Helmet>
      {/* Article Structured Data */}
      <script type="application/ld+json">
        {JSON.stringify(articleStructuredData)}
      </script>
      
      {/* Breadcrumb Structured Data */}
      <script type="application/ld+json">
        {JSON.stringify(breadcrumbStructuredData)}
      </script>
    </Helmet>
  );
};

export default StructuredData;

