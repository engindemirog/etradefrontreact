import React, { useState } from 'react';
import { Container, Row, Col, Nav } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { FiArrowRight } from 'react-icons/fi';
import ProductCard from '../products/ProductCard';
import { products } from '../../data/products';
import './FeaturedProducts.css';

const FeaturedProducts = () => {
  const [activeTab, setActiveTab] = useState('all');

  const filterProducts = () => {
    switch(activeTab) {
      case 'bestseller':
        return products.filter(p => p.badge === 'Best Seller' || p.badge === 'Popular');
      case 'new':
        return products.filter(p => p.badge === 'New');
      case 'sale':
        return products.filter(p => p.originalPrice && p.price < p.originalPrice);
      default:
        return products;
    }
  };

  const filteredProducts = filterProducts().slice(0, 8);

  return (
    <section className="featured-products-section section-padding">
      <Container>
        <div className="section-header text-center">
          <span className="section-badge">Curated Selection</span>
          <h2 className="section-title">Featured Products</h2>
          <div className="divider-gold" />
          <p className="section-subtitle">
            Handpicked premium products that define excellence and style
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="product-tabs">
          <Nav variant="pills" className="justify-content-center">
            <Nav.Item>
              <Nav.Link 
                className={activeTab === 'all' ? 'active' : ''} 
                onClick={() => setActiveTab('all')}
              >
                All Products
              </Nav.Link>
            </Nav.Item>
            <Nav.Item>
              <Nav.Link 
                className={activeTab === 'bestseller' ? 'active' : ''} 
                onClick={() => setActiveTab('bestseller')}
              >
                Best Sellers
              </Nav.Link>
            </Nav.Item>
            <Nav.Item>
              <Nav.Link 
                className={activeTab === 'new' ? 'active' : ''} 
                onClick={() => setActiveTab('new')}
              >
                New Arrivals
              </Nav.Link>
            </Nav.Item>
            <Nav.Item>
              <Nav.Link 
                className={activeTab === 'sale' ? 'active' : ''} 
                onClick={() => setActiveTab('sale')}
              >
                On Sale
              </Nav.Link>
            </Nav.Item>
          </Nav>
        </div>

        {/* Products Grid */}
        <Row className="products-grid">
          {filteredProducts.map((product, index) => (
            <Col xl={3} lg={4} md={6} key={product.id} className="mb-4">
              <div 
                className="product-wrapper"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <ProductCard product={product} />
              </div>
            </Col>
          ))}
        </Row>

        {/* View All Button */}
        <div className="text-center mt-5">
          <Link to="/shop" className="btn btn-premium btn-lg">
            View All Products
            <FiArrowRight className="ms-2" />
          </Link>
        </div>
      </Container>
    </section>
  );
};

export default FeaturedProducts;
