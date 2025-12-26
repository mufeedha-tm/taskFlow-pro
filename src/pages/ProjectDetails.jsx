import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { Box, Typography, Paper, IconButton, Grid, Button, Checkbox } from "@mui/material";
import { Edit, Delete } from "@mui/icons-material";
import { motion } from "framer-motion";
import { getProjectById, deleteTask, toggleTaskCompleted } from "../services/projectService";
import TaskForm from "../components/TaskForm";

const ProjectDetails = () => {
  const { id } = useParams();
  const [project, setProject] = useState(null);
  const [openTaskForm, setOpenTaskForm] = useState(false);
  const [selectedTask, setSelectedTask] = useState(null);

  const fetchProject = () => setProject(getProjectById(id));
  useEffect(() => fetchProject(), [id]);

  const handleAddTask = () => { setSelectedTask(null); setOpenTaskForm(true); };
  const handleEditTask = (task) => { setSelectedTask(task); setOpenTaskForm(true); };
  const handleDeleteTask = (taskId) => { if(window.confirm("Delete this task?")) { deleteTask(id, taskId); fetchProject(); } };
  const handleTaskFormClose = () => { setOpenTaskForm(false); setSelectedTask(null); fetchProject(); };
  const handleToggleCompleted = (taskId) => { toggleTaskCompleted(id, taskId); fetchProject(); };

  if (!project) return <Typography>Loading...</Typography>;

  return (
    <Box>
      <Typography variant="h4" mb={2}>{project.name}</Typography>
      <Typography variant="body1" mb={3}>{project.description}</Typography>
      <Box display="flex" justifyContent="space-between" mb={2}>
        <Typography variant="h5">Tasks</Typography>
        <Button variant="contained" onClick={handleAddTask}>Add Task</Button>
      </Box>
      <Grid container spacing={2}>
        {project.tasks.map((task) => (
          <Grid item xs={12} sm={6} md={4} key={task.id}>
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>
              <Paper sx={{ p: 3, position: "relative", borderRadius: 3, background: task.completed ? "linear-gradient(135deg, #10b981 0%, #3b82f6 100%)" : "linear-gradient(135deg, #4f46e5 0%, #f43f5e 100%)", color: "#fff", cursor: "pointer", '&:hover': { boxShadow: 6 } }}>
                <Box display="flex" alignItems="center" justifyContent="space-between">
                  <Typography variant="h6">{task.title}</Typography>
                  <Checkbox checked={task.completed} onChange={() => handleToggleCompleted(task.id)} sx={{ color: "#fff" }} />
                </Box>
                <Typography variant="body2" sx={{ mt: 1 }}>{task.description}</Typography>
                <Box position="absolute" top={8} right={8}>
                  <IconButton onClick={() => handleEditTask(task)} size="small" sx={{ color: "#fff" }}><Edit fontSize="small" /></IconButton>
                  <IconButton onClick={() => handleDeleteTask(task.id)} size="small" sx={{ color: "#fff" }}><Delete fontSize="small" /></IconButton>
                </Box>
              </Paper>
            </motion.div>
          </Grid>
        ))}
      </Grid>
      {openTaskForm && <TaskForm projectId={id} task={selectedTask} onClose={handleTaskFormClose} />}
    </Box>
  );
};

export default ProjectDetails;
