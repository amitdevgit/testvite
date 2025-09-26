import React, { useState } from "react";
import {
  Container,
  TextField,
  Button,
  Select,
  MenuItem,
  InputLabel,
  FormControl,
  RadioGroup,
  FormControlLabel,
  Radio,
  Typography,
  Box,
  Alert,
} from "@mui/material";
import api from "./api"; // your axios instance
import Navbar from "./Navbar";
import { useNavigate } from "react-router-dom";

const Product = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    amount: "",
    category: "",
    status: "active",
    description: "",
  });
  const [photo, setPhoto] = useState(null);
  const [successMsg, setSuccessMsg] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  // Handle form input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // Handle file input separately
  const handleFileChange = (e) => {
    setPhoto(e.target.files[0]);
  };

  // Submit form data
  const handleSubmit = async (e) => {
    e.preventDefault();

    const token = localStorage.getItem("token"); // assume stored token

    const data = new FormData();
    data.append("name", formData.name);
    data.append("amount", formData.amount);
    data.append("category", formData.category);
    data.append("status", formData.status);
    data.append("description", formData.description);
    if (photo) data.append("photo_path", photo);

    try {
      const res = await api().post("/product", data, {
        headers: {
          "Content-Type": "multipart/form-data",
          Authorization: `Bearer ${token}`,
        },
      });

      console.log(res.data)

      setSuccessMsg("Product created successfully!");
      setErrorMsg("");
      setFormData({
        name: "",
        amount: "",
        category: "",
        status: "active",
        description: "",
      });
      setPhoto(null);

      navigate("/productlist");
    } catch (error) {
      setErrorMsg(
        error.response?.data?.message || "Something went wrong, try again."
      );
      setSuccessMsg("");
    }
  };

  return (
    <>
    <Navbar/>
    <Container maxWidth="sm" sx={{ mt: 4 }}>
      <Typography variant="h4" mb={3}>
        Create Product
      </Typography>

      {successMsg && <Alert severity="success">{successMsg}</Alert>}
      {errorMsg && <Alert severity="error">{errorMsg}</Alert>}

      <Box component="form" onSubmit={handleSubmit} encType="multipart/form-data">
        <TextField
          label="Name"
          name="name"
          value={formData.name}
          onChange={handleChange}
          fullWidth
          margin="normal"
          required
        />

        <TextField
          label="Amount"
          name="amount"
          type="number"
          value={formData.amount}
          onChange={handleChange}
          fullWidth
          margin="normal"
          required
        />

        <FormControl fullWidth margin="normal" required>
          <InputLabel id="category-label">Category</InputLabel>
          <Select
            labelId="category-label"
            name="category"
            value={formData.category}
            label="Category"
            onChange={handleChange}
          >
            <MenuItem value="">Select Category</MenuItem>
            <MenuItem value="electronics">Electronics</MenuItem>
            <MenuItem value="apparel">Apparel</MenuItem>
            <MenuItem value="food">Food</MenuItem>
          </Select>
        </FormControl>

        <FormControl component="fieldset" margin="normal">
          <Typography component="legend">Status</Typography>
          <RadioGroup
            row
            name="status"
            value={formData.status}
            onChange={handleChange}
          >
            <FormControlLabel value="active" control={<Radio />} label="Active" />
            <FormControlLabel value="inactive" control={<Radio />} label="Inactive" />
          </RadioGroup>
        </FormControl>

        <TextField
          label="Description"
          name="description"
          value={formData.description}
          onChange={handleChange}
          multiline
          rows={4}
          fullWidth
          margin="normal"
        />

        <Button variant="contained" component="label" sx={{ mt: 2 }}>
          Upload Photo
          <input
            type="file"
            hidden
            name="photo_path"
            accept="image/*"
            onChange={handleFileChange}
          />
        </Button>
        {photo && <Typography mt={1}>{photo.name}</Typography>}

        <Button
          type="submit"
          variant="contained"
          color="primary"
          fullWidth
          sx={{ mt: 3 }}
        >
          Submit
        </Button>
      </Box>
    </Container>
    </>
  );
};

export default Product;
