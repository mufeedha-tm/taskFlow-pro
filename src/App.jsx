import React, { useState, useMemo } from "react";
import { Routes, Route } from "react-router-dom";
import MainLayout from "./layouts/MainLayout";
import Dashboard from "./pages/Dashboard";
import Projects from "./pages/Projects";
import ProjectDetails from "./pages/ProjectDetails";
import Contact from "./pages/Contact";
import Login from "./pages/Login";
import Register from "./pages/Register";
import ProtectedRoute from "./components/ProtectedRoute";
import { createTheme, ThemeProvider } from "@mui/material/styles";

function App() {
  const [darkMode, setDarkMode] = useState(false);

  const toggleDarkMode = () => setDarkMode(!darkMode);

  const theme = useMemo(
    () =>
      createTheme({
        palette: {
          mode: darkMode ? "dark" : "light",
          primary: { main: "#4f46e5" },
          secondary: { main: "#f43f5e" },
          background: {
            default: darkMode ? "#1f2937" : "#f3f4f6",
            paper: darkMode ? "#111827" : "#ffffff",
          },
        },
        typography: { fontFamily: "'Roboto', sans-serif" },
      }),
    [darkMode]
  );

  return (
    <ThemeProvider theme={theme}>
      <Routes>
        <Route
          path="/"
          element={
            <ProtectedRoute>
              <MainLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<Dashboard toggleDarkMode={toggleDarkMode} />} />
          <Route
            path="dashboard"
            element={<Dashboard toggleDarkMode={toggleDarkMode} />}
          />
          <Route path="projects" element={<Projects />} />
          <Route path="project/:id" element={<ProjectDetails />} />
          <Route path="contact" element={<Contact />} />
        </Route>

        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
      </Routes>
    </ThemeProvider>
  );
}

export default App;
