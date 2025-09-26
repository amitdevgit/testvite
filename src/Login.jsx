import React, { useState } from "react";
import { TextField, Button, Box, Container } from "@mui/material";
import api from "./api";
import { useNavigate } from "react-router-dom";

const Login = () => {

    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")

    const Navigate = useNavigate()

    const [showAlert, setShowAlert] = useState(false);

    const haldleSubmit = async (e) => {
        e.preventDefault()

        try {
            const res = await api().post('login', {
                email: email,
                password: password
            })

            if (res.data.status === true) {

                console.log(res.data)

                localStorage.setItem("token", res.data.token)
                localStorage.setItem("user", res.data.user)

                Navigate('/dashboard');
            }
            else {

                const errors = res.data.errors;

                if (errors && typeof errors === 'object') {
                    const allErrors = Object.values(errors).flat();
                    alert(allErrors.join("\n"));
                } else {
                    alert(res.data.message);
                }

                console.log("Error:", res.data.message)
                console.log("Error:", res.data.errors)
            }


        }
        catch (err) {
            console.log(err)
        }

    }

    return (
        <>
            <h2>Login Form</h2>
            <Container>
                <Box>

                    {showAlert && (
                        <Alert severity="success" sx={{ mt: 2 }} onClose={() => setShowAlert(false)}>
                            Form submitted successfully!
                        </Alert>
                    )}

                    <form onSubmit={haldleSubmit}>


                        <TextField
                            type="text"
                            label="email"
                            name="email"
                            className="email"
                            onChange={e => setEmail(e.target.value)}
                            value={email}
                            placeholder="Enter Your Email: "
                            margin="normal"
                            fullWidth />

                        <TextField
                            type="password"
                            name="password"
                            label="password"
                            className="password"
                            onChange={e => setPassword(e.target.value)}
                            value={password}
                            placeholder="Enter Your password: "
                            margin="normal"
                            fullWidth />

                        <Button type="submit" variant="contained" color="primary" >Login</Button>

                    </form>

                </Box>
            </Container>
        </>
    )
}

export default Login