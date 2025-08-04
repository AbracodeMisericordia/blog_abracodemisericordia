import React from 'react';
import './App.css';
import SEOHead from './components/SEOHead';
import Header from './components/Header';
import Hero from './components/Hero';
import Categories from './components/Categories';
import FeaturedArticles from './components/FeaturedArticles';
import Newsletter from './components/Newsletter';
import Footer from './components/Footer';

function App() {
  return (
    <div className="App">
      <SEOHead />
      <Header />
      <main>
        <Hero />
        <Categories />
        <FeaturedArticles />
        <Newsletter />
      </main>
      <Footer />
    </div>
  );
}

export default App;

