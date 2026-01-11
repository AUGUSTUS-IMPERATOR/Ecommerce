import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import styles from './FeaturedProducts.module.css'; 

const FeaturedProducts = () => {
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    axios.get('http://localhost:8080/products')
      .then(response => {
        const products = response.data;
        const categories = ['Laptop', 'Phone', 'Accessories'];

        const selectedProducts = categories.map(category => {
          const productsInCategory = products.filter(product => product.category === category);
          if (productsInCategory.length > 0) {
            return productsInCategory[Math.floor(Math.random() * productsInCategory.length)];
          }
          return null;
        }).filter(Boolean);
        setFeaturedProducts(selectedProducts);
      })
      .catch(error => {
        console.error('There was an error fetching the products!', error);
      });
  }, []);

  const truncateDescription = (description) => {
    const words = description.split(' ');
    if (words.length > 10) {
      return words.slice(0, 10).join(' ') + '...';
    }
    return description;
  };

  const handleProductClick = (productId) => {
    navigate(`/product/${productId}`);
  };
  const titleStyles = {
    marginTop:"3rem",
    fontWeight:"Bolder"
  }
  return (
    <>
    <h1 style={titleStyles}>Featured Products</h1>
    <div className={styles.wrapper}>
      {featuredProducts.map(product => (
        <div 
          key={product.id} 
          className={styles.product}
          onClick={() => handleProductClick(product.id)}
        >
          <div className={styles.productImg}>
            <img 
              src={`http://localhost:8080/imgs/${product.category}/${product.image}`} 
              alt={product.name} 
            />
          </div>
          <div className={styles.productInfo}>
            <div className={styles.productText}>
              <h2>{product.name}</h2>
              <h3>{product.category}</h3>
              <p>{truncateDescription(product.description)}</p>
            </div>
            <div className={styles.productPriceBtn}>
              <p><span>${product.price}</span></p>
              <button>View Product</button>
            </div>
          </div>
        </div>
      ))}
    </div>
    </>
  );
}

export default FeaturedProducts;
