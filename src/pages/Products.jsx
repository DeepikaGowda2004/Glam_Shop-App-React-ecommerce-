
import React from 'react';

const Products = ({ products, onAddToCart }) => {
    return (
        <div className="products-page">
            <h2>All Products</h2>
            
            <div className="product-grid">
                {products.map(product => (
                    <div key={product.id} className="product-card">
                        
                        {product.image && 
                            <img 
                                src={product.image} 
                                alt={product.name} 
                                className="product-image"
                            />
                        }
                        
                        <div className="product-info">
                            <h3 className="product-name">{product.name}</h3>
                            <p className="product-price">${product.price.toFixed(2)}</p>
                            
                            <button 
                                className="add-to-cart-btn" 
                                onClick={() => onAddToCart(product)}
                            >
                                Add to Cart
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Products;