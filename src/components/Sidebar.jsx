import React from "react";
import { Drawer, Toolbar, Typography, List, ListItem, ListItemIcon, ListItemText } from "@mui/material";
import { Dashboard, Folder, ContactMail } from "@mui/icons-material";
import { useNavigate } from "react-router-dom";

const drawerWidth = 240;

const Sidebar = ({ mobileOpen, onDrawerToggle }) => {
  const navigate = useNavigate();

  const drawerContent = (
    <div>
      <Toolbar><Typography variant="h6" noWrap>MyCompany</Typography></Toolbar>
      <List>
        <ListItem button onClick={() => navigate("/dashboard")}><ListItemIcon><Dashboard /></ListItemIcon><ListItemText primary="Dashboard" /></ListItem>
        <ListItem button onClick={() => navigate("/projects")}><ListItemIcon><Folder /></ListItemIcon><ListItemText primary="Projects" /></ListItem>
        <ListItem button onClick={() => navigate("/contact")}><ListItemIcon><ContactMail /></ListItemIcon><ListItemText primary="Contact" /></ListItem>
      </List>
    </div>
  );

  return (
    <>
      <Drawer variant="permanent" sx={{ width: drawerWidth, flexShrink: 0, display: { xs: "none", sm: "block" }, [`& .MuiDrawer-paper`]: { width: drawerWidth, boxSizing: "border-box" }}} open>{drawerContent}</Drawer>
      <Drawer variant="temporary" open={mobileOpen} onClose={onDrawerToggle} ModalProps={{ keepMounted: true }} sx={{ display: { xs: "block", sm: "none" }, [`& .MuiDrawer-paper`]: { width: drawerWidth, boxSizing: "border-box" } }}>{drawerContent}</Drawer>
    </>
  );
};

export default Sidebar;
