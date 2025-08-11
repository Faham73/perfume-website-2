import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { FaStar, FaShoppingCart, FaEye } from 'react-icons/fa';
import './Home.css';

const Home = () => {
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [bestsellerProducts, setBestsellerProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const [featuredRes, bestsellerRes] = await Promise.all([
          axios.get('/api/products/featured'),
          axios.get('/api/products/bestsellers')
        ]);

        setFeaturedProducts(featuredRes.data.products);
        setBestsellerProducts(bestsellerRes.data.products);
      } catch (error) {
        console.error('Error fetching products:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  const ProductCard = ({ product }) => (
    <div className="product-card">
      <div className="product-image">
        <img src={product.images[0]?.url || '/placeholder.jpg'} alt={product.name} />
        <div className="product-overlay">
          <Link to={`/products/${product._id}`} className="view-btn">
            <FaEye />
          </Link>
        </div>
      </div>
      <div className="product-info">
        <h3>{product.name}</h3>
        <p className="brand">{product.brand}</p>
        <div className="price-section">
          {product.oldPrice && product.oldPrice > product.price ? (
            <>
              <span className="old-price">${product.oldPrice}</span>
              <span className="current-price">${product.price}</span>
              <span className="discount">-{Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100)}%</span>
            </>
          ) : (
            <span className="current-price">${product.price}</span>
          )}
        </div>
        <div className="rating">
          <FaStar className="star" />
          <span>{product.ratings.toFixed(1)} ({product.numOfReviews})</span>
        </div>
      </div>
    </div>
  );

  if (loading) {
    return (
      <div className="loading">
        <div className="spinner"></div>
      </div>
    );
  }

  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h1>Discover Luxury Fragrances</h1>
          <p>Explore our exclusive collection of premium perfumes for every occasion</p>
          <Link to="/products" className="cta-button">
            Shop Now
          </Link>
        </div>
      </section>

      {/* Featured Products */}
      <section className="featured-section">
        <div className="container">
          <div className="section-header">
            <h2>Featured Products</h2>
            <p>Handpicked luxury fragrances for the discerning customer</p>
          </div>
          <div className="products-grid">
            {featuredProducts.map(product => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
          <div className="text-center">
            <Link to="/products" className="view-all-btn">
              View All Products
            </Link>
          </div>
        </div>
      </section>

      {/* Bestsellers */}
      <section className="bestsellers-section">
        <div className="container">
          <div className="section-header">
            <h2>Bestsellers</h2>
            <p>Our most popular fragrances loved by customers worldwide</p>
          </div>
          <div className="products-grid">
            {bestsellerProducts.map(product => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="categories-section">
        <div className="container">
          <div className="section-header">
            <h2>Shop by Category</h2>
            <p>Find the perfect fragrance for your style</p>
          </div>
          <div className="categories-grid">
            <div className="category-card men">
              <h3>Men's Fragrances</h3>
              <p>Sophisticated scents for the modern gentleman</p>
              <Link to="/products?category=Men" className="category-link">
                Shop Men's
              </Link>
            </div>
            <div className="category-card women">
              <h3>Women's Fragrances</h3>
              <p>Elegant perfumes for the confident woman</p>
              <Link to="/products?category=Women" className="category-link">
                Shop Women's
              </Link>
            </div>
            <div className="category-card unisex">
              <h3>Unisex Fragrances</h3>
              <p>Versatile scents for everyone</p>
              <Link to="/products?category=Unisex" className="category-link">
                Shop Unisex
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="newsletter-section">
        <div className="container">
          <div className="newsletter-content">
            <h2>Stay Updated</h2>
            <p>Subscribe to our newsletter for exclusive offers and new arrivals</p>
            <form className="newsletter-form">
              <input
                type="email"
                placeholder="Enter your email"
                className="newsletter-input"
              />
              <button type="submit" className="newsletter-btn">
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
