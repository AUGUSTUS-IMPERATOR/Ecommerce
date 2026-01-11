import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Route, Routes, Navigate } from 'react-router-dom';
import Navbar from './Components/navb';
import CarouselHome from './Components/carousel';
import Products from './Components/products';
import FeaturedProducts from './Components/featuredProducts';
import SignInPage from './Components/signIn';
import RegisterPage from './Components/register';
import ProductDetail from './Components/ProductDetail';
import CartPage from './Components/cartPage';
import LoginFinPage from './Components/LOGIN-fin';
import HOME from './Components/home';
import Checkout from './Components/checkout';
import Categories from './Components/categories';
import AdminDashboard from './Components/adminDashboard';
import Success from './Components/success';
import ModifyProducts from './Components/modifyProducts';
import AddProducts from './Components/addProducts';
import AllPurchases from './Components/purchases';
import ProductsByCategory from './Components/productsByCategory';

const App = () => {
  const [userId, setUserId] = useState(localStorage.getItem('userId'));
  const [cartCounter, setCartCounter] = useState(parseInt(localStorage.getItem('cartCounter')) || 0);

  useEffect(() => {
    const handleStorageChange = () => {
      setUserId(localStorage.getItem('userId'));
      setCartCounter(parseInt(localStorage.getItem('cartCounter')) || 0);
    };

    window.addEventListener('storage', handleStorageChange);

    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  const handleLogin = (userId) => {
    localStorage.setItem('userId', userId);
    setUserId(userId);
  };

  const handleLogout = () => {
    localStorage.clear();
    setUserId(null);
    setCartCounter(0);
  };

  const updateCartCounter = (count) => {
    localStorage.setItem('cartCounter', count);
    setCartCounter(count);
  };

  return (
    <Router>
      <Navbar userId={userId} cartCounter={cartCounter} onLogout={handleLogout} />
      <Routes>
        <Route path="/" element={<HOME />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/products" element={<Products />} />
        <Route path="/product/:id" element={<ProductDetail />} />
        <Route path="/login" element={<LoginFinPage onLogin={handleLogin} />} />
        <Route path="/cart" element={<CartPage updateCartCounter={updateCartCounter} />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/categories" element={<Categories />} />
        <Route path="/AdminDashboard" element={<AdminDashboard/>} />
        <Route path='/success' element={<Success/>}/>
        <Route path="*" element={<Navigate to="/" />} />
        <Route path='/modifyProducts' element={<ModifyProducts/>}/>
        <Route path='/addProducts' element={<AddProducts/>}/>
        <Route path='/purchases' element={<AllPurchases/>}/>
        <Route path='/productsByCategory/:category' element = {<ProductsByCategory/>}/>
      </Routes>
    </Router>
  );
};

export default App;
