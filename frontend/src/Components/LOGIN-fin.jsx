import React, { useState } from 'react';
import axios from 'axios';
import { Link, useNavigate } from 'react-router-dom';

const LoginFinPage = () => {
  const navigate = useNavigate()
  const [requestData, setData] = useState({
    email: '',
    password: '',
  });

  const [error, setError] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setData({
      ...requestData,
      [name]: value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
  
    try {
      const response = await axios.post('http://localhost:8080/login', requestData);
      alert(response.data);
  
      localStorage.setItem('email', requestData.email);
      localStorage.setItem('firstName', response.data.firstname);
      localStorage.setItem('lastName', response.data.lastname);
      localStorage.setItem('password', requestData.password);
      localStorage.setItem('userId', response.data.id);
      localStorage.setItem('role', response.data.authorities[0].authority);
      navigate("/")
    } catch (err) {
      console.error(err);
      setError('Login failed. Please try again.');
    }
  };
  
  const loginStyles = {
    'margin-top':'100px'
  }

  return (
    <div>
      <h2 style={loginStyles}>LOGIN</h2>
      <form onSubmit={handleSubmit}>
        <input 
          type="text" 
          name="email" 
          placeholder="email" 
          value={requestData.email} 
          onChange={handleChange} 
          required 
        />
        <input 
          type="text" 
          name="password" 
          placeholder="password" 
          value={requestData.password} 
          onChange={handleChange} 
          required 
        />
        <button type="submit">Login</button>
        <p>Don't have an account? <Link to="/register">Register here</Link></p>
      </form>
    </div>
  );
};

export default LoginFinPage;
