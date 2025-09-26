import React, { useState } from "react";
import api from "./api";
import { TextField, Button, Box, Container, Alert, Radio, RadioGroup } from "@mui/material";

const Register = () => {

    const [name, setName] = useState("")
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [confir_password, setConfirm_password] = useState("")

    const [showAlert, setShowAlert] = useState(false);

    const haldleSubmit = async (e) => {
        e.preventDefault()

        try {

            if (password !== confir_password) {

                alert("Password and Confirm password does not match!")
            }
            else {
                // const response = await api().get('getUser',)
                const res = await api().post('register', {
                    name: name,
                    email: email,
                    password: password
                })

                if (res.data.status === true) {

                    setShowAlert(true);

                    // Reset the form fields
                    setName("");
                    setEmail("");
                    setPassword("");
                    setConfirm_password("");
                }
                else {

                    const errors = res.data.errors;
                    const allErrors = Object.values(errors).flat();

                    alert(allErrors.join("/n"));

                    console.log("Error:", res.data.message)
                    console.log("Error:", res.data.errors)
                }

            }

        }
        catch (err) {
            console.log(err)
        }

    }

    return (
        <>
            <h2>Register Form</h2>
            <Container>
                <Box>

                    {showAlert && (
                        <Alert severity="success" sx={{ mt: 2 }} onClose={() => setShowAlert(false)}>
                            Form submitted successfully!
                        </Alert>
                    )}

                    <form onSubmit={haldleSubmit}>

                        <TextField type="text"
                            name="name"
                            label="Name"
                            className="name"
                            onChange={e => setName(e.target.value)}
                            value={name}
                            placeholder="Enter Name: "
                            margin="normal"
                            fullWidth />

                        <TextField type="text"
                            name="email"
                            label="Email"
                            className="email"
                            onChange={e => setEmail(e.target.value)}
                            value={email}
                            placeholder="Enter Email: "
                            margin="normal"
                            fullWidth />

                        <TextField type="password"
                            name="password"
                            className="password"
                            label="Password"
                            onChange={e => setPassword(e.target.value)}
                            value={password}
                            placeholder="Enter password: "
                            margin="normal"
                            fullWidth />

                        <TextField type="password"
                            name="confir_password"
                            className="confir_password"
                            label="Confirm Password"
                            onChange={e => setConfirm_password(e.target.value)}
                            value={confir_password}
                            placeholder="Enter confirm password: "
                            margin="normal"
                            fullWidth />

                        <Button type="submit" variant="contained" color="primary" >Submit</Button>


                    </form>

                </Box>
            </Container>
        </>
    )
}

export default Register;