import React, { useState } from 'react';
import { Container, Row, Col, Form, Dropdown, Button, Badge } from 'react-bootstrap';
import { FiGrid, FiList, FiFilter, FiChevronDown } from 'react-icons/fi';
import ProductCard from '../components/products/ProductCard';
import { products } from '../data/products';
import './ShopPage.css';

const ShopPage = () => {
  const [viewMode, setViewMode] = useState('grid');
  const [sortBy, setSortBy] = useState('featured');
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [showFilters, setShowFilters] = useState(false);

  const categories = ['Electronics', 'Fashion', 'Accessories', 'Home & Living'];
  const priceRanges = [
    { label: 'Under $100', min: 0, max: 100 },
    { label: '$100 - $300', min: 100, max: 300 },
    { label: '$300 - $500', min: 300, max: 500 },
    { label: 'Over $500', min: 500, max: 10000 }
  ];

  const sortOptions = [
    { value: 'featured', label: 'Featured' },
    { value: 'newest', label: 'Newest' },
    { value: 'price-low', label: 'Price: Low to High' },
    { value: 'price-high', label: 'Price: High to Low' },
    { value: 'rating', label: 'Top Rated' }
  ];

  const toggleCategory = (category) => {
    setSelectedCategories(prev => 
      prev.includes(category) 
        ? prev.filter(c => c !== category)
        : [...prev, category]
    );
  };

  return (
    <main className="shop-page">
      {/* Shop Header */}
      <section className="shop-header">
        <Container>
          <div className="shop-header-content">
            <h1>Shop All Products</h1>
            <p>Discover our curated collection of premium products</p>
            <nav className="breadcrumb-nav">
              <a href="/">Home</a>
              <span>/</span>
              <span>Shop</span>
            </nav>
          </div>
        </Container>
      </section>

      <Container className="shop-container">
        <Row>
          {/* Sidebar Filters */}
          <Col lg={3} className={`shop-sidebar ${showFilters ? 'show' : ''}`}>
            <div className="sidebar-header d-lg-none">
              <h5>Filters</h5>
              <button className="close-filters" onClick={() => setShowFilters(false)}>
                ✕
              </button>
            </div>

            {/* Categories Filter */}
            <div className="filter-section">
              <h5 className="filter-title">Categories</h5>
              <div className="filter-options">
                {categories.map(category => (
                  <Form.Check
                    key={category}
                    type="checkbox"
                    id={`category-${category}`}
                    label={category}
                    checked={selectedCategories.includes(category)}
                    onChange={() => toggleCategory(category)}
                    className="filter-checkbox"
                  />
                ))}
              </div>
            </div>

            {/* Price Filter */}
            <div className="filter-section">
              <h5 className="filter-title">Price Range</h5>
              <div className="filter-options">
                {priceRanges.map((range, index) => (
                  <Form.Check
                    key={index}
                    type="radio"
                    id={`price-${index}`}
                    name="priceRange"
                    label={range.label}
                    className="filter-checkbox"
                  />
                ))}
              </div>
            </div>

            {/* Rating Filter */}
            <div className="filter-section">
              <h5 className="filter-title">Rating</h5>
              <div className="filter-options">
                {[5, 4, 3, 2].map(rating => (
                  <Form.Check
                    key={rating}
                    type="checkbox"
                    id={`rating-${rating}`}
                    label={
                      <span className="rating-label">
                        {'★'.repeat(rating)}{'☆'.repeat(5 - rating)} & Up
                      </span>
                    }
                    className="filter-checkbox"
                  />
                ))}
              </div>
            </div>

            {/* Color Filter */}
            <div className="filter-section">
              <h5 className="filter-title">Colors</h5>
              <div className="color-options">
                {['#000000', '#ffffff', '#c0392b', '#2980b9', '#27ae60', '#f39c12'].map(color => (
                  <button
                    key={color}
                    className="color-btn"
                    style={{ backgroundColor: color }}
                  />
                ))}
              </div>
            </div>

            {/* Clear Filters */}
            <Button className="btn-outline-premium w-100 mt-4">
              Clear All Filters
            </Button>
          </Col>

          {/* Products Grid */}
          <Col lg={9}>
            {/* Toolbar */}
            <div className="shop-toolbar">
              <div className="toolbar-left">
                <Button 
                  className="filter-toggle d-lg-none"
                  onClick={() => setShowFilters(true)}
                >
                  <FiFilter />
                  Filters
                </Button>
                <span className="products-count">
                  Showing <strong>{products.length}</strong> products
                </span>
              </div>

              <div className="toolbar-right">
                {/* Sort Dropdown */}
                <Dropdown className="sort-dropdown">
                  <Dropdown.Toggle variant="light">
                    Sort by: {sortOptions.find(o => o.value === sortBy)?.label}
                    <FiChevronDown className="ms-2" />
                  </Dropdown.Toggle>
                  <Dropdown.Menu>
                    {sortOptions.map(option => (
                      <Dropdown.Item 
                        key={option.value}
                        active={sortBy === option.value}
                        onClick={() => setSortBy(option.value)}
                      >
                        {option.label}
                      </Dropdown.Item>
                    ))}
                  </Dropdown.Menu>
                </Dropdown>

                {/* View Mode Toggle */}
                <div className="view-toggle">
                  <button 
                    className={`view-btn ${viewMode === 'grid' ? 'active' : ''}`}
                    onClick={() => setViewMode('grid')}
                  >
                    <FiGrid />
                  </button>
                  <button 
                    className={`view-btn ${viewMode === 'list' ? 'active' : ''}`}
                    onClick={() => setViewMode('list')}
                  >
                    <FiList />
                  </button>
                </div>
              </div>
            </div>

            {/* Active Filters */}
            {selectedCategories.length > 0 && (
              <div className="active-filters">
                {selectedCategories.map(cat => (
                  <Badge key={cat} className="filter-badge">
                    {cat}
                    <button onClick={() => toggleCategory(cat)}>✕</button>
                  </Badge>
                ))}
              </div>
            )}

            {/* Products */}
            <Row className={`products-grid ${viewMode}`}>
              {products.map((product) => (
                <Col 
                  key={product.id} 
                  lg={viewMode === 'grid' ? 4 : 12} 
                  md={viewMode === 'grid' ? 6 : 12}
                  className="mb-4"
                >
                  <ProductCard product={product} />
                </Col>
              ))}
            </Row>

            {/* Pagination */}
            <div className="shop-pagination">
              <button className="page-btn" disabled>Previous</button>
              <div className="page-numbers">
                <button className="page-number active">1</button>
                <button className="page-number">2</button>
                <button className="page-number">3</button>
                <span className="page-ellipsis">...</span>
                <button className="page-number">10</button>
              </div>
              <button className="page-btn">Next</button>
            </div>
          </Col>
        </Row>
      </Container>
    </main>
  );
};

export default ShopPage;
