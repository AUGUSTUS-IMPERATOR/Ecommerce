import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Table from 'react-bootstrap/Table';
import { fetchCart, getAuthHeader, updateCartCounter } from '../utils/cartUtils';
import axios from 'axios';

const CartPage = () => {
  const [cart, setCart] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const loadCart = async () => {
    try {
      const userId = localStorage.getItem('userId');
      if (!userId) {
        navigate('/login');
        return;
      }

      const cartData = await fetchCart(userId);
      setCart(cartData);
      updateCartCounter();
    } catch (error) {
      console.error('Error loading cart:', error);
      setError('Error fetching cart.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadCart();
  }, []);

  const handleDeleteItem = async (productId) => {
    try {
      const userId = localStorage.getItem('userId');
      const authHeader = getAuthHeader();
      await axios.delete(`http://localhost:8080/cart/${userId}/${productId}`, {
        headers: { Authorization: authHeader }
      });
      await loadCart();
      await updateCartCounter();
      window.dispatchEvent(new Event('cartUpdated'));
    } catch (error) {
      console.error('Error deleting item:', error);
      setError('Error deleting item.');
    }
  };

  const handleCheckout = () => {
    const totalPrice = cart.items.reduce((total, item) => total + item.quantity * item.product.price, 0);
    navigate('/checkout', { state: { cartTotal: totalPrice, cartItems: cart.items } });
  };

  if (loading) return <div>Loading...</div>;
  if (error) return <div>{error}</div>;

  return (
    <div className="cart-page">
      <h1 style={{ marginTop: '75px' }}>Your Cart</h1>
      <Table striped bordered hover variant="light">
        <thead>
          <tr>
            <th>Product</th>
            <th>Image</th>
            <th>Quantity</th>
            <th>Price</th>
            <th>Total</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {cart.items.map((item) => (
            <tr key={item.id}>
              <td>{item.product.name}</td>
              <td>
                <img
                  src={`http://localhost:8080/imgs/${item.product.category}/${item.product.image}`}
                  alt={item.product.name}
                  style={{ width: '100px', height: 'auto' }}
                />
              </td>
              <td>{item.quantity}</td>
              <td>${item.product.price.toFixed(2)}</td>
              <td>${(item.quantity * item.product.price).toFixed(2)}</td>
              <td>
                <button onClick={() => handleDeleteItem(item.product.id)}>Delete</button>
              </td>
            </tr>
          ))}
          <tr>
            <td colSpan="4" style={{ textAlign: 'right' }}>Total</td>
            <td>${cart.items.reduce((total, item) => total + item.quantity * item.product.price, 0).toFixed(2)}</td>
            <td></td>
          </tr>
        </tbody>
      </Table>
      <button onClick={handleCheckout}>Check Out</button>
    </div>
  );
};

export default CartPage;
