import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Button from '@mui/material/Button';
import navbarCss from "./navb.module.css";
import cartImg from "../imgs/cart.svg";
import user from "../imgs/person.svg";
import admin from "../imgs/admin.svg";

const cartStyles = {
  width: "25px",
  height: "25px",
  position: "relative"
};

const counterCntrStyles = {
  position: "absolute",
  borderRadius: "50%",
  top: "-8px", 
  right: "-10px", 
  width: "15px",
  height: "15px",
  backgroundColor: "rgba(243, 0, 0,0.4)",
  display: "flex", 
  alignItems: "center",
  justifyContent: "center",
};

const counterStyles = {
  margin: "0",
  color: "white",
  fontSize: "12px", 
  textDecoration: "none",
};

const Navbar = () => {
  const [auth, setAuth] = useState(false);
  const [role, setRole] = useState('');
  const [count, setCount] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [username, setUsername] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const userId = localStorage.getItem('userId');
    const firstName = localStorage.getItem('firstName');
    const lastName = localStorage.getItem('lastName');
    const userRole = localStorage.getItem('role');
    const userName = firstName + " " + lastName;
    
    setAuth(!!userId);
    setRole(userRole || '');
    setUsername(userName || '');

    const cartCount = localStorage.getItem('cartCounter') || 0;
    setCount(Number(cartCount));
  }, []);

  const handleLogOut = () => {
    localStorage.clear();
    setAuth(false);
    setRole('');
    setCount(0);
    setUsername('');
    navigate("/");
  };
  useEffect(() => {
    const updateCartCount = () => {
      const cartCount = localStorage.getItem('cartCounter') || 0;
      setCount(Number(cartCount));
    };
  
    updateCartCount();
  
    window.addEventListener('cartUpdated', updateCartCount);
  
    return () => {
      window.removeEventListener('cartUpdated', updateCartCount);
    };
  }, []);
  
  return (
    <nav className={navbarCss.container}>
      <Link to={"/"}>
        <div className={navbarCss.title}>E-commerce</div>
      </Link>
      <ul className={navbarCss.list}>
        <li className={navbarCss.listItem}>
          <Link to="/categories" className={navbarCss.path}>Categories</Link>
        </li>
        <li className={navbarCss.listItem}>
          <Link to="/products" className={navbarCss.path}>Products</Link>
        </li>
        <li className={navbarCss.listItem}>
          <Link to="/about" className={navbarCss.path}>About</Link>
        </li>
        <li className={navbarCss.listItem}>
          {auth ? (
            <Button variant="contained" onClick={handleLogOut}>Logout</Button>
          ) : (
            <Button variant="contained" component={Link} to="/login">Login/Register</Button>
          )}
        </li>
        <li className={navbarCss.listItem}>
          <Link to="/cart">
            <div style={{ position: 'relative' }}>
              <img src={cartImg} alt="Cart" style={cartStyles} />
              {count > 0 && (
                <div style={counterCntrStyles}>
                  <p style={counterStyles}>{count}</p>
                </div>
              )}
            </div>
          </Link>
        </li>
        {auth && (
          <li 
            className={navbarCss.listItem}
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
          >
            <Link to={role === 'ROLE_ADMIN' ? '/AdminDashboard' : '#'}>
              <img 
                src={role === 'ROLE_ADMIN' ? admin : user} 
                alt={role === 'ROLE_ADMIN' ? "Admin" : "User"} 
                style={cartStyles } 
              />
              {hovered && role !== 'ROLE_ADMIN' && (
                <div className={navbarCss.hoverMessage}>
                  Hello Mr. {username}
                </div>
              )}
            </Link>
          </li>
        )}
      </ul>
    </nav>
  );
};

export default Navbar;
