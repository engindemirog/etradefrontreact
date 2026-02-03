import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { FiStar } from 'react-icons/fi';
import './Testimonials.css';

const testimonials = [
  {
    id: 1,
    name: "Sarah Johnson",
    role: "Fashion Designer",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150",
    rating: 5,
    text: "Absolutely love the quality of products from LuxeStore! The leather bag I purchased exceeded my expectations. The craftsmanship is exceptional and the customer service was outstanding."
  },
  {
    id: 2,
    name: "Michael Chen",
    role: "Tech Entrepreneur",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150",
    rating: 5,
    text: "The wireless headphones are amazing! Crystal clear sound quality and the noise cancellation is top-notch. Definitely my go-to store for premium electronics."
  },
  {
    id: 3,
    name: "Emily Davis",
    role: "Interior Designer",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150",
    rating: 5,
    text: "I've been shopping at LuxeStore for years now. Their curated selection of home decor items is unmatched. Every piece I've bought has become a conversation starter in my home."
  }
];

const Testimonials = () => {
  return (
    <section className="testimonials-section section-padding">
      <Container>
        <div className="section-header text-center">
          <span className="section-badge">Testimonials</span>
          <h2 className="section-title">What Our Customers Say</h2>
          <div className="divider-gold" />
          <p className="section-subtitle">
            Join thousands of satisfied customers who trust LuxeStore for their premium shopping needs
          </p>
        </div>

        <Row>
          {testimonials.map((testimonial, index) => (
            <Col lg={4} md={6} key={testimonial.id} className="mb-4">
              <div 
                className="testimonial-card"
                style={{ animationDelay: `${index * 0.2}s` }}
              >
                <div className="testimonial-quote">"</div>
                <div className="testimonial-rating">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <FiStar key={i} className="star-filled" />
                  ))}
                </div>
                <p className="testimonial-text">{testimonial.text}</p>
                <div className="testimonial-author">
                  <img 
                    src={testimonial.avatar} 
                    alt={testimonial.name}
                    className="author-avatar"
                  />
                  <div className="author-info">
                    <h5 className="author-name">{testimonial.name}</h5>
                    <span className="author-role">{testimonial.role}</span>
                  </div>
                </div>
              </div>
            </Col>
          ))}
        </Row>

        {/* Trust Badges */}
        <div className="trust-badges">
          <div className="trust-badge">
            <span className="badge-number">50K+</span>
            <span className="badge-label">Happy Customers</span>
          </div>
          <div className="trust-badge">
            <span className="badge-number">4.9/5</span>
            <span className="badge-label">Average Rating</span>
          </div>
          <div className="trust-badge">
            <span className="badge-number">99%</span>
            <span className="badge-label">Satisfaction Rate</span>
          </div>
          <div className="trust-badge">
            <span className="badge-number">24/7</span>
            <span className="badge-label">Customer Support</span>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default Testimonials;
