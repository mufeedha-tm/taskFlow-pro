import React, { useState, useEffect } from "react";
import { Box, Grid, Paper, Typography, IconButton } from "@mui/material";
import { motion } from "framer-motion";
import { getProjects } from "../services/projectService";
import DarkModeIcon from "@mui/icons-material/DarkMode";

const Dashboard = ({ toggleDarkMode }) => {
  const [stats, setStats] = useState({ projects: 0, tasks: 0, completed: 0, pending: 0 });

  useEffect(() => {
    const projects = getProjects();
    const tasks = projects.flatMap((p) => p.tasks);
    const completed = tasks.filter((t) => t.completed).length;
    const pending = tasks.length - completed;
    setStats({ projects: projects.length, tasks: tasks.length, completed, pending });
  }, []);

  const statCards = [
    { title: "Projects", value: stats.projects },
    { title: "Tasks", value: stats.tasks },
    { title: "Completed", value: stats.completed },
    { title: "Pending", value: stats.pending },
  ];

  return (
    <Box>
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
        <Typography variant="h4">Dashboard</Typography>
        <IconButton onClick={toggleDarkMode}><DarkModeIcon /></IconButton>
      </Box>
      <Grid container spacing={3}>
        {statCards.map((stat, index) => (
          <Grid item xs={12} sm={6} md={3} key={index}>
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.1 }}>
              <Paper sx={{ p: 3, textAlign: "center", borderRadius: 3, cursor: "pointer", '&:hover': { boxShadow: 6 } }} elevation={3}>
                <Typography variant="h6">{stat.title}</Typography>
                <Typography variant="h4" color="primary">{stat.value}</Typography>
              </Paper>
            </motion.div>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default Dashboard;
