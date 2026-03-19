import React, { useState } from "react";
import {
  Alert,
  Box,
  Button,
  Container,
  IconButton,
  Paper,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import {
  ArrowForwardRounded,
  LightModeRounded,
  NightlightRounded,
  RocketLaunchRounded,
  VisibilityOffRounded,
  VisibilityRounded,
} from "@mui/icons-material";
import { InputAdornment } from "@mui/material";
import { alpha, useTheme } from "@mui/material/styles";
import { Formik } from "formik";
import * as Yup from "yup";
import { motion } from "framer-motion";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import PageTransition from "../components/PageTransition";

const validationSchema = Yup.object({
  email: Yup.string().email("Invalid email").required("Email is required"),
  password: Yup.string().required("Password is required"),
});

const Login = ({ colorMode, onToggleColorMode }) => {
  const theme = useTheme();
  const { login } = useAuth();
  const navigate = useNavigate();
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (values) => {
    const success = login(values.email, values.password);

    if (success) {
      navigate("/dashboard");
      return;
    }

    setError("Invalid credentials or user not registered");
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
              gridTemplateColumns: { md: "0.95fr 1.05fr", xs: "1fr" },
            }}
          >
            <Box
              sx={{
                background:
                  "linear-gradient(150deg, rgba(15,118,110,0.98), rgba(14,165,233,0.84), rgba(234,88,12,0.88))",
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
                  <Typography variant="h2">Welcome back to the control room.</Typography>
                  <Typography sx={{ color: "rgba(255,255,255,0.82)" }}>
                    Your upgraded project workspace now uses a top navigation, richer
                    cards, stronger motion, and a more premium visual hierarchy.
                  </Typography>
                  <Box
                    sx={{
                      backgroundColor: "rgba(255,255,255,0.12)",
                      border: "1px solid rgba(255,255,255,0.15)",
                      borderRadius: 4,
                      p: 2.2,
                    }}
                  >
                    <Typography variant="h6">Quick hint</Typography>
                    <Typography sx={{ color: "rgba(255,255,255,0.8)", mt: 0.8 }} variant="body2">
                      Register first if this is a fresh browser session, then sign in to
                      reach the dashboard.
                    </Typography>
                  </Box>
                </Stack>
              </motion.div>
            </Box>

            <Box sx={{ p: { md: 5, xs: 3 } }}>
              <Typography variant="h3">Login</Typography>
              <Typography color="text.secondary" sx={{ mb: 2.5, mt: 1 }}>
                Access your workspace and continue where you left off.
              </Typography>

              {error ? <Alert sx={{ mb: 2 }} severity="error">{error}</Alert> : null}

              <Formik
                initialValues={{ email: "", password: "" }}
                onSubmit={handleSubmit}
                validationSchema={validationSchema}
              >
                {({ errors, handleChange, handleSubmit, touched, values }) => (
                  <form onSubmit={handleSubmit}>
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
                      endIcon={<ArrowForwardRounded />}
                      fullWidth
                      sx={{
                        boxShadow: `0 18px 40px ${alpha(theme.palette.primary.main, 0.2)}`,
                        mt: 2.5,
                      }}
                      type="submit"
                      variant="contained"
                    >
                      Enter Workspace
                    </Button>
                  </form>
                )}
              </Formik>

              <Typography sx={{ mt: 2.5 }} textAlign="center">
                Don&apos;t have an account? <Link to="/register">Register</Link>
              </Typography>
            </Box>
          </Box>
        </Paper>
      </Container>
    </PageTransition>
  );
};

export default Login;
