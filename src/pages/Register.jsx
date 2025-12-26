import React from "react";
import { Box, Button, Container, TextField, Typography, Paper } from "@mui/material";
import { Formik } from "formik";
import * as Yup from "yup";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { motion } from "framer-motion";
import PageTransition from "../components/PageTransition";

const validationSchema = Yup.object({
  name: Yup.string().min(3, "Minimum 3 characters").required("Name is required"),
  email: Yup.string().email("Invalid email").required("Email is required"),
  password: Yup.string().min(6, "Minimum 6 characters").required("Password is required"),
});

const Register = () => {
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = (values) => {
    register(values);
    navigate("/login");
  };

  return (
    <PageTransition>
      <Container maxWidth="sm">
        <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }}>
          <Paper elevation={4} sx={{ p: 4, mt: 8 }}>
            <Typography variant="h4" gutterBottom>Create your account</Typography>
            <Typography color="text.secondary" mb={3}>Start managing your projects professionally.</Typography>
            <Formik initialValues={{ name: "", email: "", password: "" }} validationSchema={validationSchema} onSubmit={handleSubmit}>
              {({ handleSubmit, handleChange, values, errors, touched }) => (
                <form onSubmit={handleSubmit}>
                  <TextField fullWidth label="Full Name" name="name" margin="normal" value={values.name} onChange={handleChange} error={touched.name && Boolean(errors.name)} helperText={touched.name && errors.name} />
                  <TextField fullWidth label="Email Address" name="email" margin="normal" value={values.email} onChange={handleChange} error={touched.email && Boolean(errors.email)} helperText={touched.email && errors.email} />
                  <TextField fullWidth label="Password" name="password" type="password" margin="normal" value={values.password} onChange={handleChange} error={touched.password && Boolean(errors.password)} helperText={touched.password && errors.password} />
                  <Button fullWidth type="submit" variant="contained" sx={{ mt: 3, py: 1.2 }}>Register</Button>
                </form>
              )}
            </Formik>
            <Typography align="center" mt={2}>Already have an account? <Link to="/login">Login</Link></Typography>
          </Paper>
        </motion.div>
      </Container>
    </PageTransition>
  );
};

export default Register;
