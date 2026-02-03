import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { FiArrowRight } from 'react-icons/fi';
import './PromoBanner.css';

const PromoBanner = () => {
  const [timeLeft, setTimeLeft] = useState({
    days: 2,
    hours: 14,
    minutes: 32,
    seconds: 45
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        let { days, hours, minutes, seconds } = prev;
        
        if (seconds > 0) {
          seconds--;
        } else {
          seconds = 59;
          if (minutes > 0) {
            minutes--;
          } else {
            minutes = 59;
            if (hours > 0) {
              hours--;
            } else {
              hours = 23;
              if (days > 0) {
                days--;
              }
            }
          }
        }
        
        return { days, hours, minutes, seconds };
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <section className="promo-banner-section">
      <div className="promo-background">
        <div className="promo-pattern" />
      </div>
      
      <Container>
        <Row className="align-items-center">
          <Col lg={6}>
            <div className="promo-content">
              <span className="promo-label">Limited Time Offer</span>
              <h2 className="promo-title">
                Flash Sale
                <span className="highlight">Up to 50% Off</span>
              </h2>
              <p className="promo-description">
                Don't miss out on our biggest sale of the season. Premium products at unbeatable prices. 
                Shop now and save on your favorite luxury items.
              </p>
              
              {/* Countdown Timer */}
              <div className="countdown-timer">
                <div className="countdown-item">
                  <span className="countdown-value">{String(timeLeft.days).padStart(2, '0')}</span>
                  <span className="countdown-label">Days</span>
                </div>
                <div className="countdown-divider">:</div>
                <div className="countdown-item">
                  <span className="countdown-value">{String(timeLeft.hours).padStart(2, '0')}</span>
                  <span className="countdown-label">Hours</span>
                </div>
                <div className="countdown-divider">:</div>
                <div className="countdown-item">
                  <span className="countdown-value">{String(timeLeft.minutes).padStart(2, '0')}</span>
                  <span className="countdown-label">Minutes</span>
                </div>
                <div className="countdown-divider">:</div>
                <div className="countdown-item">
                  <span className="countdown-value">{String(timeLeft.seconds).padStart(2, '0')}</span>
                  <span className="countdown-label">Seconds</span>
                </div>
              </div>

              <Link to="/deals">
                <Button className="btn-gold btn-lg">
                  Shop Flash Sale
                  <FiArrowRight className="ms-2" />
                </Button>
              </Link>
            </div>
          </Col>
          
          <Col lg={6}>
            <div className="promo-image-container">
              <div className="promo-image-wrapper">
                <img 
                  src="https://images.unsplash.com/photo-1491637639811-60e2756cc1c7?w=800" 
                  alt="Flash Sale"
                  className="promo-image"
                />
              </div>
              <div className="promo-badge-large">
                <span className="badge-percent">50%</span>
                <span className="badge-text">OFF</span>
              </div>
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default PromoBanner;
