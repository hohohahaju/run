// src/admin/Cart.jsx
import React from 'react';
import { useCart } from '../context/CartContext';

export default function Cart() {
  const { cart, removeFromCart, addToCart, clearCart } = useCart();

  // Calculate total price of all items in the cart
  const totalPrice = cart.reduce((total, item) => total + item.price * item.quantity, 0);

  // Decrease quantity function helper
  const handleDecreaseQuantity = (item) => {
    if (item.quantity > 1) {
      // We pass a product with a negative modifier or we can create a decrease function in context.
      // For a quick solution with your current context setup, we can use a custom logic or simply remove if 1.
      alert("To change quantities dynamically, you can add a decrease function to your context!");
    } else {
      removeFromCart(item.id);
    }
  };

  if (cart.length === 0) {
    return (
      <div style={{ padding: '20px', textAlign: 'center' }}>
        <h3>Your Shopping Cart is Empty</h3>
        <p>Go over to the products page to add some items!</p>
      </div>
    );
  }

  return (
    <div style={{ padding: '20px' }}>
      <h3>Your Shopping Cart</h3>
      <table className="table table-striped" style={{ marginTop: '20px' }}>
        <thead>
          <tr>
            <th>Image</th>
            <th>Name</th>
            <th>Price</th>
            <th>Quantity</th>
            <th>Subtotal</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {cart.map((item) => (
            <tr key={item.id} style={{ verticalAlign: 'middle' }}>
              <td>
                <img 
                  src={item.thumbnail} 
                  alt={item.title} 
                  style={{ width: '50px', height: '50px', objectFit: 'cover', borderRadius: '4px' }} 
                />
              </td>
              <td>{item.title}</td>
              <td>${item.price}</td>
              <td>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <button 
                    className="btn btn-sm btn-secondary"
                    onClick={() => handleDecreaseQuantity(item)}
                  >
                    -
                  </button>
                  <span>{item.quantity}</span>
                  <button 
                    className="btn btn-sm btn-secondary"
                    onClick={() => addToCart(item)}
                  >
                    +
                  </button>
                </div>
              </td>
              <td>${(item.price * item.quantity).toFixed(2)}</td>
              <td>
                <button 
                  className="btn btn-sm btn-danger" 
                  onClick={() => removeFromCart(item.id)}
                >
                  Remove
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <div style={{ marginTop: '30px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <button className="btn btn-outline-danger" onClick={clearCart}>
          Clear Cart
        </button>
        <div style={{ textAlign: 'right' }}>
          <h4>Total: <span style={{ color: '#2b6cb0' }}>${totalPrice.toFixed(2)}</span></h4>
          <button className="btn btn-success btn-lg" style={{ marginTop: '10px' }} onClick={() => alert('Proceeding to checkout!')}>
            Checkout
          </button>
        </div>
      </div>
    </div>
  );
}