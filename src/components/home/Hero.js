import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { FiArrowRight, FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import './Hero.css';

const slides = [
  {
    id: 1,
    title: "Premium Collection",
    subtitle: "Spring 2026",
    description: "Discover our exclusive range of luxury products crafted for the discerning individual",
    image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1600",
    buttonText: "Shop Now",
    buttonLink: "/shop",
    align: "left"
  },
  {
    id: 2,
    title: "Luxury Watches",
    subtitle: "Timeless Elegance",
    description: "Exquisite timepieces from world-renowned brands with up to 40% off",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=1600",
    buttonText: "Explore Collection",
    buttonLink: "/category/watches",
    align: "right"
  },
  {
    id: 3,
    title: "Tech Essentials",
    subtitle: "Future of Innovation",
    description: "Latest gadgets and electronics designed to enhance your lifestyle",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=1600",
    buttonText: "Discover More",
    buttonLink: "/category/electronics",
    align: "center"
  }
];

const Hero = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  const handlePrev = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setCurrentSlide((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
    setTimeout(() => setIsAnimating(false), 600);
  };

  const handleNext = React.useCallback(() => {
    if (isAnimating) return;
    setIsAnimating(true);
    setCurrentSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
    setTimeout(() => setIsAnimating(false), 600);
  }, [isAnimating]);

  useEffect(() => {
    const timer = setInterval(() => {
      handleNext();
    }, 6000);
    return () => clearInterval(timer);
  }, [handleNext]);

  const slide = slides[currentSlide];

  return (
    <section className="hero-section">
      {slides.map((s, index) => (
        <div
          key={s.id}
          className={`hero-slide ${index === currentSlide ? 'active' : ''}`}
          style={{ backgroundImage: `url(${s.image})` }}
        />
      ))}
      
      <div className="hero-overlay" />
      
      <Container className="hero-content">
        <Row className={`justify-content-${slide.align === 'right' ? 'end' : slide.align === 'center' ? 'center' : 'start'}`}>
          <Col lg={7} className={`text-${slide.align}`}>
            <div className={`hero-text ${isAnimating ? 'animating' : ''}`}>
              <span className="hero-subtitle">{slide.subtitle}</span>
              <h1 className="hero-title">{slide.title}</h1>
              <p className="hero-description">{slide.description}</p>
              <div className="hero-buttons">
                <Link to={slide.buttonLink}>
                  <Button className="btn-gold btn-lg">
                    {slide.buttonText}
                    <FiArrowRight className="ms-2" />
                  </Button>
                </Link>
                <Link to="/new-arrivals">
                  <Button className="btn-outline-light btn-lg ms-3">
                    View New Arrivals
                  </Button>
                </Link>
              </div>
            </div>
          </Col>
        </Row>
      </Container>

      {/* Navigation Arrows */}
      <button className="hero-nav hero-nav-prev" onClick={handlePrev}>
        <FiChevronLeft />
      </button>
      <button className="hero-nav hero-nav-next" onClick={handleNext}>
        <FiChevronRight />
      </button>

      {/* Dots Navigation */}
      <div className="hero-dots">
        {slides.map((_, index) => (
          <button
            key={index}
            className={`hero-dot ${index === currentSlide ? 'active' : ''}`}
            onClick={() => setCurrentSlide(index)}
          />
        ))}
      </div>

      {/* Scroll Indicator */}
      <div className="scroll-indicator">
        <span>Scroll Down</span>
        <div className="scroll-line" />
      </div>
    </section>
  );
};

export default Hero;
