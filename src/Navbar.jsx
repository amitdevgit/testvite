import React from "react";
import { AppBar, Toolbar, Box, Button, Typography } from "@mui/material";
import { Link } from "react-router-dom";
import api from "./api";
import { useNavigate } from "react-router-dom";

const Navbar = () => {

    const Navigate = useNavigate()

    const logout = async () => {

        const token = localStorage.getItem("token")

        try {

            if (token) {
                const res = await api().post('/logout', token, {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                });

                if (res.data.status === true) {
                    console.log(res.data)
                    localStorage.removeItem("token")
                    localStorage.removeItem("user")

                    Navigate('/login')
                }
            }

        }
        catch (err) {
            console.log(err)
        }

    }

    return (
        <>
            <AppBar position="fixed" color="primary">
                <Toolbar>
                    <Button
                        variant="contained"
                        color="info"
                        sx={{ mr: 2 }}
                        component={Link}
                        to="/dashboard"
                    >Dashboard</Button>

                    <Button
                        to="/product"
                        component={Link}
                        variant="contained" color="primary" sx={{ mr: 2 }}>Product</Button>

                        <Button 
                        variant="contained" 
                        color="primary" 
                        sx={{ mr: 2 }}
                        component={Link}
                        to="/productList"
                        >
                          ProductList
                        </Button>

                    <Box sx={{ flexGrow: 1 }} />

                    <Button variant="contained" color="info" onClick={logout}>Logout</Button>
                </Toolbar>
            </AppBar>

        </>
    )
}

export default Navbar