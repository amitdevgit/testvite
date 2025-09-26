import React, { useState } from "react";
import { useEffect } from "react";
// import api from "./api";
import Navbar from "./Navbar";
import { useNavigate } from "react-router-dom";
import AppBar from '@mui/material/AppBar'
import Toolbar from '@mui/material/Toolbar'
import Typography from '@mui/material/Typography'

const Dashboard = () => {

    const Navigate = useNavigate()
    const [username, setUsername] = useState("")

    useEffect( () => {

    //     const token = localStorage.getItem("token")

    // if(!token) {
    //     Navigate('/login')
    // }

    },[])

    useEffect( () => {

        const user = localStorage.getItem("user")
        setUsername(user)
        // alert(username)

    },[])
 
    return (
        <>
        <Navbar/>
        <h2>Hi, {username}</h2>
        </>
    )
}

export default Dashboard