import React from 'react';
import { Link } from 'react-router-dom';

function Cart({ cartItems, refreshCart }) {

    const subtotal = cartItems.reduce((acc, item) => {
        // Handle price strings like "₹249"
        const price = typeof item.price === 'string' ? parseFloat(item.price.replace('₹', '')) : item.price;
        return acc + (price * item.qty);
    }, 0);
    
    const tax = subtotal * 0.05;
    const deliveryFee = subtotal > 0 ? 40 : 0; // Flat ₹40 delivery
    const total = subtotal + tax + deliveryFee;

    const updateQty = async (itemId, delta) => {
        await fetch(`http://localhost:5000/api/cart/update`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ itemId, delta })
        });
        refreshCart();
    };

    return (
        <div className="cart-page">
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
                    <h1 style={{ fontSize: '2.5rem', fontWeight: 800 }}>My <span style={{ color: 'var(--primary-color)' }}>Cart</span></h1>
                    <p style={{ opacity: 0.7 }}>Home / Checkout / Cart</p>
                </header>

                {cartItems.length > 0 ? (
                    <div className="cart-layout">
                        <div className="cart-items-section">
                            {cartItems.map(item => (
                                <div key={item.id} className="cart-item">
                                    <div className="cart-item-info">
                                        <img src={item.image} alt={item.name} className="cart-item-img" />
                                        <div className="item-details">
                                            <h4>{item.name}</h4>
                                            <p style={{ color: 'var(--primary-color)', fontWeight: 600 }}>{item.price}</p>
                                        </div>
                                    </div>
                                    <div className="qty-controls">
                                        <button className="qty-btn" onClick={() => updateQty(item.id, -1)}>−</button>
                                        <span style={{ fontWeight: 700 }}>{item.qty}</span>
                                        <button className="qty-btn" onClick={() => updateQty(item.id, 1)}>+</button>
                                    </div>
                                    <div className="item-price">
                                        <p style={{ fontWeight: 800 }}>₹{((typeof item.price === 'string' ? parseFloat(item.price.replace('₹', '')) : item.price) * item.qty).toFixed(0)}</p>
                                    </div>
                                </div>
                            ))}
                            <Link to="/" style={{ color: 'var(--primary-color)', textDecoration: 'none', fontWeight: 600, marginTop: '20px' }}>
                                ← Add more items
                            </Link>
                        </div>
                        <div className="cart-summary">
                            <h3 style={{ marginTop: 0, marginBottom: '20px' }}>Order Summary</h3>
                            <div className="summary-row"><span>Subtotal</span><span>₹{subtotal.toFixed(0)}</span></div>
                            <div className="summary-row"><span>GST (5%)</span><span>₹{tax.toFixed(0)}</span></div>
                            <div className="summary-row"><span>Delivery Fee</span><span>₹{deliveryFee}</span></div>
                            <div className="coupon-section">
                                <input type="text" className="promo-input" placeholder="Promo code" />
                                <button className="apply-btn">Apply</button>
                            </div>
                            <div className="summary-row total"><span>Total Payable</span><span>₹{total.toFixed(0)}</span></div>
                            <Link to="/checkout" className="checkout-btn" style={{ textDecoration: 'none', display: 'block', textAlign: 'center' }}>
                                Proceed to Checkout
                            </Link>
                        </div>
                    </div>
                ) : (
                    <div style={{ textAlign: 'center', padding: '100px 0' }}>
                        <h2>Your cart is empty</h2>
                        <Link to="/" className="search-btn" style={{ display: 'inline-block', textDecoration: 'none', padding: '15px 40px', marginTop: '20px' }}>
                            Browse Restaurants
                        </Link>
                    </div>
                )}
            </div>
        </div>
    );
}

export default Cart;