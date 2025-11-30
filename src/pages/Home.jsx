// src/pages/Home.jsx

import React from 'react';

// New component for the dynamic hero section
const HeroCarousel = () => {
  const slides = [
    {
      title: "Radiant Skin Starts Here",
      subtitle: "Discover our award-winning Serums & Toners.",
      image: "https://images-static.nykaa.com/uploads/1c2653cd-1d00-41a3-87bf-fafff7e1429c.jpg?tr=cm-pad_resize,w-600",
      theme: "#ffc8d5",
    },
    {
      title: "Bold Lips, Zero Limits",
      subtitle: "Shop the new Velvet Matte Lipstick Collection.",
      image: "https://exchange4media.gumlet.io/news-photo/146919-malaika.jpg",
      theme: "#f794a4",
    },
    {
      title: "Hair Transformation",
      subtitle: "Free deep conditioner with every shampoo purchase.",
      image: "https://via.placeholder.com/1200x500?text=Model+with+Shiny+Hair",
      theme: "#d0a0b0",
    },
  ];

  
  const slide = slides[1];

  return (
    <header className="hero-carousel" style={{ backgroundImage: `url(${slide.image})` }}>
      <div className="hero-overlay">
        <h1 className="animated-title">{slide.title}</h1>
        <p className="animated-subtitle">{slide.subtitle}</p>
        <button className="cta-button">
          Shop New Arrivals
        </button>
      </div>
    </header>
  );
};

const Home = ({ navigate, products }) => {
 
  const featured = products.slice(0, 6); 

  return (
    <div className="home-page">
      <HeroCarousel />
      <section className="featured-products">
        <h2>🔥 Bestselling Essentials</h2>
        <p className="section-description">Loved by thousands. See what the hype is about!</p>
        <div className="product-grid">
          {featured.map((product) => (
            <div key={product.id} className="featured-card hover-lift">
              <img src={product.image} alt={product.name} />
              <h3>{product.name}</h3>
              <p className="featured-price">${product.price.toFixed(2)}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="hero-banner">
        <div className="banner-text">
            <h2>The Secret to Radiant Skin</h2>
            <p>Don't miss out on our limited edition, ultra-concentrated formulas.</p>
        </div>
        <button className="cta-button" onClick={() => navigate('products')}>
          Explore Collection
        </button>
      </section>
      
    </div>
  );
};

export default Home;