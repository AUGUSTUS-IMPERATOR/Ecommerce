import axios from 'axios';
import { useNavigate } from 'react-router-dom';

export const getAuthHeader = () => {
  const email = localStorage.getItem('email');
  const password = localStorage.getItem('password');
  return 'Basic ' + btoa(`${email}:${password}`);
};

export const fetchCart = async (userId) => {
  try {
    const authHeader = getAuthHeader();
    const response = await axios.get(`http://localhost:8080/cart/${userId}`, {
      headers: { Authorization: authHeader }
    });
    return response.data;
  } catch (error) {
    console.error('Error fetching cart:', error);
    throw error;
  }
};


export const updateCartCounter = async () => {
    try {
      const userId = localStorage.getItem('userId');
      const email = localStorage.getItem('email');
      const password = localStorage.getItem('password');
      const authHeader = 'Basic ' + btoa(`${email}:${password}`);
  
      const response = await axios.get(`http://localhost:8080/cart/${userId}`, {
        headers: { 'Authorization': authHeader }
      });
  
      const totalQuantity = response.data.items.reduce((total, item) => total + item.quantity, 0);
      localStorage.setItem('cartCounter', totalQuantity);
    } catch (error) {
      console.error('Error updating cart counter:', error);
    }
  };
  
