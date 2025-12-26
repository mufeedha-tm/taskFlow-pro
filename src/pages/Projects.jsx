import React, { useState, useEffect } from "react";
import { Box, Button, Typography, Paper, IconButton, Grid } from "@mui/material";
import { Edit, Delete } from "@mui/icons-material";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { getProjects, deleteProject } from "../services/projectService";
import ProjectForm from "../components/ProjectForm";

const Projects = () => {
  const [projects, setProjects] = useState([]);
  const [openForm, setOpenForm] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);
  const navigate = useNavigate();

  const fetchProjects = () => setProjects(getProjects());

  useEffect(() => {
    fetchProjects();
  }, []);

  const handleAdd = () => { setSelectedProject(null); setOpenForm(true); };
  const handleEdit = (project) => { setSelectedProject(project); setOpenForm(true); };
  const handleDelete = (id) => { 
    if(window.confirm("Delete project?")) { 
      deleteProject(id); 
      fetchProjects(); 
    } 
  };
  const handleFormClose = () => { setOpenForm(false); setSelectedProject(null); fetchProjects(); };

  const handleProjectClick = (id) => {
    navigate(`/project/${id}`); // navigate to ProjectDetails page
  };

  return (
    <Box>
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
        <Typography variant="h4">Projects</Typography>
        <Button variant="contained" onClick={handleAdd}>Add Project</Button>
      </Box>

      <Grid container spacing={2}>
        {projects.map((project) => (
          <Grid item xs={12} sm={6} md={4} key={project.id}>
            <motion.div 
              initial={{ opacity: 0, y: 20 }} 
              animate={{ opacity: 1, y: 0 }} 
              transition={{ duration: 0.3 }}
            >
              <Paper
                onClick={() => handleProjectClick(project.id)} // click navigates to tasks
                sx={{
                  p: 3,
                  position: "relative",
                  borderRadius: 3,
                  background: 'linear-gradient(135deg, #4f46e5 0%, #f43f5e 100%)',
                  color: "#fff",
                  cursor: "pointer",
                  '&:hover': { boxShadow: 6 },
                }}
              >
                <Typography variant="h6">{project.name}</Typography>
                <Typography variant="body2" sx={{ mt: 1 }}>{project.tasks.length} Tasks</Typography>

                <Box position="absolute" top={8} right={8}>
                  <IconButton onClick={(e) => { e.stopPropagation(); handleEdit(project); }} size="small" sx={{ color: "#fff" }}>
                    <Edit fontSize="small" />
                  </IconButton>
                  <IconButton onClick={(e) => { e.stopPropagation(); handleDelete(project.id); }} size="small" sx={{ color: "#fff" }}>
                    <Delete fontSize="small" />
                  </IconButton>
                </Box>
              </Paper>
            </motion.div>
          </Grid>
        ))}
      </Grid>

      {openForm && <ProjectForm project={selectedProject} onClose={handleFormClose} />}
    </Box>
  );
};

export default Projects;
