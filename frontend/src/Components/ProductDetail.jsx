import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate, useParams } from 'react-router-dom';
import productsCSS from './products.module.css';
import { getAuthHeader, updateCartCounter } from '../utils/cartUtils';

const ProductDetail = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const userId = localStorage.getItem('userId');
        if (!userId) {
          navigate("/login");
          return;
        }

        const response = await axios.get(`http://localhost:8080/products/${id}`);
        setProduct(response.data);
      } catch (error) {
        console.error('There was an error fetching the product!', error);
      }
    };

    fetchData();
  }, [id, navigate]);

  const handleAddToCart = async () => {
    try {
      const userId = localStorage.getItem('userId');
      const email = localStorage.getItem('email');
      const password = localStorage.getItem('password');
      const authHeader = 'Basic ' + btoa(`${email}:${password}`);
  
      await axios.post(`http://localhost:8080/cart/${userId}/add/${id}`, {}, {
        headers: { 'Authorization': authHeader }
      });
  
      console.log('Product added to cart:', product);

      await updateCartCounter();

      window.dispatchEvent(new Event('cartUpdated'));
    } catch (error) {
      console.error('Error adding product to cart:', error);
    }
  };
  

  if (!product) return <div>Loading...</div>;

  return (
    <div className={productsCSS.wrapper}>
      <div className={productsCSS.productImg}>
        <img 
          src={`http://localhost:8080/imgs/${product.category}/${product.image}`} 
          alt={product.name} 
        />
      </div>
      <div className={productsCSS.productInfo}>
        <div className={productsCSS.productText}>
          <h1>{product.name}</h1>
          <h2>by {product.brand}</h2>
          <p>{product.description}</p>
        </div>
        <div className={productsCSS.productPriceBtn}>
          <p><span>{product.price}</span>$</p>
          <button type="button" onClick={handleAddToCart}>Add to Cart</button>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
