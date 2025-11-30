// src/components/Navbar.js

import React from 'react';

const Navbar = ({ navigate, onSearch, searchTerm, cartCount, onLogout }) => {
  return (
    <nav className="navbar">
      <div className="nav-brand" onClick={() => navigate('home')}>
        **GlamShop** 💄
      </div>
      <div className="nav-links">
        <span onClick={() => navigate('products')}>Products</span>
        <span onClick={() => navigate('cart')} className="cart-link">
          Cart ({cartCount})
        </span>
      </div>
      <div className="nav-search">
        <input
          type="text"
          placeholder="Search products..."
          value={searchTerm}
          onChange={(e) => onSearch(e.target.value)}
        />
        <button className="logout-btn" onClick={onLogout}>Logout</button>
      </div>
    </nav>
  );
};

export default Navbar;