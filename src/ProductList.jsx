import { Box, Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Container, Button } from '@mui/material'
import React, { useEffect, useState } from 'react'
import Navbar from './Navbar'
import api from './api'
import EditProductForm from './EditProductForm';

export const ProductList = () => {

    const [productData, setProductData] = useState([])
    const [editingProduct, setEditingProduct] = useState(null);

    useEffect(() => {
        fetchData();
    }, [])

    const fetchData = async () => {

        const token = localStorage.getItem("token")
        try {
            const res = await api().get('/productlist', {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            });

            if(res.data.status===true) {
                setProductData(res.data.data)
            }
        }
        catch(err) {
            console.log(err)
        }
    }

    const handleDelete = async (id) => {
         if (!window.confirm("Are you sure you want to delete this product?")) return;
        try {

            const token = localStorage.getItem("token")

            const res = await api().delete(`/deleteProduct/${id}`, {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            });

            if(res.data.status===true) {
                console.log(res.data)
                alert("Data has been deleted!")
                fetchData();
            }
        }
        catch(err) {
            console.log(err)
        }
    }

  return (
    <>
    <Navbar/>

   <Container component={Paper} sx={{ margin: 0}}>
    <h2>ProductList</h2>

        <Table>
            <TableHead>
                <TableRow>
                    <TableCell>Name</TableCell>
                    <TableCell>Amount</TableCell>
                    <TableCell>Category</TableCell>
                    <TableCell>Description</TableCell>
                    <TableCell>Status</TableCell>
                    <TableCell>Photo</TableCell>
                    <TableCell>Action</TableCell>
                </TableRow>
            </TableHead>
            <TableBody>
                {productData.map((value, index) => (
                <TableRow key={index}>
                    <TableCell>{value.name}</TableCell>
                     <TableCell>{value.amount}</TableCell>
                      <TableCell>{value.category}</TableCell>
                      <TableCell>{value.description}</TableCell>
                       <TableCell>{value.status}</TableCell>
                       <TableCell>
                        <img
                        width="80"
                        height="80"
                        src={`http://localhost:8000/storage/${value.photo_path}`} />
                       </TableCell>
                       <TableCell>
                        <Button variant="text" color="error" 
                        onClick={() => handleDelete(value.id)} // pass the id here
                        >
                         Delete
                       </Button>
                       <Button
  variant="text"
  color="primary"
  onClick={() => setEditingProduct(value)}
>
  Edit
</Button>
                       </TableCell>
                </TableRow>
                ))}
                
            </TableBody>
        </Table>
    
    </Container>

    {/* Edit Form: Rendered only if a product is being edited */}
  {editingProduct && (
    <EditProductForm
      product={editingProduct}
      onClose={() => setEditingProduct(null)}
      onUpdated={fetchData}
    />
  )}
    </>
  )
}
