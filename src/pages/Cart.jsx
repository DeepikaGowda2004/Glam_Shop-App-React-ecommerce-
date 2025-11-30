
import React, { useState } from 'react';
const Cart = ({ cartItems, onRemove }) => { 
    const [showQR, setShowQR] = useState(false);

    const totalPrice = cartItems.reduce(
        (acc, item) => acc + item.price * item.quantity,
        0
    );

    const handleBuy = () => {
        if (cartItems.length === 0) {
            alert("Your cart is empty!");
            return;
        }
        setShowQR(true);
        
    };

    return (
        <div className="cart-page">
            <h2>Your Cart</h2>
            {cartItems.length === 0 ? (
                <p className="empty-cart-message">Your cart is empty. Start shopping!</p>
            ) : (
                <>
                    <div className="cart-list">
                        {cartItems.map((item) => (
                            <div key={item.id} className="cart-item">
                                <img src={item.image} alt={item.name} className="cart-item-image" />
                                <div className="cart-item-details">
                                    <h4>{item.name}</h4>
                                    <p>Price: ${item.price.toFixed(2)} x {item.quantity}</p>
                                    <p>Subtotal: ${(item.price * item.quantity).toFixed(2)}</p>
                                </div>
                                <button onClick={() => onRemove(item.id)} className="remove-btn">
                                    Remove
                                </button>
                            </div>
                        ))}
                    </div>

                    <div className="cart-summary">
                        <h3>Total: ${totalPrice.toFixed(2)}</h3>
                        <button className="buy-btn" onClick={handleBuy}>
                            Proceed to Buy
                        </button>
                    </div>
                </>
            )}

            {showQR && (
                <div className="payment-modal">
                    <h3>Payment Gateway</h3>
                    <p>Scan this  QR Code to complete your order of ${totalPrice.toFixed(2)}.</p>
                    <div className="dummy-qr-code">
                        
                    </div>
                    <p className="qr-message">
                        SCAN THIS QR
                    </p>
                    <button className="close-btn" onClick={() => setShowQR(false)}>
                        Close
                    </button>
                </div>
            )}
        </div>
    );
};

export default Cart;