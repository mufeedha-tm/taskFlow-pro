import React, { useRef, useState } from "react";
import {
  Box,
  Button,
  Container,
  TextField,
  Typography,
  Paper,
  Snackbar,
  Alert,
} from "@mui/material";
import { Formik } from "formik";
import * as Yup from "yup";
import { motion } from "framer-motion";
import emailjs from "@emailjs/browser";
import PageTransition from "../components/PageTransition";

const validationSchema = Yup.object({
  name: Yup.string().min(3, "Minimum 3 characters").required("Name is required"),
  email: Yup.string().email("Invalid email").required("Email is required"),
  message: Yup.string().min(10, "Minimum 10 characters").required("Message is required"),
});

const Contact = () => {
  const formRef = useRef();
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState({ open: false, message: "", severity: "success" });

  const handleSubmit = (values, { resetForm }) => {
    setLoading(true);

    emailjs
      .sendForm(
        "service_fnabwat",
        "template_qcfe0gw",
        formRef.current,
        "3iAeoL60gUcpim-J4"
      )
      .then(
        () => {
          setToast({ open: true, message: "Message sent successfully!", severity: "success" });
          resetForm();
        },
        () => {
          setToast({ open: true, message: "Failed to send message.", severity: "error" });
        }
      )
      .finally(() => setLoading(false));
  };

  return (
    <PageTransition>
      <Container maxWidth="sm">
        <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }}>
          <Paper elevation={4} sx={{ p: 4, mt: 6 }}>
            <Typography variant="h4" gutterBottom>
              Contact Us
            </Typography>
            <Typography color="text.secondary" mb={3}>
              Have a question or feedback? We'd love to hear from you.
            </Typography>

            <Formik
              initialValues={{ name: "", email: "", message: "" }}
              validationSchema={validationSchema}
              onSubmit={handleSubmit}
            >
              {({ handleSubmit, handleChange, values, errors, touched }) => (
                <form ref={formRef} onSubmit={handleSubmit}>
                  <TextField
                    fullWidth
                    label="Your Name"
                    name="name"
                    margin="normal"
                    value={values.name}
                    onChange={handleChange}
                    error={touched.name && Boolean(errors.name)}
                    helperText={touched.name && errors.name}
                  />

                  <TextField
                    fullWidth
                    label="Email Address"
                    name="email"
                    margin="normal"
                    value={values.email}
                    onChange={handleChange}
                    error={touched.email && Boolean(errors.email)}
                    helperText={touched.email && errors.email}
                  />

                  <TextField
                    fullWidth
                    label="Message"
                    name="message"
                    margin="normal"
                    multiline
                    rows={4}
                    value={values.message}
                    onChange={handleChange}
                    error={touched.message && Boolean(errors.message)}
                    helperText={touched.message && errors.message}
                  />

                  <Button
                    type="submit"
                    variant="contained"
                    fullWidth
                    disabled={loading}
                    sx={{ mt: 3, py: 1.2 }}
                  >
                    {loading ? "Sending..." : "Send Message"}
                  </Button>
                </form>
              )}
            </Formik>
          </Paper>
        </motion.div>
      </Container>

      <Snackbar
        open={toast.open}
        autoHideDuration={4000}
        onClose={() => setToast({ ...toast, open: false })}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      >
        <Alert severity={toast.severity} variant="filled">
          {toast.message}
        </Alert>
      </Snackbar>
    </PageTransition>
  );
};

export default Contact;
