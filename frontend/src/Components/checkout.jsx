import React from 'react';
import { loadStripe } from '@stripe/stripe-js';
import { useLocation } from 'react-router-dom';
import axios from 'axios';

const stripePromise = loadStripe('pk_test_51PphlTBIFJETWLUqHEyeJFPUqKT6EIFAXzuujuAlOeqMFWMjXiBlywcuMnERAl1Au1JKK4OjXLLyWJYvqX4HYx5q00sqBes5TI');

const Checkout = () => {
  const location = useLocation();
  const { cartTotal, cartItems } = location.state || { cartTotal: 0, cartItems: [] };

  const handleCheckout = async () => {
    try {
      const stripe = await stripePromise;
      const email = localStorage.getItem('email');
      const password = localStorage.getItem('password');
      const authHeader = 'Basic ' + btoa(`${email}:${password}`);
  
      const response = await axios.post('http://localhost:8080/checkout/create-session', {
        amount: cartTotal, 
      }, {
        headers: { 'Authorization': authHeader }
      });
  
      const sessionId = response.data.id;
      const { error } = await stripe.redirectToCheckout({ sessionId });
  
      if (error) {
        console.error('Error redirecting to checkout:', error);
      } else {
        alert('Payment completed');
      }
    } catch (error) {
      console.error('Error during checkout:', error);
    }
  };
  

  return (
    <div>
      <h1>Checkout Page</h1>
      <p>Total Amount: ${cartTotal.toFixed(2)}</p>
      <button onClick={handleCheckout}>Proceed to Payment</button>
    </div>
  );
};

export default Checkout;
