import React, { useState } from 'react';
import axios from 'axios';
import { getAuthHeader } from '../utils/cartUtils';
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';

const AddProducts = () => {
  const [product, setProduct] = useState({
    name: '',
    category: 'Phone',
    brand: '',
    price: '',
    stock: '',
    description: '',
    image: null,
  });
  const handleChange = (e) => {
    const { name, value } = e.target;
    setProduct({
      ...product,
      [name]: value,
    });
  };

  const handleImageChange = (e) => {
    setProduct({
      ...product,
      image: e.target.files[0],
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append('name', product.name);
    formData.append('category', product.category);
    formData.append('brand', product.brand);
    formData.append('price', product.price);
    formData.append('stock', product.stock);
    formData.append('description', product.description);

    const imageName = product.name.replace(/\s+/g, '_');
    formData.append('image', product.image, `${imageName}.jpg`);

    try {
      const auth = getAuthHeader();
      const response = await axios.post('http://localhost:8080/admin/products', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
          Authorization: auth,
        },
      });

      console.log('Product added successfully:', response.data);
      setProduct({
        name: '',
        category: '',
        brand: '',
        price: '',
        stock: '',
        description: '',
        image: null,
      });
    } catch (error) {
      console.error('Error adding product:', error);
    }
  };
  const formStyles = {
    padding:"0 20rem"
  }
  return (
    <div className="formContainer" style={formStyles}>
      <Form onSubmit={handleSubmit} style={{ marginTop: '100px' }}>
      <Form.Group className="mb-3" controlId="formProductName">
        <Form.Label>Product Name</Form.Label>
        <Form.Control
          type="text"
          name="name"
          placeholder="Product Name"
          value={product.name}
          onChange={handleChange}
          required
        />
      </Form.Group>

      <Form.Group className="mb-3" controlId="formProductCategory">
        <Form.Label>Category</Form.Label>
        <Form.Select
          name="category"
          value={product.category}
          onChange={handleChange}
          required
        >
          <option value="Phone">Phone</option>
          <option value="Laptop">Laptop</option>
          <option value="Accessories">Accessories</option>
        </Form.Select>
      </Form.Group>

      <Form.Group className="mb-3" controlId="formProductBrand">
        <Form.Label>Brand</Form.Label>
        <Form.Control
          type="text"
          name="brand"
          placeholder="Brand"
          value={product.brand}
          onChange={handleChange}
          required
        />
      </Form.Group>

      <Form.Group className="mb-3" controlId="formProductPrice">
        <Form.Label>Price</Form.Label>
        <Form.Control
          type="number"
          name="price"
          placeholder="Price"
          value={product.price}
          onChange={handleChange}
          required
        />
      </Form.Group>

      <Form.Group className="mb-3" controlId="formProductStock">
        <Form.Label>Stock</Form.Label>
        <Form.Control
          type="number"
          name="stock"
          placeholder="Stock"
          value={product.stock}
          onChange={handleChange}
          required
        />
      </Form.Group>

      <Form.Group className="mb-3" controlId="formProductDescription">
        <Form.Label>Description</Form.Label>
        <Form.Control
          as="textarea"
          name="description"
          placeholder="Description"
          value={product.description}
          onChange={handleChange}
          required
        />
      </Form.Group>

      <Form.Group className="mb-3" controlId="formProductImage">
        <Form.Label>Image</Form.Label>
        <Form.Control
          type="file"
          name="image"
          accept="image/*"
          onChange={handleImageChange}
          required
        />
      </Form.Group>

      <Button variant="primary" type="submit">
        Add Product
       
      </Button>
    </Form>
    </div>
    
  );
};

export default AddProducts;
