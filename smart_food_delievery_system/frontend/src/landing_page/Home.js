import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { menuData } from '../menuData';

function Home({ cartCount = 2 }) {
    const [searchQuery, setSearchQuery] = useState('');
    const [searchResults, setSearchResults] = useState([]);
    
    // Use the central data source
    const restaurantsArray = Object.values(menuData);

    useEffect(() => {
        if (searchQuery.trim() === '') {
            setSearchResults([]);
            return;
        }
        const query = searchQuery.toLowerCase();
        const filtered = restaurantsArray.filter(rest => {
            const matchesName = rest.name.toLowerCase().includes(query);
            const matchesCategory = rest.category.toLowerCase().includes(query);
            // Search through item names too
            const matchesItem = rest.items.some(item => {
              const name = typeof item === 'string' ? item : item.name;
              return name.toLowerCase().includes(query);
            });
            return matchesName || matchesCategory || matchesItem;
        });
        setSearchResults(filtered);
    }, [searchQuery]);

    return (
        <div className="home-wrapper">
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
                                {restaurantsArray.map(rest => (
                                    <Link key={rest.id} to={`/restaurant/${rest.id}`}>{rest.name}</Link>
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

            <section className="hero-section">
                <div className="premium-container">
                    <h1 className="hero-title">
                        Hungry? <span>KRS</span> Delivers
                    </h1>
                    <p className="hero-subtitle">
                        The fastest food delivery in your city. Fresh, hot, and delicious.
                    </p>

                    <div className="search-container">
                        <input 
                            type="text" 
                            className="premium-search" 
                            placeholder="Search for Dominos, Burger King, or items..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                        <button className="search-btn">
                            Search
                        </button>
                    </div>

                    {searchResults.length > 0 && (
                        <div className="search-results-section">
                            <h2 style={{ textAlign: 'left', fontSize: '1.5rem', marginBottom: '20px' }}>
                                Found {searchResults.length} {searchResults.length === 1 ? 'Restaurant' : 'Restaurants'} for "{searchQuery}"
                            </h2>
                            <div className="search-results-grid">
                                {searchResults.map(rest => (
                                    <Link to={`/restaurant/${rest.id}`} key={rest.id} className="search-result-card">
                                        <img src={rest.image} className="result-img" alt={rest.name} />
                                        <div className="result-content">
                                            <p className="result-category">{rest.category}</p>
                                            <h3 className="result-name">{rest.name}</h3>
                                            <span className="highlight-tag">View Menu</span>
                                        </div>
                                    </Link>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            </section>
        </div>
    );
}

export default Home;