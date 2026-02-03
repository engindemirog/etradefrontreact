import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { categories } from '../../data/products';
import './Categories.css';

const Categories = () => {
  return (
    <section className="categories-section section-padding">
      <Container>
        <div className="section-header text-center">
          <span className="section-badge">Explore</span>
          <h2 className="section-title">Shop by Category</h2>
          <div className="divider-gold" />
          <p className="section-subtitle">
            Browse our curated collection of premium products across all categories
          </p>
        </div>

        <Row className="categories-grid">
          {categories.map((category, index) => (
            <Col lg={4} md={6} key={category.id} className="mb-4">
              <Link to={`/category/${category.id}`} className={`category-card category-card-${index + 1}`}>
                <div className="category-image">
                  <img src={category.image} alt={category.name} />
                  <div className="category-overlay" />
                </div>
                <div className="category-content">
                  <span className="category-count">{category.productCount} Products</span>
                  <h3 className="category-name">{category.name}</h3>
                  <p className="category-description">{category.description}</p>
                  <span className="category-link">
                    Shop Now
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M5 12h14M12 5l7 7-7 7"/>
                    </svg>
                  </span>
                </div>
              </Link>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
};

export default Categories;
