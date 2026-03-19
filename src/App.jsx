import React, { useMemo, useState } from "react";
import { CssBaseline } from "@mui/material";
import { ThemeProvider } from "@mui/material/styles";
import { Route, Routes } from "react-router-dom";
import MainLayout from "./layouts/MainLayout";
import ProtectedRoute from "./components/ProtectedRoute";
import Dashboard from "./pages/Dashboard";
import Projects from "./pages/Projects";
import Tasks from "./pages/Tasks";
import ProjectDetails from "./pages/ProjectDetails";
import Contact from "./pages/Contact";
import Login from "./pages/Login";
import Register from "./pages/Register";
import { getAppTheme } from "./theme";

function App() {
  const [colorMode, setColorMode] = useState("light");

  const theme = useMemo(() => getAppTheme(colorMode), [colorMode]);
  const handleToggleColorMode = () => {
    setColorMode((currentMode) => (currentMode === "light" ? "dark" : "light"));
  };

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Routes>
        <Route
          path="/"
          element={
            <ProtectedRoute>
              <MainLayout
                colorMode={colorMode}
                onToggleColorMode={handleToggleColorMode}
              />
            </ProtectedRoute>
          }
        >
          <Route index element={<Dashboard />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="projects" element={<Projects />} />
          <Route path="tasks" element={<Tasks />} />
          <Route path="project/:id" element={<ProjectDetails />} />
          <Route path="contact" element={<Contact />} />
        </Route>
        <Route
          path="/login"
          element={
            <Login
              colorMode={colorMode}
              onToggleColorMode={handleToggleColorMode}
            />
          }
        />
        <Route
          path="/register"
          element={
            <Register
              colorMode={colorMode}
              onToggleColorMode={handleToggleColorMode}
            />
          }
        />
      </Routes>
    </ThemeProvider>
  );
}

export default App;
