import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { FiInstagram } from 'react-icons/fi';
import './InstagramFeed.css';

const instagramPosts = [
  { id: 1, image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=400", likes: 1234 },
  { id: 2, image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400", likes: 2156 },
  { id: 3, image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400", likes: 1876 },
  { id: 4, image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=400", likes: 3421 },
  { id: 5, image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=400", likes: 2789 },
  { id: 6, image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=400", likes: 1543 }
];

const InstagramFeed = () => {
  return (
    <section className="instagram-section section-padding">
      <Container>
        <div className="section-header text-center">
          <span className="section-badge">
            <FiInstagram className="me-2" />
            Instagram
          </span>
          <h2 className="section-title">@LuxeStore</h2>
          <div className="divider-gold" />
          <p className="section-subtitle">
            Follow us on Instagram for daily inspiration and exclusive behind-the-scenes content
          </p>
        </div>

        <Row className="instagram-grid g-3">
          {instagramPosts.map((post) => (
            <Col lg={2} md={4} sm={4} xs={6} key={post.id}>
              <a 
                href="https://instagram.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="instagram-item"
              >
                <img src={post.image} alt={`Instagram post ${post.id}`} />
                <div className="instagram-overlay">
                  <FiInstagram className="instagram-icon" />
                  <span className="instagram-likes">❤️ {post.likes.toLocaleString()}</span>
                </div>
              </a>
            </Col>
          ))}
        </Row>

        <div className="instagram-cta text-center mt-5">
          <a 
            href="https://instagram.com" 
            target="_blank" 
            rel="noopener noreferrer"
            className="btn btn-outline-premium"
          >
            <FiInstagram className="me-2" />
            Follow Us on Instagram
          </a>
        </div>
      </Container>
    </section>
  );
};

export default InstagramFeed;
