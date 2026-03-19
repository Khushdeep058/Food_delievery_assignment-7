import React, { useState, useEffect } from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './index.css';

import Home from './landing_page/Home';
import Resturant from './landing_page/Resturant';
import Cart from './landing_page/Cart';
import Checkout from './landing_page/Checkout';

function Main() {
  const [cartItems, setCartItems] = useState([]);
  const [currentRestaurantId, setCurrentRestaurantId] = useState(null);

  // Sync with backend on mount
  useEffect(() => {
    fetch('http://localhost:5000/api/cart')
      .then(res => res.json())
      .then(data => {
        setCartItems(data.items);
        setCurrentRestaurantId(data.restaurantId);
      });
  }, []);

  // Shared state refreshing function
  const refreshCart = () => {
    fetch('http://localhost:5000/api/cart')
      .then(res => res.json())
      .then(data => {
        setCartItems(data.items);
        setCurrentRestaurantId(data.restaurantId);
      });
  };

  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home cartCount={cartItems.reduce((acc, i) => acc + i.qty, 0)} />} />
        <Route path="/restaurant/:id" element={<Resturant refreshCart={refreshCart} cartCount={cartItems.reduce((acc, i) => acc + i.qty, 0)} />} />
        <Route path="/cart" element={<Cart cartItems={cartItems} refreshCart={refreshCart} />} />
        <Route path="/checkout" element={<Checkout cartItems={cartItems} />} />
      </Routes>
    </Router>
  );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <Main />
  </React.StrictMode>
);
