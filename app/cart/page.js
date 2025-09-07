"use client";
import { useState, useEffect } from "react";

export default function Cart() {
    const [cartItems, setCartItems] = useState([]);

    useEffect(() => {
        // Load cart items from localStorage
        const storedCart = JSON.parse(localStorage.getItem("cart")) || [];
        const cartWithQuantity = storedCart.map(item => ({
            ...item,
            quantity: item.quantity || 1, // Ensure each item has a default quantity of 1
        }));
        setCartItems(cartWithQuantity);
    }, []);

    const removeFromCart = (id) => {
        // Filter out the item with the given id
        const updatedCart = cartItems.filter(item => item.id !== id);
        setCartItems(updatedCart);
        localStorage.setItem("cart", JSON.stringify(updatedCart)); // Update localStorage
    };

    const updateQuantity = (id, quantity) => {
        // Update the quantity of a product in the cart
        const updatedCart = cartItems.map(item => {
            if (item.id === id) {
                return { ...item, quantity: quantity };
            }
            return item;
        });
        setCartItems(updatedCart);
        localStorage.setItem("cart", JSON.stringify(updatedCart)); // Update localStorage
    };

    const getTotalPrice = () => {
        // Calculate the total price of all items in the cart
        return cartItems.reduce((total, item) => total + item.price * item.quantity, 0).toFixed(2);
    };

    const handlePayment = () => {
        // Placeholder for payment logic
        alert("Proceeding to payment...");
    };

    return (
        <div className="container">
            <h2 className="my-4">Your Cart</h2>
            {cartItems.length === 0 ? (
                <p>Your cart is empty</p>
            ) : (
                <div className="row">
                    {cartItems.map(item => (
                        <div className="col-md-4" key={item.id}>
                            <div className="card">
                                <img src={item.image} className="card-img-top" alt={item.name} />
                                <div className="card-body">
                                    <h5 className="card-title">{item.name}</h5>
                                    <p className="card-text">Price: ${item.price}</p>

                                    <div className="form-group">
                                        <label>Quantity:</label>
                                        <input
                                            type="number"
                                            className="form-control"
                                            value={item.quantity}
                                            onChange={(e) => updateQuantity(item.id, parseInt(e.target.value))}
                                            min="1"
                                        />
                                    </div>

                                    <button
                                        className="btn btn-danger mt-2"
                                        onClick={() => removeFromCart(item.id)}
                                    >
                                        Remove from Cart
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            <div className="mt-4">
                <h3>Total Price: ${getTotalPrice()}</h3>
                <button
                    className="btn btn-primary mt-2"
                    onClick={handlePayment}
                >
                    Proceed to Payment
                </button>
            </div>
        </div>
    );
}
