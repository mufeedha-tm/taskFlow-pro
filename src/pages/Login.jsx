import React, { useState } from "react";
import { Box, Button, Container, TextField, Typography, Paper, Alert } from "@mui/material";
import { Formik } from "formik";
import * as Yup from "yup";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { motion } from "framer-motion";
import PageTransition from "../components/PageTransition";

const validationSchema = Yup.object({
  email: Yup.string().email("Invalid email").required("Email is required"),
  password: Yup.string().required("Password is required"),
});

const Login = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [error, setError] = useState("");

  const handleSubmit = (values) => {
    const success = login(values.email, values.password);
    if (success) navigate("/dashboard");
    else setError("Invalid credentials or user not registered");
  };

  return (
    <PageTransition>
      <Container maxWidth="sm">
        <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }}>
          <Paper elevation={4} sx={{ p: 4, mt: 8 }}>
            <Typography variant="h4" gutterBottom>Welcome back</Typography>
            <Typography color="text.secondary" mb={3}>Login to access your workspace.</Typography>
            {error && <Alert severity="error">{error}</Alert>}
            <Formik initialValues={{ email: "", password: "" }} validationSchema={validationSchema} onSubmit={handleSubmit}>
              {({ handleSubmit, handleChange, values, errors, touched }) => (
                <form onSubmit={handleSubmit}>
                  <TextField fullWidth label="Email Address" name="email" margin="normal" value={values.email} onChange={handleChange} error={touched.email && Boolean(errors.email)} helperText={touched.email && errors.email} />
                  <TextField fullWidth label="Password" name="password" type="password" margin="normal" value={values.password} onChange={handleChange} error={touched.password && Boolean(errors.password)} helperText={touched.password && errors.password} />
                  <Button fullWidth type="submit" variant="contained" sx={{ mt: 3, py: 1.2 }}>Login</Button>
                </form>
              )}
            </Formik>
            <Typography align="center" mt={2}>Don't have an account? <Link to="/register">Register</Link></Typography>
          </Paper>
        </motion.div>
      </Container>
    </PageTransition>
  );
};

export default Login;
