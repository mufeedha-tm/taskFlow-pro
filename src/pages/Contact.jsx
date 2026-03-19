import React, { useRef, useState } from "react";
import {
  Alert,
  Box,
  Button,
  Container,
  Paper,
  Snackbar,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import {
  AlternateEmailRounded,
  CallRounded,
  SupportAgentRounded,
} from "@mui/icons-material";
import { alpha, useTheme } from "@mui/material/styles";
import { Formik } from "formik";
import * as Yup from "yup";
import { motion } from "framer-motion";
import emailjs from "@emailjs/browser";
import PageTransition from "../components/PageTransition";

const validationSchema = Yup.object({
  email: Yup.string().email("Invalid email").required("Email is required"),
  message: Yup.string().min(10, "Minimum 10 characters").required("Message is required"),
  name: Yup.string().min(3, "Minimum 3 characters").required("Name is required"),
});

const contactCards = [
  {
    icon: <SupportAgentRounded />,
    text: "Priority design and workflow support for your workspace.",
    title: "Strategy Support",
  },
  {
    icon: <AlternateEmailRounded />,
    text: "hello@taskflowpro.dev",
    title: "Email Channel",
  },
  {
    icon: <CallRounded />,
    text: "+91 98765 43210",
    title: "Call Window",
  },
];

const Contact = () => {
  const theme = useTheme();
  const formRef = useRef(null);
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState({
    message: "",
    open: false,
    severity: "success",
  });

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
          setToast({
            message: "Message sent successfully!",
            open: true,
            severity: "success",
          });
          resetForm();
        },
        () => {
          setToast({
            message: "Failed to send message.",
            open: true,
            severity: "error",
          });
        }
      )
      .finally(() => setLoading(false));
  };

  return (
    <PageTransition>
      <Container disableGutters maxWidth="lg">
        <Paper sx={{ overflow: "hidden", p: 0 }}>
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: { md: "0.9fr 1.1fr", xs: "1fr" },
            }}
          >
            <Box
              sx={{
                background:
                  "linear-gradient(160deg, rgba(15,118,110,0.98), rgba(234,88,12,0.88))",
                color: "#fff",
                p: { md: 4.5, xs: 3 },
              }}
            >
              <motion.div
                animate={{ opacity: 1, y: 0 }}
                initial={{ opacity: 0, y: 20 }}
                transition={{ duration: 0.45 }}
              >
                <Stack spacing={2.2}>
                  <Typography variant="h2">Let&apos;s shape something standout.</Typography>
                  <Typography sx={{ color: "rgba(255,255,255,0.84)" }}>
                    Reach out for support, collaboration, or product feedback. The
                    contact experience now matches the rest of the upgraded visual system.
                  </Typography>
                  {contactCards.map((item) => (
                    <Box
                      key={item.title}
                      sx={{
                        backgroundColor: "rgba(255,255,255,0.1)",
                        border: "1px solid rgba(255,255,255,0.12)",
                        borderRadius: 4,
                        p: 2,
                      }}
                    >
                      <Stack alignItems="center" direction="row" spacing={1.5}>
                        {item.icon}
                        <Box>
                          <Typography variant="h6">{item.title}</Typography>
                          <Typography sx={{ color: "rgba(255,255,255,0.8)" }} variant="body2">
                            {item.text}
                          </Typography>
                        </Box>
                      </Stack>
                    </Box>
                  ))}
                </Stack>
              </motion.div>
            </Box>

            <Box sx={{ p: { md: 4.5, xs: 3 } }}>
              <Typography variant="h3">Send a message</Typography>
              <Typography color="text.secondary" sx={{ mt: 1, mb: 2.5 }}>
                Tell us what you need and we&apos;ll get back with clarity, not fluff.
              </Typography>

              <Formik
                initialValues={{ email: "", message: "", name: "" }}
                onSubmit={handleSubmit}
                validationSchema={validationSchema}
              >
                {({ errors, handleChange, handleSubmit, touched, values }) => (
                  <form ref={formRef} onSubmit={handleSubmit}>
                    <TextField
                      error={touched.name && Boolean(errors.name)}
                      fullWidth
                      helperText={touched.name && errors.name}
                      label="Your Name"
                      margin="normal"
                      name="name"
                      onChange={handleChange}
                      value={values.name}
                    />
                    <TextField
                      error={touched.email && Boolean(errors.email)}
                      fullWidth
                      helperText={touched.email && errors.email}
                      label="Email Address"
                      margin="normal"
                      name="email"
                      onChange={handleChange}
                      value={values.email}
                    />
                    <TextField
                      error={touched.message && Boolean(errors.message)}
                      fullWidth
                      helperText={touched.message && errors.message}
                      label="Message"
                      margin="normal"
                      multiline
                      name="message"
                      onChange={handleChange}
                      rows={5}
                      value={values.message}
                    />
                    <Button
                      disabled={loading}
                      sx={{
                        mt: 2.5,
                        boxShadow: `0 18px 40px ${alpha(theme.palette.primary.main, 0.24)}`,
                      }}
                      type="submit"
                      variant="contained"
                    >
                      {loading ? "Sending..." : "Send Message"}
                    </Button>
                  </form>
                )}
              </Formik>
            </Box>
          </Box>
        </Paper>
      </Container>

      <Snackbar
        anchorOrigin={{ horizontal: "center", vertical: "bottom" }}
        autoHideDuration={4000}
        onClose={() => setToast((current) => ({ ...current, open: false }))}
        open={toast.open}
      >
        <Alert severity={toast.severity} variant="filled">
          {toast.message}
        </Alert>
      </Snackbar>
    </PageTransition>
  );
};

export default Contact;
