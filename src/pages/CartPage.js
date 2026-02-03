import React, { useState } from 'react';
import { Container, Row, Col, Button, Form, Table } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { FiTrash2, FiMinus, FiPlus, FiShoppingBag, FiTag, FiTruck, FiShield, FiArrowLeft } from 'react-icons/fi';
import { products } from '../data/products';
import './CartPage.css';

const CartPage = () => {
  const [cartItems, setCartItems] = useState([
    { ...products[0], quantity: 2 },
    { ...products[1], quantity: 1 },
    { ...products[2], quantity: 1 }
  ]);
  const [couponCode, setCouponCode] = useState('');

  const updateQuantity = (id, change) => {
    setCartItems(items => 
      items.map(item => 
        item.id === id 
          ? { ...item, quantity: Math.max(1, item.quantity + change) }
          : item
      )
    );
  };

  const removeItem = (id) => {
    setCartItems(items => items.filter(item => item.id !== id));
  };

  const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const shipping = subtotal > 100 ? 0 : 15;
  const tax = subtotal * 0.08;
  const total = subtotal + shipping + tax;

  return (
    <main className="cart-page">
      {/* Cart Header */}
      <section className="cart-header">
        <Container>
          <h1>Shopping Cart</h1>
          <p>{cartItems.length} items in your cart</p>
        </Container>
      </section>

      <Container className="cart-container">
        {cartItems.length > 0 ? (
          <Row>
            {/* Cart Items */}
            <Col lg={8}>
              <div className="cart-items-wrapper">
                <Table responsive className="cart-table">
                  <thead>
                    <tr>
                      <th>Product</th>
                      <th>Price</th>
                      <th>Quantity</th>
                      <th>Total</th>
                      <th></th>
                    </tr>
                  </thead>
                  <tbody>
                    {cartItems.map(item => (
                      <tr key={item.id}>
                        <td>
                          <div className="cart-product">
                            <Link to={`/product/${item.id}`} className="cart-product-image">
                              <img src={item.image} alt={item.name} />
                            </Link>
                            <div className="cart-product-info">
                              <Link to={`/product/${item.id}`}>
                                <h5>{item.name}</h5>
                              </Link>
                              <span className="cart-product-category">{item.category}</span>
                              {item.originalPrice && (
                                <span className="cart-product-discount">
                                  Save ${(item.originalPrice - item.price).toFixed(2)}
                                </span>
                              )}
                            </div>
                          </div>
                        </td>
                        <td>
                          <div className="cart-price">
                            <span className="current">${item.price.toFixed(2)}</span>
                            {item.originalPrice && (
                              <span className="original">${item.originalPrice.toFixed(2)}</span>
                            )}
                          </div>
                        </td>
                        <td>
                          <div className="cart-quantity">
                            <button onClick={() => updateQuantity(item.id, -1)}>
                              <FiMinus />
                            </button>
                            <span>{item.quantity}</span>
                            <button onClick={() => updateQuantity(item.id, 1)}>
                              <FiPlus />
                            </button>
                          </div>
                        </td>
                        <td>
                          <span className="cart-item-total">
                            ${(item.price * item.quantity).toFixed(2)}
                          </span>
                        </td>
                        <td>
                          <button 
                            className="remove-btn"
                            onClick={() => removeItem(item.id)}
                          >
                            <FiTrash2 />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </Table>

                {/* Cart Actions */}
                <div className="cart-actions">
                  <Link to="/shop" className="btn btn-outline-premium">
                    <FiArrowLeft className="me-2" />
                    Continue Shopping
                  </Link>
                  <Button variant="link" className="clear-cart-btn">
                    <FiTrash2 className="me-2" />
                    Clear Cart
                  </Button>
                </div>
              </div>
            </Col>

            {/* Cart Summary */}
            <Col lg={4}>
              <div className="cart-summary">
                <h4>Order Summary</h4>
                
                {/* Coupon */}
                <div className="coupon-section">
                  <div className="coupon-input">
                    <FiTag className="coupon-icon" />
                    <Form.Control
                      type="text"
                      placeholder="Enter coupon code"
                      value={couponCode}
                      onChange={(e) => setCouponCode(e.target.value)}
                    />
                    <Button className="btn-premium">Apply</Button>
                  </div>
                </div>

                {/* Summary Details */}
                <div className="summary-details">
                  <div className="summary-row">
                    <span>Subtotal</span>
                    <span>${subtotal.toFixed(2)}</span>
                  </div>
                  <div className="summary-row">
                    <span>Shipping</span>
                    <span className={shipping === 0 ? 'free-shipping' : ''}>
                      {shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`}
                    </span>
                  </div>
                  <div className="summary-row">
                    <span>Tax (8%)</span>
                    <span>${tax.toFixed(2)}</span>
                  </div>
                  <div className="summary-row total">
                    <span>Total</span>
                    <span>${total.toFixed(2)}</span>
                  </div>
                </div>

                {/* Checkout Button */}
                <Button className="btn-gold btn-lg w-100 checkout-btn">
                  Proceed to Checkout
                </Button>

                {/* Payment Methods */}
                <div className="payment-methods">
                  <span>Secure Payment</span>
                  <div className="payment-icons">
                    💳 Visa | Mastercard | Amex | PayPal
                  </div>
                </div>

                {/* Benefits */}
                <div className="cart-benefits">
                  <div className="benefit">
                    <FiTruck />
                    <span>Free shipping on orders over $100</span>
                  </div>
                  <div className="benefit">
                    <FiShield />
                    <span>Secure checkout with SSL encryption</span>
                  </div>
                </div>
              </div>
            </Col>
          </Row>
        ) : (
          <div className="empty-cart">
            <div className="empty-cart-icon">
              <FiShoppingBag />
            </div>
            <h3>Your cart is empty</h3>
            <p>Looks like you haven't added anything to your cart yet.</p>
            <Link to="/shop" className="btn btn-gold btn-lg">
              Start Shopping
            </Link>
          </div>
        )}
      </Container>
    </main>
  );
};

export default CartPage;
