import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import PurchaseInvoiceDownload from './downloadInvoice';
import styles from './Success.module.css'; 

const Success = () => {
  const navigate = useNavigate();

  useEffect(() => {
    localStorage.removeItem('cart');
    const timer = setTimeout(() => {
      navigate('/');
    }, 30000);

  }, [navigate]);

  return (
    <div>
      <h1 className={styles.title}>Thank you for your purchase!</h1>
      <p className={styles.order}>Your order has been successfully placed.</p>
      <PurchaseInvoiceDownload />
    </div>
  );
};

export default Success;
