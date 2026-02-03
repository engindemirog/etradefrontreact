import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Container, Nav, Navbar as BsNavbar, Badge, Dropdown, Form, InputGroup } from 'react-bootstrap';
import { FiSearch, FiHeart, FiShoppingCart, FiUser, FiMenu, FiSettings } from 'react-icons/fi';
import './Navbar.css';

const Navbar = ({ cartItemCount = 3, wishlistCount = 5 }) => {
  const [scrolled, setScrolled] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      {/* Top Bar */}
      <div className="top-bar">
        <Container>
          <div className="d-flex justify-content-between align-items-center">
            <div className="top-bar-left">
              <span>🚚 Free Shipping on Orders Over $100</span>
            </div>
            <div className="top-bar-right d-none d-md-flex">
              <a href="/track-order">Track Order</a>
              <span className="divider">|</span>
              <a href="/help">Help & Support</a>
              <span className="divider">|</span>
              <Dropdown className="language-dropdown">
                <Dropdown.Toggle variant="link" id="language-dropdown">
                  🇺🇸 EN
                </Dropdown.Toggle>
                <Dropdown.Menu>
                  <Dropdown.Item>🇺🇸 English</Dropdown.Item>
                  <Dropdown.Item>🇹🇷 Türkçe</Dropdown.Item>
                  <Dropdown.Item>🇩🇪 Deutsch</Dropdown.Item>
                </Dropdown.Menu>
              </Dropdown>
            </div>
          </div>
        </Container>
      </div>

      {/* Main Navbar */}
      <BsNavbar 
        expand="lg" 
        className={`main-navbar ${scrolled ? 'scrolled' : ''}`}
        fixed="top"
        style={{ top: scrolled ? '0' : '36px' }}
      >
        <Container>
          <Link to="/" className="navbar-brand">
            <span className="brand-icon">✦</span>
            <span className="brand-text">LUXE<span className="brand-accent">STORE</span></span>
          </Link>

          <BsNavbar.Toggle aria-controls="main-nav">
            <FiMenu />
          </BsNavbar.Toggle>

          <BsNavbar.Collapse id="main-nav">
            <Nav className="mx-auto main-nav-links">
              <Nav.Link 
                as={Link} 
                to="/" 
                className={location.pathname === '/' ? 'active' : ''}
              >
                Home
              </Nav.Link>
              <Nav.Link 
                as={Link} 
                to="/shop" 
                className={location.pathname === '/shop' ? 'active' : ''}
              >
                Shop
              </Nav.Link>
              <Dropdown as="div" className="nav-item">
                <Dropdown.Toggle as={Nav.Link} className="nav-dropdown-toggle">
                  Categories
                </Dropdown.Toggle>
                <Dropdown.Menu className="mega-menu">
                  <div className="mega-menu-content">
                    <div className="mega-menu-column">
                      <h6>Electronics</h6>
                      <a href="/category/smartphones">Smartphones</a>
                      <a href="/category/laptops">Laptops</a>
                      <a href="/category/headphones">Headphones</a>
                      <a href="/category/cameras">Cameras</a>
                    </div>
                    <div className="mega-menu-column">
                      <h6>Fashion</h6>
                      <a href="/category/mens">Men's Wear</a>
                      <a href="/category/womens">Women's Wear</a>
                      <a href="/category/shoes">Shoes</a>
                      <a href="/category/bags">Bags</a>
                    </div>
                    <div className="mega-menu-column">
                      <h6>Accessories</h6>
                      <a href="/category/watches">Watches</a>
                      <a href="/category/jewelry">Jewelry</a>
                      <a href="/category/sunglasses">Sunglasses</a>
                      <a href="/category/belts">Belts</a>
                    </div>
                    <div className="mega-menu-promo">
                      <div className="promo-card">
                        <span className="promo-badge">New Arrival</span>
                        <h5>Spring Collection 2026</h5>
                        <p>Up to 40% Off</p>
                        <Link to="/shop" className="btn btn-gold btn-sm">Shop Now</Link>
                      </div>
                    </div>
                  </div>
                </Dropdown.Menu>
              </Dropdown>
              <Nav.Link 
                as={Link} 
                to="/deals" 
                className={location.pathname === '/deals' ? 'active' : ''}
              >
                <span className="deals-badge">Hot</span>
                Deals
              </Nav.Link>
              <Nav.Link 
                as={Link} 
                to="/new-arrivals" 
                className={location.pathname === '/new-arrivals' ? 'active' : ''}
              >
                New Arrivals
              </Nav.Link>
              <Nav.Link 
                as={Link} 
                to="/contact" 
                className={location.pathname === '/contact' ? 'active' : ''}
              >
                Contact
              </Nav.Link>
              <Dropdown as="div" className="nav-item">
                <Dropdown.Toggle as={Nav.Link} className="nav-dropdown-toggle admin-link">
                  <FiSettings className="me-1" />
                  Admin
                </Dropdown.Toggle>
                <Dropdown.Menu className="admin-dropdown">
                  <Dropdown.Item as={Link} to="/admin/products/add">
                    Ürün Ekle
                  </Dropdown.Item>
                </Dropdown.Menu>
              </Dropdown>
            </Nav>

            <div className="nav-icons">
              <button 
                className="nav-icon-btn"
                onClick={() => setSearchOpen(!searchOpen)}
              >
                <FiSearch />
              </button>
              <Link to="/wishlist" className="nav-icon-btn">
                <FiHeart />
                {wishlistCount > 0 && (
                  <Badge className="icon-badge">{wishlistCount}</Badge>
                )}
              </Link>
              <Link to="/cart" className="nav-icon-btn cart-icon">
                <FiShoppingCart />
                {cartItemCount > 0 && (
                  <Badge className="icon-badge">{cartItemCount}</Badge>
                )}
              </Link>
              <Dropdown align="end" className="user-dropdown">
                <Dropdown.Toggle as="button" className="nav-icon-btn">
                  <FiUser />
                </Dropdown.Toggle>
                <Dropdown.Menu>
                  <Dropdown.Item as={Link} to="/account">My Account</Dropdown.Item>
                  <Dropdown.Item as={Link} to="/orders">My Orders</Dropdown.Item>
                  <Dropdown.Item as={Link} to="/wishlist">Wishlist</Dropdown.Item>
                  <Dropdown.Divider />
                  <Dropdown.Item as={Link} to="/login">Sign In</Dropdown.Item>
                  <Dropdown.Item as={Link} to="/register">Register</Dropdown.Item>
                </Dropdown.Menu>
              </Dropdown>
            </div>
          </BsNavbar.Collapse>
        </Container>
      </BsNavbar>

      {/* Search Overlay */}
      <div className={`search-overlay ${searchOpen ? 'open' : ''}`}>
        <Container>
          <div className="search-box">
            <InputGroup>
              <InputGroup.Text>
                <FiSearch />
              </InputGroup.Text>
              <Form.Control
                type="text"
                placeholder="Search for products, brands, categories..."
                autoFocus={searchOpen}
              />
              <button className="btn btn-premium" type="submit">
                Search
              </button>
            </InputGroup>
            <button className="search-close" onClick={() => setSearchOpen(false)}>
              ✕
            </button>
          </div>
        </Container>
      </div>
    </>
  );
};

export default Navbar;
