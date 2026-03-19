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
  AssignmentTurnedInRounded,
  CheckCircleRounded,
  DeleteOutlineRounded,
  EditRounded,
  FolderOpenRounded,
  OpenInNewRounded,
  PendingActionsRounded,
} from "@mui/icons-material";
import { alpha, useTheme } from "@mui/material/styles";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import PageTransition from "../components/PageTransition";
import TaskForm from "../components/TaskForm";
import {
  deleteTask,
  getProjects,
  toggleTaskCompleted,
} from "../services/projectService";

const Tasks = () => {
  const theme = useTheme();
  const navigate = useNavigate();
  const [tasks, setTasks] = useState([]);
  const [selectedTask, setSelectedTask] = useState(null);
  const [selectedProjectId, setSelectedProjectId] = useState("");

  const fetchTasks = () => {
    const projects = getProjects();
    const flattenedTasks = projects.flatMap((project) =>
      project.tasks.map((task) => ({
        ...task,
        projectId: project.id,
        projectName: project.name,
      }))
    );

    setTasks(flattenedTasks);
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const stats = useMemo(() => {
    const completed = tasks.filter((task) => task.completed).length;

    return {
      completed,
      completionRate: tasks.length ? Math.round((completed / tasks.length) * 100) : 0,
      pending: tasks.length - completed,
      total: tasks.length,
    };
  }, [tasks]);

  const handleEditTask = (task) => {
    setSelectedTask(task);
    setSelectedProjectId(task.projectId);
  };

  const handleDeleteTask = (task) => {
    if (window.confirm("Delete this task?")) {
      deleteTask(task.projectId, task.id);
      fetchTasks();
    }
  };

  const handleToggleCompleted = (task) => {
    toggleTaskCompleted(task.projectId, task.id);
    fetchTasks();
  };

  const handleTaskFormClose = () => {
    setSelectedTask(null);
    setSelectedProjectId("");
    fetchTasks();
  };

  return (
    <PageTransition>
      <Stack spacing={3}>
        <Paper sx={{ overflow: "hidden", p: { md: 4, xs: 3 }, position: "relative" }}>
          <Box
            sx={{
              background:
                "linear-gradient(135deg, rgba(15,118,110,0.18), rgba(14,165,233,0.16))",
              borderRadius: "50%",
              height: 260,
              position: "absolute",
              right: -50,
              top: -110,
              width: 260,
            }}
          />
          <Stack
            direction={{ md: "row", xs: "column" }}
            spacing={3}
            sx={{ position: "relative", zIndex: 1 }}
          >
            <Stack spacing={2} sx={{ flex: 1 }}>
              <Chip
                icon={<AssignmentTurnedInRounded />}
                label="Task overview"
                sx={{ alignSelf: "flex-start" }}
              />
              <Typography variant="h2">Tasks are back in the main navigation.</Typography>
              <Typography color="text.secondary" sx={{ maxWidth: 740 }}>
                This page gives you a clean overview of every task across your projects,
                with quick completion, editing, deletion, and project jump-offs in one place.
              </Typography>
              <Stack direction={{ sm: "row", xs: "column" }} spacing={1.5}>
                <Button
                  onClick={() => navigate("/projects")}
                  startIcon={<FolderOpenRounded />}
                  variant="contained"
                >
                  Open Projects
                </Button>
                <Button
                  onClick={() => navigate("/dashboard")}
                  startIcon={<OpenInNewRounded />}
                  variant="outlined"
                >
                  Back to Dashboard
                </Button>
              </Stack>
            </Stack>

            <Paper
              sx={{
                backgroundColor: alpha(theme.palette.background.default, 0.44),
                minWidth: { md: 320 },
                p: 3,
              }}
            >
              <Stack spacing={1.7}>
                <Typography variant="h5">Task Health</Typography>
                <Typography color="text.secondary">
                  {stats.completed} completed, {stats.pending} still in motion.
                </Typography>
                <LinearProgress
                  sx={{ borderRadius: 999, height: 10 }}
                  value={stats.completionRate}
                  variant="determinate"
                />
                <Typography variant="h4">{stats.completionRate}% complete</Typography>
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
          {tasks.length ? (
            tasks.map((task, index) => (
              <motion.div
                animate={{ opacity: 1, y: 0 }}
                initial={{ opacity: 0, y: 24 }}
                key={`${task.projectId}-${task.id}`}
                transition={{ delay: index * 0.05, duration: 0.38 }}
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
                        <Stack direction="row" spacing={1} sx={{ mt: 1 }} useFlexGap flexWrap="wrap">
                          <Chip
                            label={task.completed ? "Completed" : "In Progress"}
                            size="small"
                            sx={{
                              backgroundColor: "rgba(255,255,255,0.16)",
                              color: "#fff",
                            }}
                          />
                          <Chip
                            label={task.projectName}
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
                        onChange={() => handleToggleCompleted(task)}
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
                    <Stack direction="row" spacing={1} useFlexGap flexWrap="wrap">
                      <Chip
                        color={task.completed ? "success" : "default"}
                        icon={
                          task.completed ? (
                            <CheckCircleRounded />
                          ) : (
                            <PendingActionsRounded />
                          )
                        }
                        label={task.completed ? "Done" : "Pending"}
                      />
                    </Stack>
                    <Stack direction="row" justifyContent="space-between" spacing={1}>
                      <Stack direction="row" spacing={0.6}>
                        <Button
                          onClick={() => navigate(`/project/${task.projectId}`)}
                          startIcon={<FolderOpenRounded />}
                          variant="outlined"
                        >
                          Project
                        </Button>
                        <Button
                          onClick={() => handleEditTask(task)}
                          startIcon={<EditRounded />}
                          variant="outlined"
                        >
                          Edit
                        </Button>
                      </Stack>
                      <IconButton onClick={() => handleDeleteTask(task)}>
                        <DeleteOutlineRounded />
                      </IconButton>
                    </Stack>
                  </Stack>
                </Paper>
              </motion.div>
            ))
          ) : (
            <Paper sx={{ gridColumn: "1 / -1", p: 4 }}>
              <Stack spacing={1.5}>
                <Typography variant="h4">No tasks yet</Typography>
                <Typography color="text.secondary">
                  Create a project and add tasks there first. They will all appear here automatically.
                </Typography>
                <Button
                  onClick={() => navigate("/projects")}
                  sx={{ alignSelf: "flex-start" }}
                  variant="contained"
                >
                  Go to Projects
                </Button>
              </Stack>
            </Paper>
          )}
        </Box>

        {selectedTask ? (
          <TaskForm
            onClose={handleTaskFormClose}
            projectId={selectedProjectId}
            task={selectedTask}
          />
        ) : null}
      </Stack>
    </PageTransition>
  );
};

export default Tasks;
