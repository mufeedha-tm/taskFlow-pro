import React, { useEffect, useMemo, useState } from "react";
import {
  Box,
  Button,
  Checkbox,
  Chip,
  IconButton,
  LinearProgress,
  Paper,
  Stack,
  Typography,
} from "@mui/material";
import {
  AddRounded,
  CheckCircleRounded,
  DeleteOutlineRounded,
  EditRounded,
  FolderOpenRounded,
  RadioButtonUncheckedRounded,
} from "@mui/icons-material";
import { alpha, useTheme } from "@mui/material/styles";
import { motion } from "framer-motion";
import { useParams } from "react-router-dom";
import PageTransition from "../components/PageTransition";
import TaskForm from "../components/TaskForm";
import {
  deleteTask,
  getProjectById,
  toggleTaskCompleted,
} from "../services/projectService";

const ProjectDetails = () => {
  const theme = useTheme();
  const { id } = useParams();
  const [project, setProject] = useState(null);
  const [openTaskForm, setOpenTaskForm] = useState(false);
  const [selectedTask, setSelectedTask] = useState(null);

  const fetchProject = () => {
    setProject(getProjectById(id));
  };

  useEffect(() => {
    fetchProject();
  }, [id]);

  const stats = useMemo(() => {
    if (!project) {
      return { completionRate: 0, completed: 0, tasks: 0 };
    }

    const completed = project.tasks.filter((task) => task.completed).length;

    return {
      completed,
      completionRate: project.tasks.length
        ? Math.round((completed / project.tasks.length) * 100)
        : 0,
      tasks: project.tasks.length,
    };
  }, [project]);

  const handleAddTask = () => {
    setSelectedTask(null);
    setOpenTaskForm(true);
  };

  const handleEditTask = (task) => {
    setSelectedTask(task);
    setOpenTaskForm(true);
  };

  const handleDeleteTask = (taskId) => {
    if (window.confirm("Delete this task?")) {
      deleteTask(id, taskId);
      fetchProject();
    }
  };

  const handleToggleCompleted = (taskId) => {
    toggleTaskCompleted(id, taskId);
    fetchProject();
  };

  const handleTaskFormClose = () => {
    setOpenTaskForm(false);
    setSelectedTask(null);
    fetchProject();
  };

  if (!project) {
    return (
      <PageTransition>
        <Paper sx={{ p: 4 }}>
          <Typography variant="h4">Project not found</Typography>
          <Typography color="text.secondary" sx={{ mt: 1.2 }}>
            The selected project could not be loaded from local storage.
          </Typography>
        </Paper>
      </PageTransition>
    );
  }

  return (
    <PageTransition>
      <Stack spacing={3}>
        <Paper sx={{ overflow: "hidden", p: { md: 4, xs: 3 }, position: "relative" }}>
          <Box
            sx={{
              background:
                "linear-gradient(135deg, rgba(15,118,110,0.18), rgba(234,88,12,0.16))",
              borderRadius: "50%",
              height: 250,
              position: "absolute",
              right: -40,
              top: -100,
              width: 250,
            }}
          />
          <Stack
            direction={{ md: "row", xs: "column" }}
            spacing={3}
            sx={{ position: "relative", zIndex: 1 }}
          >
            <Stack spacing={1.8} sx={{ flex: 1 }}>
              <Chip
                icon={<FolderOpenRounded />}
                label="Project detail view"
                sx={{ alignSelf: "flex-start" }}
              />
              <Typography variant="h2">{project.name}</Typography>
              <Typography color="text.secondary" sx={{ maxWidth: 720 }}>
                {project.description}
              </Typography>
              <Button
                onClick={handleAddTask}
                startIcon={<AddRounded />}
                sx={{ alignSelf: "flex-start" }}
                variant="contained"
              >
                Add Task
              </Button>
            </Stack>

            <Paper
              sx={{
                backgroundColor: alpha(theme.palette.background.default, 0.44),
                minWidth: { md: 320 },
                p: 3,
              }}
            >
              <Stack spacing={1.6}>
                <Typography variant="h5">Delivery Status</Typography>
                <Typography color="text.secondary">
                  {stats.completed} of {stats.tasks} tasks are completed.
                </Typography>
                <LinearProgress
                  sx={{ borderRadius: 999, height: 10 }}
                  value={stats.completionRate}
                  variant="determinate"
                />
                <Typography variant="h4">{stats.completionRate}% progress</Typography>
              </Stack>
            </Paper>
          </Stack>
        </Paper>

        <Box
          sx={{
            display: "grid",
            gap: 2,
            gridTemplateColumns: {
              lg: "repeat(3, minmax(0, 1fr))",
              sm: "repeat(2, minmax(0, 1fr))",
              xs: "1fr",
            },
          }}
        >
          {project.tasks.length ? (
            project.tasks.map((task, index) => (
              <motion.div
                animate={{ opacity: 1, y: 0 }}
                initial={{ opacity: 0, y: 24 }}
                key={task.id}
                transition={{ delay: index * 0.06, duration: 0.38 }}
              >
                <Paper sx={{ height: "100%", overflow: "hidden", p: 0 }}>
                  <Box
                    sx={{
                      background: task.completed
                        ? "linear-gradient(135deg, rgba(15,118,110,0.96), rgba(45,212,191,0.78))"
                        : "linear-gradient(135deg, rgba(14,165,233,0.92), rgba(234,88,12,0.88))",
                      color: "#fff",
                      p: 2.2,
                    }}
                  >
                    <Stack direction="row" justifyContent="space-between" spacing={1}>
                      <Box>
                        <Typography variant="h5">{task.title}</Typography>
                        <Stack direction="row" spacing={1} sx={{ mt: 1 }}>
                          <Chip
                            icon={
                              task.completed ? (
                                <CheckCircleRounded />
                              ) : (
                                <RadioButtonUncheckedRounded />
                              )
                            }
                            label={task.completed ? "Completed" : "In Progress"}
                            size="small"
                            sx={{
                              backgroundColor: "rgba(255,255,255,0.16)",
                              color: "#fff",
                            }}
                          />
                        </Stack>
                      </Box>
                      <Checkbox
                        checked={task.completed}
                        onChange={() => handleToggleCompleted(task.id)}
                        sx={{
                          color: "#fff",
                          "&.Mui-checked": {
                            color: "#fff",
                          },
                        }}
                      />
                    </Stack>
                  </Box>

                  <Stack spacing={2} sx={{ p: 2.2 }}>
                    <Typography color="text.secondary" variant="body2">
                      {task.description}
                    </Typography>
                    <Stack direction="row" justifyContent="space-between" spacing={1}>
                      <Button
                        onClick={() => handleEditTask(task)}
                        startIcon={<EditRounded />}
                        variant="outlined"
                      >
                        Edit
                      </Button>
                      <IconButton onClick={() => handleDeleteTask(task.id)}>
                        <DeleteOutlineRounded />
                      </IconButton>
                    </Stack>
                  </Stack>
                </Paper>
              </motion.div>
            ))
          ) : (
            <Paper sx={{ gridColumn: "1 / -1", p: 4 }}>
              <Typography variant="h4">No tasks yet</Typography>
              <Typography color="text.secondary" sx={{ mt: 1 }}>
                Add the first task to begin tracking delivery inside this project.
              </Typography>
              <Button onClick={handleAddTask} sx={{ mt: 2 }} variant="contained">
                Add first task
              </Button>
            </Paper>
          )}
        </Box>

        {openTaskForm ? (
          <TaskForm
            onClose={handleTaskFormClose}
            projectId={id}
            task={selectedTask}
          />
        ) : null}
      </Stack>
    </PageTransition>
  );
};

export default ProjectDetails;
