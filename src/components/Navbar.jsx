import React, { useMemo, useState } from "react";
import {
  AppBar,
  Avatar,
  Box,
  Button,
  Drawer,
  IconButton,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Menu,
  MenuItem,
  Stack,
  Toolbar,
  Typography,
} from "@mui/material";
import { alpha, useTheme } from "@mui/material/styles";
import {
  AssignmentTurnedInRounded,
  DashboardRounded,
  FolderOpenRounded,
  LightModeRounded,
  LogoutRounded,
  MailRounded,
  MenuRounded,
  NightlightRounded,
  RocketLaunchRounded,
} from "@mui/icons-material";
import { useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Navbar = ({ colorMode, onToggleColorMode }) => {
  const theme = useTheme();
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const [menuAnchor, setMenuAnchor] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = useMemo(
    () => [
      { label: "Dashboard", path: "/dashboard", icon: <DashboardRounded /> },
      { label: "Projects", path: "/projects", icon: <FolderOpenRounded /> },
      { label: "Tasks", path: "/tasks", icon: <AssignmentTurnedInRounded /> },
      { label: "Contact", path: "/contact", icon: <MailRounded /> },
    ],
    []
  );

  const handleNavigate = (path) => {
    navigate(path);
    setMobileMenuOpen(false);
  };

  const handleLogout = () => {
    logout();
    setMenuAnchor(null);
    navigate("/login");
  };

  const isActive = (path) => {
    if (path === "/dashboard") {
      return location.pathname === "/" || location.pathname === "/dashboard";
    }

    return location.pathname.startsWith(path);
  };

  const surfaceColor = alpha(
    theme.palette.background.paper,
    theme.palette.mode === "dark" ? 0.78 : 0.74
  );

  return (
    <>
      <AppBar
        color="transparent"
        position="fixed"
        sx={{
          px: { md: 4, xs: 2 },
          pt: 2,
        }}
      >
        <Toolbar
          sx={{
            backdropFilter: "blur(18px)",
            backgroundColor: surfaceColor,
            border: `1px solid ${alpha(theme.palette.divider, 0.9)}`,
            borderRadius: 999,
            gap: 2,
            minHeight: "74px !important",
            px: { md: 2.5, xs: 1.5 },
          }}
        >
          <Stack
            alignItems="center"
            direction="row"
            spacing={1.2}
            sx={{ cursor: "pointer", minWidth: "fit-content" }}
            onClick={() => handleNavigate("/dashboard")}
          >
            <Box
              sx={{
                alignItems: "center",
                background:
                  "linear-gradient(135deg, rgba(15,118,110,0.95), rgba(234,88,12,0.92))",
                borderRadius: "18px",
                color: "#fff",
                display: "grid",
                height: 46,
                placeItems: "center",
                width: 46,
              }}
            >
              <RocketLaunchRounded />
            </Box>
            <Box>
              <Typography variant="h6">TaskFlow Pro</Typography>
              <Typography color="text.secondary" variant="caption">
                Project Command Center
              </Typography>
            </Box>
          </Stack>

          <Stack
            direction="row"
            spacing={1}
            sx={{ display: { md: "flex", xs: "none" }, mx: "auto" }}
          >
            {navItems.map((item) => (
              <Button
                key={item.path}
                color={isActive(item.path) ? "primary" : "inherit"}
                onClick={() => handleNavigate(item.path)}
                startIcon={item.icon}
                sx={{
                  backgroundColor: isActive(item.path)
                    ? alpha(theme.palette.primary.main, 0.12)
                    : "transparent",
                  color: isActive(item.path)
                    ? theme.palette.primary.main
                    : theme.palette.text.secondary,
                  px: 2,
                }}
              >
                {item.label}
              </Button>
            ))}
          </Stack>

          <Stack alignItems="center" direction="row" spacing={1}>
            <IconButton
              aria-label="toggle color mode"
              onClick={onToggleColorMode}
              sx={{
                backgroundColor: alpha(theme.palette.primary.main, 0.1),
                color: theme.palette.primary.main,
              }}
            >
              {colorMode === "light" ? (
                <NightlightRounded fontSize="small" />
              ) : (
                <LightModeRounded fontSize="small" />
              )}
            </IconButton>

            <Button
              onClick={(event) => setMenuAnchor(event.currentTarget)}
              startIcon={
                <Avatar
                  sx={{
                    bgcolor: alpha(theme.palette.secondary.main, 0.18),
                    color: theme.palette.secondary.main,
                    fontWeight: 700,
                    height: 34,
                    width: 34,
                  }}
                >
                  {user?.name?.[0] || "T"}
                </Avatar>
              }
              sx={{
                color: theme.palette.text.primary,
                display: { sm: "inline-flex", xs: "none" },
                pl: 1,
                pr: 1.5,
              }}
            >
              {user?.name || "Workspace"}
            </Button>

            <IconButton
              aria-label="open navigation"
              onClick={() => setMobileMenuOpen(true)}
              sx={{ display: { md: "none", xs: "inline-flex" } }}
            >
              <MenuRounded />
            </IconButton>
          </Stack>
        </Toolbar>
      </AppBar>

      <Menu
        anchorEl={menuAnchor}
        onClose={() => setMenuAnchor(null)}
        open={Boolean(menuAnchor)}
        PaperProps={{
          sx: {
            backdropFilter: "blur(18px)",
            backgroundColor: surfaceColor,
            borderRadius: 3,
            minWidth: 180,
            mt: 1.5,
          },
        }}
      >
        <MenuItem onClick={() => handleNavigate("/dashboard")}>
          My workspace
        </MenuItem>
        <MenuItem onClick={handleLogout}>
          <Stack alignItems="center" direction="row" spacing={1}>
            <LogoutRounded fontSize="small" />
            <span>Logout</span>
          </Stack>
        </MenuItem>
      </Menu>

      <Drawer
        anchor="top"
        onClose={() => setMobileMenuOpen(false)}
        open={mobileMenuOpen}
        PaperProps={{
          sx: {
            borderBottomLeftRadius: 28,
            borderBottomRightRadius: 28,
            mx: 1,
            mt: 1,
            p: 1,
            top: 10,
          },
        }}
      >
        <List sx={{ py: 1 }}>
          {navItems.map((item) => (
            <ListItemButton
              key={item.path}
              onClick={() => handleNavigate(item.path)}
              sx={{
                borderRadius: 3,
                mb: 0.5,
              }}
            >
              <ListItemIcon sx={{ color: "inherit", minWidth: 40 }}>
                {item.icon}
              </ListItemIcon>
              <ListItemText primary={item.label} />
            </ListItemButton>
          ))}
          <ListItemButton
            onClick={onToggleColorMode}
            sx={{ borderRadius: 3, mb: 0.5 }}
          >
            <ListItemIcon sx={{ minWidth: 40 }}>
              {colorMode === "light" ? <NightlightRounded /> : <LightModeRounded />}
            </ListItemIcon>
            <ListItemText
              primary={colorMode === "light" ? "Dark mode" : "Light mode"}
            />
          </ListItemButton>
          <ListItemButton onClick={handleLogout} sx={{ borderRadius: 3 }}>
            <ListItemIcon sx={{ minWidth: 40 }}>
              <LogoutRounded />
            </ListItemIcon>
            <ListItemText primary="Logout" />
          </ListItemButton>
        </List>
      </Drawer>
    </>
  );
};

export default Navbar;
