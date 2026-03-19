import React, { useState } from "react";
import {
  Box,
  Button,
  Container,
  IconButton,
  InputAdornment,
  Paper,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import {
  LightModeRounded,
  NightlightRounded,
  PersonAddAltRounded,
  RocketLaunchRounded,
  VisibilityOffRounded,
  VisibilityRounded,
} from "@mui/icons-material";
import { alpha, useTheme } from "@mui/material/styles";
import { Formik } from "formik";
import * as Yup from "yup";
import { motion } from "framer-motion";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import PageTransition from "../components/PageTransition";

const validationSchema = Yup.object({
  email: Yup.string().email("Invalid email").required("Email is required"),
  name: Yup.string().min(3, "Minimum 3 characters").required("Name is required"),
  password: Yup.string().min(6, "Minimum 6 characters").required("Password is required"),
});

const Register = ({ colorMode, onToggleColorMode }) => {
  const theme = useTheme();
  const { register } = useAuth();
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (values) => {
    register(values);
    navigate("/login");
  };

  return (
    <PageTransition>
      <Container maxWidth="lg" sx={{ py: { md: 5, xs: 3 } }}>
        <Stack alignItems="flex-end" sx={{ mb: 2 }}>
          <IconButton onClick={onToggleColorMode}>
            {colorMode === "light" ? <NightlightRounded /> : <LightModeRounded />}
          </IconButton>
        </Stack>

        <Paper sx={{ overflow: "hidden", p: 0 }}>
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: { md: "1.02fr 0.98fr", xs: "1fr" },
            }}
          >
            <Box sx={{ p: { md: 5, xs: 3 } }}>
              <Typography variant="h3">Create Account</Typography>
              <Typography color="text.secondary" sx={{ mb: 2.5, mt: 1 }}>
                Set up your profile and launch into the redesigned workspace.
              </Typography>

              <Formik
                initialValues={{ email: "", name: "", password: "" }}
                onSubmit={handleSubmit}
                validationSchema={validationSchema}
              >
                {({ errors, handleChange, handleSubmit, touched, values }) => (
                  <form onSubmit={handleSubmit}>
                    <TextField
                      error={touched.name && Boolean(errors.name)}
                      fullWidth
                      helperText={touched.name && errors.name}
                      label="Full Name"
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
                      error={touched.password && Boolean(errors.password)}
                      fullWidth
                      helperText={touched.password && errors.password}
                      label="Password"
                      margin="normal"
                      name="password"
                      onChange={handleChange}
                      type={showPassword ? "text" : "password"}
                      slotProps={{
                        input: {
                          endAdornment: (
                            <InputAdornment position="end">
                              <IconButton
                                edge="end"
                                onClick={() => setShowPassword((current) => !current)}
                              >
                                {showPassword ? (
                                  <VisibilityOffRounded fontSize="small" />
                                ) : (
                                  <VisibilityRounded fontSize="small" />
                                )}
                              </IconButton>
                            </InputAdornment>
                          ),
                        },
                      }}
                      value={values.password}
                    />
                    <Button
                      fullWidth
                      startIcon={<PersonAddAltRounded />}
                      sx={{
                        boxShadow: `0 18px 40px ${alpha(theme.palette.secondary.main, 0.18)}`,
                        mt: 2.5,
                      }}
                      type="submit"
                      variant="contained"
                    >
                      Create Account
                    </Button>
                  </form>
                )}
              </Formik>

              <Typography sx={{ mt: 2.5 }} textAlign="center">
                Already have an account? <Link to="/login">Login</Link>
              </Typography>
            </Box>

            <Box
              sx={{
                background:
                  "linear-gradient(160deg, rgba(3,105,161,0.95), rgba(15,118,110,0.9), rgba(234,88,12,0.82))",
                color: "#fff",
                p: { md: 5, xs: 3 },
              }}
            >
              <motion.div
                animate={{ opacity: 1, y: 0 }}
                initial={{ opacity: 0, y: 24 }}
                transition={{ duration: 0.45 }}
              >
                <Stack spacing={2.4}>
                  <Box
                    sx={{
                      alignItems: "center",
                      backgroundColor: "rgba(255,255,255,0.14)",
                      borderRadius: 4,
                      display: "grid",
                      height: 62,
                      placeItems: "center",
                      width: 62,
                    }}
                  >
                    <RocketLaunchRounded />
                  </Box>
                  <Typography variant="h2">Set up a workspace that looks ready for launch.</Typography>
                  <Typography sx={{ color: "rgba(255,255,255,0.82)" }}>
                    This refreshed experience replaces the sidebar-heavy layout with a
                    cleaner navbar, atmospheric gradients, and stronger content sections.
                  </Typography>
                  <Box
                    sx={{
                      backgroundColor: "rgba(255,255,255,0.12)",
                      border: "1px solid rgba(255,255,255,0.14)",
                      borderRadius: 4,
                      p: 2.2,
                    }}
                  >
                    <Typography variant="h6">Included in the redesign</Typography>
                    <Typography sx={{ color: "rgba(255,255,255,0.8)", mt: 0.8 }} variant="body2">
                      Elevated cards, responsive top navigation, themed dialogs,
                      animated reveals, and icon-led sectioning throughout.
                    </Typography>
                  </Box>
                </Stack>
              </motion.div>
            </Box>
          </Box>
        </Paper>
      </Container>
    </PageTransition>
  );
};

export default Register;
