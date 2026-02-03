import React from 'react';
import { Container } from 'react-bootstrap';
import './Brands.css';

const brands = [
  { id: 1, name: "Apple", logo: "https://upload.wikimedia.org/wikipedia/commons/f/fa/Apple_logo_black.svg" },
  { id: 2, name: "Samsung", logo: "https://upload.wikimedia.org/wikipedia/commons/2/24/Samsung_Logo.svg" },
  { id: 3, name: "Nike", logo: "https://upload.wikimedia.org/wikipedia/commons/a/a6/Logo_NIKE.svg" },
  { id: 4, name: "Gucci", logo: "https://upload.wikimedia.org/wikipedia/commons/7/79/1960s_Gucci_Logo.svg" },
  { id: 5, name: "Sony", logo: "https://upload.wikimedia.org/wikipedia/commons/c/ca/Sony_logo.svg" },
  { id: 6, name: "Prada", logo: "https://upload.wikimedia.org/wikipedia/commons/b/b8/Prada-Logo.svg" }
];

const Brands = () => {
  return (
    <section className="brands-section">
      <Container>
        <div className="brands-header">
          <h4>Trusted by World's Leading Brands</h4>
        </div>
        <div className="brands-slider">
          <div className="brands-track">
            {[...brands, ...brands].map((brand, index) => (
              <div key={index} className="brand-item">
                <div className="brand-logo">
                  {brand.name}
                </div>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
};

export default Brands;
