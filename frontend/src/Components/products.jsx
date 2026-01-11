import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import productsCSS from './products.module.css';

const Products = () => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    axios.get('http://localhost:8080/products')
      .then(response => {
        setProducts(response.data);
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

  return (
    <div className={productsCSS.wrapper}>
      {products.map(product => (
        <div key={product.id} className={productsCSS.wrapper}>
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
              <p>{truncateDescription(product.description)}</p>
            </div>
            <div className={productsCSS.productPriceBtn}>
              <p><span>{product.price}</span>$</p>
              <Link to={`/product/${product.id}`}>
                <button type="button">More Info</button>
              </Link>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default Products;