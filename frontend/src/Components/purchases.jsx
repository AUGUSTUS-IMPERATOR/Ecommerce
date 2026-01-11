import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { Table } from 'react-bootstrap';

const AllPurchases = () => {
  const [allPurchases, setAllPurchases] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get('http://localhost:8080/purchase/Allpurchases');
        setAllPurchases(response.data);
      } catch (error) {
        console.error('Error fetching purchases:', error);
      }
    };

    fetchData();
  }, []);

  const calculateTotal = () => {
    return allPurchases.reduce((total, purchase) => 
      total + purchase.purchasedItems.reduce((subTotal, item) => 
        subTotal + item.quantity * item.product.price, 0), 0
    ).toFixed(2);
  };

  return (
    <div>
      <h1>All Purchases</h1>
      {allPurchases.length > 0 ? (
        <Table striped bordered hover variant="light">
          <thead>
            <tr>
              <th>Product</th>
              <th>Image</th>
              <th>Quantity</th>
              <th>Price</th>
              <th>Total</th>
              <th>User</th>
              <th>Purchase Date</th>
            </tr>
          </thead>
          <tbody>
            {allPurchases.map(purchase => (
              purchase.purchasedItems.length > 0 ? (
                purchase.purchasedItems.map(item => (
                  <tr key={item.id}>
                    <td>{item.product.name}</td>
                    <td>
                      <img src={`http://localhost:8080/imgs/${item.product.category}/${item.product.image}`} alt={item.product.name} style={{ width: '100px', height: 'auto' }}/>
                    </td>
                    <td>{item.quantity}</td>
                    <td>${item.product.price.toFixed(2)}</td>
                    <td>${(item.quantity * item.product.price).toFixed(2)}</td>
                    <td>{`${purchase.user.firstname} ${purchase.user.lastname}`}</td>
                    <td>{new Date(purchase.purchaseDate).toLocaleString()}</td>
                  </tr>
                ))
              ) : null
            ))}
            <tr>
              <td colSpan="4" style={{ textAlign: 'right' }}>Total</td>
              <td>${calculateTotal()}</td>
              <td colSpan="4"></td>
            </tr>
          </tbody>
        </Table>
      ) : (
        <p>No purchases found.</p>
      )}
    </div>
  );
};

export default AllPurchases;
