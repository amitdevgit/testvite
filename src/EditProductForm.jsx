// EditProductForm.js
import React, { useState, useEffect } from 'react';
import {
  Box,
  Button,
  TextField,
  Select,
  MenuItem,
  Paper
} from '@mui/material';
import api from './api';

const EditProductForm = ({ product, onClose, onUpdated }) => {
  const [formData, setFormData] = useState({
    name: '',
    amount: '',
    category: '',
    description: '',
    status: ''
  });

  useEffect(() => {
    if (product) {
      setFormData({
        name: product.name,
        amount: product.amount,
        category: product.category,
        description: product.description,
        status: product.status
      });
    }
  }, [product]);

  const handleUpdate = async (e) => {
    e.preventDefault();

    try {
      const token = localStorage.getItem("token");

      const res = await api().put(`/updateProduct/${product.id}`, formData, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (res.data.status === true) {
        alert("Product updated successfully!");
        onUpdated(); // notify parent to refresh list
        onClose();   // close the form
      } else {
        alert("Failed to update product.");
      }
    } catch (err) {
      console.error(err);
      alert("Something went wrong.");
    }
  };

  return (
    <Box component={Paper} sx={{ p: 3, mt: 4 }}>
      <h3>Edit Product</h3>
      <form onSubmit={handleUpdate}>
        <TextField
          label="Name"
          fullWidth
          sx={{ my: 1 }}
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
        />
        <TextField
          label="Amount"
          type="number"
          fullWidth
          sx={{ my: 1 }}
          value={formData.amount}
          onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
        />
        <TextField
          label="Category"
          fullWidth
          sx={{ my: 1 }}
          value={formData.category}
          onChange={(e) => setFormData({ ...formData, category: e.target.value })}
        />
        <TextField
          label="Description"
          fullWidth
          multiline
          rows={3}
          sx={{ my: 1 }}
          value={formData.description}
          onChange={(e) => setFormData({ ...formData, description: e.target.value })}
        />
        <Select
          fullWidth
          sx={{ my: 1 }}
          value={formData.status}
          onChange={(e) => setFormData({ ...formData, status: e.target.value })}
        >
          <MenuItem value="Active">Active</MenuItem>
          <MenuItem value="Inactive">Inactive</MenuItem>
        </Select>

        <Box sx={{ mt: 2 }}>
          <Button type="submit" variant="contained">Update</Button>
          <Button
            variant="outlined"
            sx={{ ml: 2 }}
            color="secondary"
            onClick={onClose}
          >
            Cancel
          </Button>
        </Box>
      </form>
    </Box>
  );
};

export default EditProductForm;