import React, { useState } from 'react';
import { Card, Badge } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { FiHeart, FiShoppingCart, FiEye, FiStar } from 'react-icons/fi';
import './ProductCard.css';

const ProductCard = ({ product }) => {
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  const discount = product.originalPrice 
    ? Math.round((1 - product.price / product.originalPrice) * 100) 
    : 0;

  const getBadgeClass = (badge) => {
    switch(badge?.toLowerCase()) {
      case 'best seller':
      case 'popular':
        return 'badge-premium';
      case 'new':
        return 'badge-new';
      case 'sale':
      case 'hot':
        return 'badge-sale';
      case 'premium':
      case 'luxury':
        return 'badge-premium';
      default:
        return 'badge-premium';
    }
  };

  return (
    <Card 
      className="product-card hover-lift"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="product-image-wrapper">
        <Link to={`/product/${product.id}`}>
          <img 
            src={product.image} 
            alt={product.name}
            className="product-image"
          />
        </Link>
        
        {/* Badges */}
        <div className="product-badges">
          {product.badge && (
            <Badge className={getBadgeClass(product.badge)}>
              {product.badge}
            </Badge>
          )}
          {discount > 0 && (
            <Badge className="badge-sale">-{discount}%</Badge>
          )}
        </div>

        {/* Wishlist Button */}
        <button 
          className={`wishlist-btn ${isWishlisted ? 'active' : ''}`}
          onClick={() => setIsWishlisted(!isWishlisted)}
        >
          <FiHeart />
        </button>

        {/* Quick Actions */}
        <div className={`quick-actions ${isHovered ? 'visible' : ''}`}>
          <button className="quick-action-btn" title="Quick View">
            <FiEye />
          </button>
          <button className="quick-action-btn add-to-cart" title="Add to Cart">
            <FiShoppingCart />
            <span>Add to Cart</span>
          </button>
        </div>

        {/* Out of Stock Overlay */}
        {!product.inStock && (
          <div className="out-of-stock-overlay">
            <span>Out of Stock</span>
          </div>
        )}
      </div>

      <Card.Body className="product-info">
        <div className="product-category">{product.category}</div>
        <Link to={`/product/${product.id}`}>
          <h5 className="product-name">{product.name}</h5>
        </Link>
        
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
          <span className="rating-value">{product.rating}</span>
          <span className="review-count">({product.reviews} reviews)</span>
        </div>

        {/* Price */}
        <div className="product-price">
          <span className="price-current">${product.price.toFixed(2)}</span>
          {product.originalPrice && (
            <>
              <span className="price-original">${product.originalPrice.toFixed(2)}</span>
              <span className="price-discount">Save ${(product.originalPrice - product.price).toFixed(2)}</span>
            </>
          )}
        </div>
      </Card.Body>
    </Card>
  );
};

export default ProductCard;
