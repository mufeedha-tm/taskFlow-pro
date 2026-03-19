import React from "react";
import { Box, Container } from "@mui/material";
import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar";

const glowStyles = {
  borderRadius: "50%",
  filter: "blur(24px)",
  pointerEvents: "none",
  position: "absolute",
};

const MainLayout = ({ colorMode, onToggleColorMode }) => {
  return (
    <Box sx={{ minHeight: "100vh", position: "relative" }}>
      <Box
        sx={{
          ...glowStyles,
          background: "rgba(15, 118, 110, 0.18)",
          height: 220,
          right: { md: 80, xs: -40 },
          top: 140,
          width: 220,
        }}
      />
      <Box
        sx={{
          ...glowStyles,
          background: "rgba(234, 88, 12, 0.16)",
          bottom: 160,
          height: 260,
          left: { md: 60, xs: -60 },
          width: 260,
        }}
      />

      <Navbar
        colorMode={colorMode}
        onToggleColorMode={onToggleColorMode}
      />

      <Container
        maxWidth="xl"
        sx={{
          pb: { md: 8, xs: 5 },
          position: "relative",
          pt: { md: 16, xs: 13 },
        }}
      >
        <Outlet />
      </Container>
    </Box>
  );
};

export default MainLayout;
