import React, { useState } from 'react';
import { Container, Row, Col, Button, Badge, Tab, Nav } from 'react-bootstrap';
import { useParams, Link } from 'react-router-dom';
import { FiHeart, FiShare2, FiShoppingCart, FiTruck, FiRefreshCw, FiShield, FiMinus, FiPlus, FiStar } from 'react-icons/fi';
import ProductCard from '../components/products/ProductCard';
import { products } from '../data/products';
import './ProductDetailPage.css';

const ProductDetailPage = () => {
  const { id } = useParams();
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [isWishlisted, setIsWishlisted] = useState(false);

  // Find product or use first one as fallback
  const product = products.find(p => p.id === parseInt(id)) || products[0];
  const relatedProducts = products.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4);

  const productImages = [
    product.image,
    "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800",
    "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800",
    "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=800"
  ];

  const discount = product.originalPrice 
    ? Math.round((1 - product.price / product.originalPrice) * 100) 
    : 0;

  return (
    <main className="product-detail-page">
      {/* Breadcrumb */}
      <div className="product-breadcrumb">
        <Container>
          <nav>
            <Link to="/">Home</Link>
            <span>/</span>
            <Link to="/shop">Shop</Link>
            <span>/</span>
            <Link to={`/category/${product.category.toLowerCase()}`}>{product.category}</Link>
            <span>/</span>
            <span>{product.name}</span>
          </nav>
        </Container>
      </div>

      <Container className="product-detail-container">
        <Row>
          {/* Product Gallery */}
          <Col lg={6}>
            <div className="product-gallery">
              <div className="main-image-wrapper">
                <img 
                  src={productImages[selectedImage]} 
                  alt={product.name}
                  className="main-image"
                />
                {product.badge && (
                  <Badge className="product-badge badge-premium">{product.badge}</Badge>
                )}
                {discount > 0 && (
                  <Badge className="discount-badge badge-sale">-{discount}%</Badge>
                )}
              </div>
              <div className="thumbnail-gallery">
                {productImages.map((img, index) => (
                  <button
                    key={index}
                    className={`thumbnail ${selectedImage === index ? 'active' : ''}`}
                    onClick={() => setSelectedImage(index)}
                  >
                    <img src={img} alt={`${product.name} ${index + 1}`} />
                  </button>
                ))}
              </div>
            </div>
          </Col>

          {/* Product Info */}
          <Col lg={6}>
            <div className="product-info-wrapper">
              <div className="product-meta">
                <span className="product-category">{product.category}</span>
                <span className="product-sku">SKU: PRD-{product.id.toString().padStart(5, '0')}</span>
              </div>

              <h1 className="product-title">{product.name}</h1>

              {/* Rating */}
              <div className="product-rating">
                <div className="stars">
                  {[...Array(5)].map((_, i) => (
                    <FiStar 
                      key={i} 
                      className={i < Math.floor(product.rating) ? 'filled' : ''} 
                    />
                  ))}
                </div>
                <span className="rating-text">{product.rating} ({product.reviews} reviews)</span>
              </div>

              {/* Price */}
              <div className="product-price-section">
                <span className="current-price">${product.price.toFixed(2)}</span>
                {product.originalPrice && (
                  <>
                    <span className="original-price">${product.originalPrice.toFixed(2)}</span>
                    <Badge className="save-badge">Save ${(product.originalPrice - product.price).toFixed(2)}</Badge>
                  </>
                )}
              </div>

              <p className="product-description">{product.description}</p>

              {/* Color Selection */}
              <div className="product-option">
                <label>Color:</label>
                <div className="color-options">
                  {['#000000', '#8B4513', '#808080', '#FFFFFF'].map((color, i) => (
                    <button
                      key={i}
                      className={`color-btn ${i === 0 ? 'active' : ''}`}
                      style={{ backgroundColor: color }}
                    />
                  ))}
                </div>
              </div>

              {/* Size Selection */}
              <div className="product-option">
                <label>Size:</label>
                <div className="size-options">
                  {['S', 'M', 'L', 'XL', 'XXL'].map((size, i) => (
                    <button
                      key={size}
                      className={`size-btn ${i === 1 ? 'active' : ''}`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              {/* Quantity */}
              <div className="product-option">
                <label>Quantity:</label>
                <div className="quantity-selector">
                  <button 
                    className="qty-btn"
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  >
                    <FiMinus />
                  </button>
                  <span className="qty-value">{quantity}</span>
                  <button 
                    className="qty-btn"
                    onClick={() => setQuantity(quantity + 1)}
                  >
                    <FiPlus />
                  </button>
                </div>
              </div>

              {/* Actions */}
              <div className="product-actions">
                <Button className="btn-gold btn-lg add-to-cart-btn">
                  <FiShoppingCart className="me-2" />
                  Add to Cart
                </Button>
                <Button className="btn-premium btn-lg buy-now-btn">
                  Buy Now
                </Button>
              </div>

              <div className="secondary-actions">
                <button 
                  className={`action-btn ${isWishlisted ? 'active' : ''}`}
                  onClick={() => setIsWishlisted(!isWishlisted)}
                >
                  <FiHeart />
                  {isWishlisted ? 'In Wishlist' : 'Add to Wishlist'}
                </button>
                <button className="action-btn">
                  <FiShare2 />
                  Share
                </button>
              </div>

              {/* Features */}
              <div className="product-features">
                <div className="feature">
                  <FiTruck className="feature-icon" />
                  <div>
                    <strong>Free Shipping</strong>
                    <span>On orders over $100</span>
                  </div>
                </div>
                <div className="feature">
                  <FiRefreshCw className="feature-icon" />
                  <div>
                    <strong>Easy Returns</strong>
                    <span>30-day return policy</span>
                  </div>
                </div>
                <div className="feature">
                  <FiShield className="feature-icon" />
                  <div>
                    <strong>2 Year Warranty</strong>
                    <span>Full coverage</span>
                  </div>
                </div>
              </div>
            </div>
          </Col>
        </Row>

        {/* Product Tabs */}
        <div className="product-tabs-section">
          <Tab.Container defaultActiveKey="description">
            <Nav variant="tabs" className="product-tab-nav">
              <Nav.Item>
                <Nav.Link eventKey="description">Description</Nav.Link>
              </Nav.Item>
              <Nav.Item>
                <Nav.Link eventKey="specifications">Specifications</Nav.Link>
              </Nav.Item>
              <Nav.Item>
                <Nav.Link eventKey="reviews">Reviews ({product.reviews})</Nav.Link>
              </Nav.Item>
            </Nav>
            <Tab.Content className="product-tab-content">
              <Tab.Pane eventKey="description">
                <div className="tab-description">
                  <h4>Product Description</h4>
                  <p>{product.description}</p>
                  <p>Experience the perfect blend of style and functionality with this premium product. Crafted with meticulous attention to detail, it offers exceptional quality that stands the test of time. Whether you're looking for everyday elegance or a statement piece, this product delivers on all fronts.</p>
                  <h5>Key Features:</h5>
                  <ul>
                    <li>Premium quality materials for lasting durability</li>
                    <li>Ergonomic design for maximum comfort</li>
                    <li>Versatile styling options for any occasion</li>
                    <li>Eco-friendly and sustainable production</li>
                    <li>Comes with premium packaging</li>
                  </ul>
                </div>
              </Tab.Pane>
              <Tab.Pane eventKey="specifications">
                <div className="tab-specifications">
                  <h4>Technical Specifications</h4>
                  <table className="specs-table">
                    <tbody>
                      <tr><td>Brand</td><td>LuxeStore Premium</td></tr>
                      <tr><td>Model</td><td>LS-{product.id.toString().padStart(4, '0')}</td></tr>
                      <tr><td>Material</td><td>Premium Quality</td></tr>
                      <tr><td>Color</td><td>Multiple Options Available</td></tr>
                      <tr><td>Weight</td><td>0.5 kg</td></tr>
                      <tr><td>Dimensions</td><td>25 x 15 x 10 cm</td></tr>
                      <tr><td>Warranty</td><td>2 Years</td></tr>
                    </tbody>
                  </table>
                </div>
              </Tab.Pane>
              <Tab.Pane eventKey="reviews">
                <div className="tab-reviews">
                  <h4>Customer Reviews</h4>
                  <div className="reviews-summary">
                    <div className="rating-big">
                      <span className="rating-number">{product.rating}</span>
                      <div className="stars">
                        {[...Array(5)].map((_, i) => (
                          <FiStar key={i} className={i < Math.floor(product.rating) ? 'filled' : ''} />
                        ))}
                      </div>
                      <span className="total-reviews">{product.reviews} Reviews</span>
                    </div>
                  </div>
                  {/* Sample Reviews */}
                  <div className="review-list">
                    {[
                      { name: 'John D.', rating: 5, text: 'Excellent quality! Exceeded my expectations.', date: 'Jan 15, 2026' },
                      { name: 'Sarah M.', rating: 5, text: 'Beautiful product, fast shipping. Highly recommend!', date: 'Jan 10, 2026' },
                      { name: 'Mike R.', rating: 4, text: 'Great value for money. Minor packaging issue but product is perfect.', date: 'Jan 5, 2026' }
                    ].map((review, i) => (
                      <div key={i} className="review-item">
                        <div className="review-header">
                          <strong>{review.name}</strong>
                          <span className="review-date">{review.date}</span>
                        </div>
                        <div className="review-stars">
                          {[...Array(5)].map((_, j) => (
                            <FiStar key={j} className={j < review.rating ? 'filled' : ''} />
                          ))}
                        </div>
                        <p>{review.text}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </Tab.Pane>
            </Tab.Content>
          </Tab.Container>
        </div>

        {/* Related Products */}
        <section className="related-products">
          <h3 className="section-title">You May Also Like</h3>
          <Row>
            {relatedProducts.map(prod => (
              <Col lg={3} md={6} key={prod.id} className="mb-4">
                <ProductCard product={prod} />
              </Col>
            ))}
          </Row>
        </section>
      </Container>
    </main>
  );
};

export default ProductDetailPage;
