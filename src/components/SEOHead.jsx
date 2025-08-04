import React from 'react';
import { Helmet } from 'react-helmet-async';

const SEOHead = ({ 
  title = "Missão Abraço de Misericórdia - Blog Cristão",
  description = "Um espaço de reflexão, oração e crescimento espiritual. Descubra a misericórdia de Deus através de reflexões bíblicas, orientações para vida cristã e guias de oração.",
  keywords = "blog cristão, reflexões bíblicas, vida cristã, oração, espiritualidade, misericórdia, fé, Jesus Cristo, católico, evangelização",
  image = "/logo_principal.png",
  url = "https://abracodemisericordia.com",
  type = "website",
  author = "Missão Abraço de Misericórdia"
}) => {
  return (
    <Helmet>
      {/* Basic Meta Tags */}
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="keywords" content={keywords} />
      <meta name="author" content={author} />
      <meta name="robots" content="index, follow" />
      <meta name="language" content="pt-BR" />
      <meta name="revisit-after" content="7 days" />
      
      {/* Open Graph / Facebook */}
      <meta property="og:type" content={type} />
      <meta property="og:url" content={url} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={image} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:site_name" content="Missão Abraço de Misericórdia" />
      <meta property="og:locale" content="pt_BR" />
      
      {/* Twitter */}
      <meta property="twitter:card" content="summary_large_image" />
      <meta property="twitter:url" content={url} />
      <meta property="twitter:title" content={title} />
      <meta property="twitter:description" content={description} />
      <meta property="twitter:image" content={image} />
      <meta property="twitter:creator" content="@abracodemisericordia" />
      
      {/* Additional SEO Tags */}
      <meta name="theme-color" content="#2C5F2D" />
      <meta name="msapplication-TileColor" content="#2C5F2D" />
      <meta name="apple-mobile-web-app-capable" content="yes" />
      <meta name="apple-mobile-web-app-status-bar-style" content="default" />
      <meta name="apple-mobile-web-app-title" content="Abraço de Misericórdia" />
      
      {/* Canonical URL */}
      <link rel="canonical" href={url} />
      
      {/* Favicon */}
      <link rel="icon" type="image/x-icon" href="/favicon.ico" />
      <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
      <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
      <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />
      
      {/* Google Fonts */}
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="true" />
      <link 
        href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Source+Serif+Pro:wght@400;600;700&family=Playfair+Display:wght@400;500;600;700&display=swap" 
        rel="stylesheet" 
      />
      
      {/* Structured Data - Organization */}
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Organization",
          "name": "Missão Abraço de Misericórdia",
          "alternateName": "Mission Embrace of Mercy",
          "url": "https://abracodemisericordia.com",
          "logo": "https://abracodemisericordia.com/logo_principal.png",
          "description": "Grupo católico dedicado a compartilhar a misericórdia de Deus através de reflexões bíblicas, orientações espirituais e vivência cristã autêntica.",
          "sameAs": [
            "https://www.facebook.com/abracodemisericordia",
            "https://www.instagram.com/abracodemisericordia",
            "https://www.youtube.com/@abracodemisericordia"
          ],
          "contactPoint": {
            "@type": "ContactPoint",
            "telephone": "+55-11-99999-9999",
            "contactType": "customer service",
            "availableLanguage": "Portuguese"
          },
          "address": {
            "@type": "PostalAddress",
            "addressLocality": "São Paulo",
            "addressRegion": "SP",
            "addressCountry": "BR"
          }
        })}
      </script>
      
      {/* Structured Data - Website */}
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "WebSite",
          "name": "Missão Abraço de Misericórdia",
          "url": "https://abracodemisericordia.com",
          "description": "Blog cristão com reflexões bíblicas, orientações para vida cristã e guias de oração para crescimento espiritual.",
          "publisher": {
            "@type": "Organization",
            "name": "Missão Abraço de Misericórdia"
          },
          "potentialAction": {
            "@type": "SearchAction",
            "target": "https://abracodemisericordia.com/busca?q={search_term_string}",
            "query-input": "required name=search_term_string"
          }
        })}
      </script>
    </Helmet>
  );
};

export default SEOHead;

