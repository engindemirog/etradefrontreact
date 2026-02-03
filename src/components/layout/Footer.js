import React from 'react';
import { Link } from 'react-router-dom';
import { Container, Row, Col, Form, Button, InputGroup } from 'react-bootstrap';
import { FiFacebook, FiTwitter, FiInstagram, FiYoutube, FiMail, FiPhone, FiMapPin } from 'react-icons/fi';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      {/* Newsletter Section */}
      <div className="newsletter-section">
        <Container>
          <Row className="align-items-center">
            <Col lg={6}>
              <h3>Subscribe to Our Newsletter</h3>
              <p>Get exclusive offers, new arrivals & 10% off your first order</p>
            </Col>
            <Col lg={6}>
              <Form className="newsletter-form">
                <InputGroup>
                  <Form.Control
                    type="email"
                    placeholder="Enter your email address"
                  />
                  <Button className="btn-gold">
                    Subscribe
                  </Button>
                </InputGroup>
              </Form>
            </Col>
          </Row>
        </Container>
      </div>

      {/* Main Footer */}
      <div className="footer-main">
        <Container>
          <Row>
            <Col lg={4} md={6} className="mb-4">
              <div className="footer-brand">
                <Link to="/" className="brand-link">
                  <span className="brand-icon">✦</span>
                  <span className="brand-text">LUXE<span className="brand-accent">STORE</span></span>
                </Link>
                <p className="brand-description">
                  Discover premium products curated for those who appreciate quality and elegance. 
                  Experience luxury shopping with exceptional service.
                </p>
                <div className="social-links">
                  <a href="https://facebook.com" target="_blank" rel="noopener noreferrer">
                    <FiFacebook />
                  </a>
                  <a href="https://twitter.com" target="_blank" rel="noopener noreferrer">
                    <FiTwitter />
                  </a>
                  <a href="https://instagram.com" target="_blank" rel="noopener noreferrer">
                    <FiInstagram />
                  </a>
                  <a href="https://youtube.com" target="_blank" rel="noopener noreferrer">
                    <FiYoutube />
                  </a>
                </div>
              </div>
            </Col>

            <Col lg={2} md={6} className="mb-4">
              <h5 className="footer-title">Quick Links</h5>
              <ul className="footer-links">
                <li><Link to="/">Home</Link></li>
                <li><Link to="/shop">Shop All</Link></li>
                <li><Link to="/new-arrivals">New Arrivals</Link></li>
                <li><Link to="/deals">Best Deals</Link></li>
                <li><Link to="/brands">Brands</Link></li>
                <li><Link to="/gift-cards">Gift Cards</Link></li>
              </ul>
            </Col>

            <Col lg={2} md={6} className="mb-4">
              <h5 className="footer-title">Customer Service</h5>
              <ul className="footer-links">
                <li><Link to="/contact">Contact Us</Link></li>
                <li><Link to="/faq">FAQ</Link></li>
                <li><Link to="/shipping">Shipping Info</Link></li>
                <li><Link to="/returns">Returns & Refunds</Link></li>
                <li><Link to="/size-guide">Size Guide</Link></li>
                <li><Link to="/track-order">Track Order</Link></li>
              </ul>
            </Col>

            <Col lg={2} md={6} className="mb-4">
              <h5 className="footer-title">My Account</h5>
              <ul className="footer-links">
                <li><Link to="/login">Sign In</Link></li>
                <li><Link to="/register">Register</Link></li>
                <li><Link to="/account">My Account</Link></li>
                <li><Link to="/orders">Order History</Link></li>
                <li><Link to="/wishlist">Wishlist</Link></li>
                <li><Link to="/cart">Shopping Cart</Link></li>
              </ul>
            </Col>

            <Col lg={2} md={6} className="mb-4">
              <h5 className="footer-title">Contact Info</h5>
              <ul className="footer-contact">
                <li>
                  <FiMapPin className="contact-icon" />
                  <span>123 Premium Street<br />New York, NY 10001</span>
                </li>
                <li>
                  <FiPhone className="contact-icon" />
                  <span>+1 (555) 123-4567</span>
                </li>
                <li>
                  <FiMail className="contact-icon" />
                  <span>support@luxestore.com</span>
                </li>
              </ul>
            </Col>
          </Row>
        </Container>
      </div>

      {/* Footer Features */}
      <div className="footer-features">
        <Container>
          <Row>
            <Col md={3} sm={6} className="feature-item">
              <div className="feature-icon">🚚</div>
              <div className="feature-text">
                <h6>Free Shipping</h6>
                <p>On orders over $100</p>
              </div>
            </Col>
            <Col md={3} sm={6} className="feature-item">
              <div className="feature-icon">🔄</div>
              <div className="feature-text">
                <h6>Easy Returns</h6>
                <p>30-day return policy</p>
              </div>
            </Col>
            <Col md={3} sm={6} className="feature-item">
              <div className="feature-icon">🔒</div>
              <div className="feature-text">
                <h6>Secure Payment</h6>
                <p>100% secure checkout</p>
              </div>
            </Col>
            <Col md={3} sm={6} className="feature-item">
              <div className="feature-icon">💎</div>
              <div className="feature-text">
                <h6>Premium Quality</h6>
                <p>Guaranteed authenticity</p>
              </div>
            </Col>
          </Row>
        </Container>
      </div>

      {/* Footer Bottom */}
      <div className="footer-bottom">
        <Container>
          <Row className="align-items-center">
            <Col md={6}>
              <p className="copyright">
                © 2026 LuxeStore. All rights reserved. Made with ♥ for premium experiences.
              </p>
            </Col>
            <Col md={6}>
              <div className="footer-bottom-links">
                <Link to="/privacy">Privacy Policy</Link>
                <Link to="/terms">Terms of Service</Link>
                <Link to="/cookies">Cookie Policy</Link>
              </div>
            </Col>
          </Row>
          <div className="payment-methods">
            <span>We Accept:</span>
            <div className="payment-icons">
              <span className="payment-icon">💳 Visa</span>
              <span className="payment-icon">💳 Mastercard</span>
              <span className="payment-icon">💳 Amex</span>
              <span className="payment-icon">🅿️ PayPal</span>
              <span className="payment-icon">🍎 Apple Pay</span>
            </div>
          </div>
        </Container>
      </div>
    </footer>
  );
};

export default Footer;
