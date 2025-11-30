
import React, { useState } from 'react';
import { products } from './data/productsData.jsx';
import Home from './pages/Home.jsx';
import Products from './pages/Products.jsx';
import Cart from './pages/Cart.jsx';
import Navbar from './components/Navbar.jsx';

import Login from './pages/Logiin.jsx'; 
import SignUp from './pages/SignUp.jsx';

import './App.css';

const App = () => {
    
    const [currentPage, setCurrentPage] = useState('logiin'); 
    const [loginUser, setLoginUser] = useState(null); 
    const isLoggedIn = !!loginUser;
    
    const [cartItems, setCartItems] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');
    
    const handleLoginSuccess = (user) => {
        setLoginUser(user);
    };

    const handleLogout = () => {
        setLoginUser(null);
        setCurrentPage('logiin');
    };

    const togglePage = (pageName) => {
        setCurrentPage(pageName);
    };
    
    const handleAddToCart = (product) => {
        const existingItem = cartItems.find(item => item.id === product.id);
        if (existingItem) {
            setCartItems(cartItems.map(item =>
                item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
            ));
        } else {
            setCartItems([...cartItems, { ...product, quantity: 1 }]);
        }
    };

    const handleRemoveFromCart = (productId) => {
        const idToRemove = String(productId);
        setCartItems(prevCartItems => 
            prevCartItems.filter(item => String(item.id) !== idToRemove)
        );
    };
    
    const handleSearchChange = (event) => {
        setSearchTerm(event.target.value);
    };

    const filteredProducts = products.filter(product =>
        product.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const renderPage = () => {
        
        if (!isLoggedIn) {
            
            return (
                <div className="auth-page-container">
                    {currentPage === 'signup' ? (
                        <SignUp setPage={togglePage} />
                    ) : (
                        <Login setLoginUser={handleLoginSuccess} setPage={togglePage} />
                    )}
                </div>
            );
        }

        switch (currentPage) {
            case 'home':
                return <Home navigate={togglePage} products={filteredProducts} loginUser={loginUser} />; 
            case 'products':
                return (
                    <Products 
                        products={filteredProducts} 
                        onAddToCart={handleAddToCart}
                    />
                );
            case 'cart':
                return (
                    <Cart 
                        cartItems={cartItems} 
                        onRemove={handleRemoveFromCart}
                    />
                );
            default:
                return <Home navigate={togglePage} products={filteredProducts} loginUser={loginUser} />; 
        }
    };

    return (
        <div className="app-container">
            
            {isLoggedIn && (
                <Navbar 
                
                    navigate={togglePage}
                    isLoggedIn={isLoggedIn}
                    onLogout={handleLogout}
                    onSearch={handleSearchChange}
                    searchTerm={searchTerm} 
                    cartCount={cartItems.length} 
                />
            )}
            
            <div className="page-content">
                {renderPage()}
            </div>
        </div>
    );
};

export default App;