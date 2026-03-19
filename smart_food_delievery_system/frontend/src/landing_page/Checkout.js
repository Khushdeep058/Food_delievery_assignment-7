import React from 'react';
import { Link } from 'react-router-dom';

function Checkout({ cartItems = [] }) {
    // Current totals based on cart prop
    const subtotal = cartItems.reduce((acc, item) => {
        const price = typeof item.price === 'string' ? parseFloat(item.price.replace('₹', '')) : item.price;
        return acc + (price * item.qty);
    }, 0);

    const tax = subtotal * 0.05;
    const deliveryFee = subtotal > 0 ? 40 : 0;
    const total = subtotal + tax + deliveryFee;

    return (
        <div className="checkout-page">
            <nav className="glass-nav">
                <div className="premium-container nav-content">
                    <Link to="/" className="logo-container">
                        <div className="logo-symbol">K</div>
                        <span>KRS</span>
                    </Link>
                </div>
            </nav>

            <div className="premium-container">
                <header style={{ padding: '60px 0 20px 0' }}>
                    <h1 style={{ fontSize: '2.5rem', fontWeight: 800 }}>Secure <span style={{ color: 'var(--primary-color)' }}>Checkout</span></h1>
                    <p style={{ opacity: 0.7 }}>Almost there! Complete your order below.</p>
                </header>

                <div className="checkout-grid">
                    {/* Left Side: Forms */}
                    <div className="checkout-left">
                        <div className="checkout-section-card">
                            <h2 className="section-title">
                                📍 Delivery Address
                            </h2>
                            <div className="form-row">
                                <div className="form-group">
                                    <label>First Name</label>
                                    <input type="text" className="premium-input" placeholder="John" />
                                </div>
                                <div className="form-group">
                                    <label>Last Name</label>
                                    <input type="text" className="premium-input" placeholder="Doe" />
                                </div>
                            </div>
                            <div className="form-group">
                                <label>Street Address</label>
                                <input type="text" className="premium-input" placeholder="123 Food Street" />
                            </div>
                            <div className="form-row">
                                <div className="form-group">
                                    <label>City</label>
                                    <input type="text" className="premium-input" placeholder="Mumbai" />
                                </div>
                                <div className="form-group">
                                    <label>Pincode</label>
                                    <input type="text" className="premium-input" placeholder="400001" />
                                </div>
                            </div>
                            <div className="form-group">
                                <label>Phone Number</label>
                                <input type="tel" className="premium-input" placeholder="+91 9876543210" />
                            </div>
                        </div>

                        <div className="checkout-section-card">
                            <h2 className="section-title">
                                💳 Payment Method
                            </h2>
                            <div className="payment-options">
                                <div className="payment-card active">
                                    <input type="radio" name="payment" className="payment-radio" defaultChecked />
                                    <div className="payment-info">
                                        <p style={{ margin: 0, fontWeight: 700 }}>Credit / Debit Card</p>
                                        <p style={{ margin: 0, fontSize: '0.8rem', opacity: 0.6 }}>Visa, Mastercard, RuPay</p>
                                    </div>
                                </div>
                                <div className="payment-card">
                                    <input type="radio" name="payment" className="payment-radio" />
                                    <div className="payment-info">
                                        <p style={{ margin: 0, fontWeight: 700 }}>UPI (GPay / PhonePe / Paytm)</p>
                                        <p style={{ margin: 0, fontSize: '0.8rem', opacity: 0.6 }}>Pay using any UPI app</p>
                                    </div>
                                </div>
                                <div className="payment-card">
                                    <input type="radio" name="payment" className="payment-radio" />
                                    <div className="payment-info">
                                        <p style={{ margin: 0, fontWeight: 700 }}>Cash on Delivery</p>
                                        <p style={{ margin: 0, fontSize: '0.8rem', opacity: 0.6 }}>Pay when your food arrives</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right Side: Shared Order Detail */}
                    <div className="checkout-right">
                        <div className="cart-summary">
                            <h3 style={{ marginTop: 0, marginBottom: '20px' }}>Order Detail</h3>
                            
                            <div className="order-items-list" style={{ marginBottom: '20px', borderBottom: '1px solid #f0f0f0', paddingBottom: '15px' }}>
                                {cartItems.length > 0 ? cartItems.map(item => (
                                    <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px', fontSize: '0.9rem' }}>
                                        <span>{item.qty}x {item.name}</span>
                                        <span style={{ fontWeight: 600 }}>₹{((typeof item.price === 'string' ? parseFloat(item.price.replace('₹', '')) : item.price) * item.qty).toFixed(0)}</span>
                                    </div>
                                )) : (
                                    <p style={{ opacity: 0.5 }}>No items in cart</p>
                                )}
                            </div>

                            <div className="summary-row">
                                <span>Subtotal</span>
                                <span style={{ fontWeight: 600 }}>₹{subtotal.toFixed(0)}</span>
                            </div>
                            <div className="summary-row">
                                <span>GST (5%)</span>
                                <span style={{ fontWeight: 600 }}>₹{tax.toFixed(0)}</span>
                            </div>
                            <div className="summary-row">
                                <span>Delivery</span>
                                <span style={{ fontWeight: 600 }}>₹{deliveryFee}</span>
                            </div>

                            <div className="summary-row total">
                                <span>Amount to Pay</span>
                                <span>₹{total.toFixed(0)}</span>
                            </div>

                            <button className="checkout-btn" onClick={() => alert('Order Placed! Your meal from KRS is on the way.')}>
                                Complete Order Now
                            </button>
                            
                            <p style={{ fontSize: '0.75rem', textAlign: 'center', marginTop: '15px', opacity: 0.5 }}>
                                Secure payment powered by KRS India.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Checkout;