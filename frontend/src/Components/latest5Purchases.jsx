import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { Table } from 'react-bootstrap';

const Latest5Purchases = () => {
  const [lastPurchases, setLastPurchases] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      const response = await axios.get("http://localhost:8080/purchase/latestfivePurchases");
      setLastPurchases(response.data);
    };
    fetchData();
  }, []);

  return (
    <div>
      <Table striped bordered hover variant="light">
        <thead>
          <tr>
            <th>Purchase ID</th>
            <th>Product Name</th>
            <th>Category</th>
            <th>Brand</th>
            <th>Price</th>
            <th>Quantity</th>
            <th>User Name</th>
            <th>Total Amount</th>
            <th>Purchase Date</th>
          </tr>
        </thead>
        <tbody>
          {lastPurchases.map((purchase) =>
            purchase.purchasedItems.map((item, index) => (
              <tr key={`${purchase.id}-${item.id}`}>
                {index === 0 && (
                  <td rowSpan={purchase.purchasedItems.length}>{purchase.id}</td>
                )}
                <td>{item.product.name}</td>
                <td>{item.product.category}</td>
                <td>{item.product.brand}</td>
                <td>{item.product.price}</td>
                <td>{item.quantity}</td>
                {index === 0 && (
                  <>
                    <td rowSpan={purchase.purchasedItems.length}>{`${purchase.user.firstname} ${purchase.user.lastname}`}</td>
                    <td rowSpan={purchase.purchasedItems.length}>{purchase.totalAmount}</td>
                    <td rowSpan={purchase.purchasedItems.length}>{new Date(purchase.purchaseDate).toLocaleString()}</td>
                  </>
                )}
              </tr>
            ))
          )}
        </tbody>
      </Table>
    </div>
  );
};

export default Latest5Purchases;
