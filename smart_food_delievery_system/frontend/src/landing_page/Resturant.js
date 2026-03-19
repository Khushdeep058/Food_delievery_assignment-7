import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { menuData } from '../menuData';

function Resturant({ refreshCart, cartCount }) {
    const { id } = useParams();
    const [localCart, setLocalCart] = useState([]);
    const [showConflictModal, setShowConflictModal] = useState(false);
    const [pendingItem, setPendingItem] = useState(null);
    
    const restaurant = menuData[id] || menuData[1];
    const menuItems = restaurant.items;

    const API_URL = "http://localhost:5000/api/cart";

    const fetchLocalCart = () => {
        fetch(API_URL)
            .then(res => res.json())
            .then(data => setLocalCart(data.items));
    };

    useEffect(() => {
        fetchLocalCart();
    }, []);

    const addToCart = async (item, restaurantId, force = false) => {
        const res = await fetch(`${API_URL}/add`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ item, restaurantId, force })
        });

        if (res.status === 409) {
            setPendingItem({ item, restaurantId });
            setShowConflictModal(true);
            return;
        }

        const data = await res.json();
        setLocalCart(data.items);
        setShowConflictModal(false);
        refreshCart(); // Notify main component
    };

    const resetCartAndAdd = () => {
        if (pendingItem) {
            addToCart(pendingItem.item, pendingItem.restaurantId, true);
            setPendingItem(null);
        }
    };

    const updateQty = async (itemId, delta) => {
        const res = await fetch(`${API_URL}/update`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ itemId, delta })
        });
        const data = await res.json();
        setLocalCart(data.items);
        refreshCart(); // Notify main component
    };

    const getCartQty = (itemId) => {
        const item = localCart.find(i => i.id === itemId);
        return item ? item.qty : 0;
    };

    return (
        <div className="restaurant-container">
            <nav className="glass-nav">
                <div className="premium-container nav-content">
                    <Link to="/" className="logo-container">
                        <div className="logo-symbol">K</div>
                        <span>KRS</span>
                    </Link>
                    
                    <div className="nav-right-actions">
                        <div className="dropdown">
                            <button className="drop-btn">
                               Restaurants ▾
                            </button>
                            <div className="dropdown-content">
                                {Object.entries(menuData).map(([resId, rest]) => (
                                    <Link key={resId} to={`/restaurant/${resId}`}>
                                        {rest.name}
                                    </Link>
                                ))}
                            </div>
                        </div>

                        <Link to="/cart" className="cart-icon-container">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <circle cx="9" cy="21" r="1"></circle>
                                <circle cx="20" cy="21" r="1"></circle>
                                <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
                            </svg>
                            <span className="cart-badge">{cartCount}</span>
                        </Link>
                    </div>
                </div>
            </nav>

            <div className="premium-container">
                <header style={{ padding: '60px 0 20px 0' }}>
                    <h1 style={{ fontSize: '3rem', fontWeight: 800 }}>
                        {restaurant.name} <span style={{ color: 'var(--primary-color)' }}>Menu</span>
                    </h1>
                    <p style={{ opacity: 0.7 }}>Home / Restaurants / {restaurant.name} ({restaurant.category})</p>
                </header>

                <div className="menu-grid">
                    {menuItems.map(item => (
                        <div key={item.id} className="menu-card">
                            <div className="card-image-wrapper">
                                <img src={item.image} alt={item.name} className="card-image" />
                                <div className="badge-overlay">
                                    <div className={`veg-badge ${item.isVeg ? 'veg' : 'non-veg'}`}>
                                        <span className="badge-dot"></span>
                                        {item.isVeg ? 'Veg' : 'Non-Veg'}
                                    </div>
                                </div>
                            </div>
                            <div className="card-content">
                                <div className="menu-title-row">
                                    <h3 className="menu-name">{item.name}</h3>
                                    <span className="menu-price">{item.price}</span>
                                </div>
                                <p className="menu-ingredients">{item.ingredients}</p>
                                <div className="card-actions">
                                    {getCartQty(item.id) > 0 ? (
                                        <div className="qty-controls" style={{ width: '100%', justifyContent: 'space-between' }}>
                                            <button className="qty-btn" onClick={() => updateQty(item.id, -1)}>−</button>
                                            <span style={{ fontWeight: 700 }}>{getCartQty(item.id)}</span>
                                            <button className="qty-btn" onClick={() => updateQty(item.id, 1)}>+</button>
                                        </div>
                                    ) : (
                                        <button className="action-btn add" onClick={() => addToCart(item, id)}>
                                            <span>+</span> Add to Cart
                                        </button>
                                    )}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {showConflictModal && (
                <div className="modal-overlay">
                    <div className="modal-content">
                        <h2 style={{ color: 'var(--primary-color)', marginBottom: '15px' }}>Items already in cart</h2>
                        <p style={{ lineHeight: 1.6, opacity: 0.8 }}>
                            You can only order from one restaurant at a time. 
                            Discard existing items and start fresh with <strong>{restaurant.name}</strong>?
                        </p>
                        <div className="modal-btns">
                            <button className="btn-cancel" onClick={() => setShowConflictModal(false)}>Cancel</button>
                            <button className="btn-confirm" onClick={resetCartAndAdd}>Yes, Discard & Add</button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

export default Resturant;