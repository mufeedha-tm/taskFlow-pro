import React, { useEffect, useMemo, useState } from "react";
import {
  Box,
  Button,
  Chip,
  IconButton,
  LinearProgress,
  Paper,
  Stack,
  Typography,
} from "@mui/material";
import {
  AddRounded,
  DeleteOutlineRounded,
  EditRounded,
  FolderCopyRounded,
  InsightsRounded,
  SouthEastRounded,
} from "@mui/icons-material";
import { alpha, useTheme } from "@mui/material/styles";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import PageTransition from "../components/PageTransition";
import ProjectForm from "../components/ProjectForm";
import { deleteProject, getProjects } from "../services/projectService";

const Projects = () => {
  const theme = useTheme();
  const navigate = useNavigate();
  const [projects, setProjects] = useState([]);
  const [openForm, setOpenForm] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);

  const fetchProjects = () => {
    setProjects(getProjects());
  };

  useEffect(() => {
    fetchProjects();
  }, []);

  const totals = useMemo(() => {
    const allTasks = projects.flatMap((project) => project.tasks);
    const completedTasks = allTasks.filter((task) => task.completed).length;

    return {
      completionRate: allTasks.length
        ? Math.round((completedTasks / allTasks.length) * 100)
        : 0,
      projects: projects.length,
      tasks: allTasks.length,
    };
  }, [projects]);

  const handleAdd = () => {
    setSelectedProject(null);
    setOpenForm(true);
  };

  const handleEdit = (project) => {
    setSelectedProject(project);
    setOpenForm(true);
  };

  const handleDelete = (id) => {
    if (window.confirm("Delete project?")) {
      deleteProject(id);
      fetchProjects();
    }
  };

  const handleFormClose = () => {
    setOpenForm(false);
    setSelectedProject(null);
    fetchProjects();
  };

  return (
    <PageTransition>
      <Stack spacing={3}>
        <Paper sx={{ p: { md: 4, xs: 3 }, position: "relative", overflow: "hidden" }}>
          <Box
            sx={{
              background:
                "linear-gradient(135deg, rgba(15,118,110,0.18), rgba(234,88,12,0.18))",
              borderRadius: "50%",
              height: 250,
              position: "absolute",
              right: -60,
              top: -110,
              width: 250,
            }}
          />
          <Stack
            direction={{ md: "row", xs: "column" }}
            spacing={3}
            sx={{ position: "relative", zIndex: 1 }}
          >
            <Stack spacing={2} sx={{ flex: 1 }}>
              <Chip icon={<FolderCopyRounded />} label="Portfolio view" sx={{ alignSelf: "flex-start" }} />
              <Typography variant="h2">Projects deserve more than plain cards.</Typography>
              <Typography color="text.secondary" sx={{ maxWidth: 720 }}>
                Organize every initiative in a richer visual gallery, open projects in
                one tap, and keep creation/edit flows embedded in the same premium
                workspace.
              </Typography>
              <Stack direction={{ sm: "row", xs: "column" }} spacing={1.5}>
                <Button onClick={handleAdd} startIcon={<AddRounded />} variant="contained">
                  Add Project
                </Button>
                <Button
                  endIcon={<SouthEastRounded />}
                  onClick={() => navigate("/dashboard")}
                  variant="outlined"
                >
                  Back to Dashboard
                </Button>
              </Stack>
            </Stack>

            <Paper
              sx={{
                backgroundColor: alpha(theme.palette.background.default, 0.42),
                minWidth: { md: 320 },
                p: 3,
              }}
            >
              <Stack spacing={1.8}>
                <Typography variant="h5">Collection Health</Typography>
                <Typography color="text.secondary">
                  {totals.projects} projects and {totals.tasks} tasks are currently
                  tracked in your workspace.
                </Typography>
                <LinearProgress
                  sx={{ borderRadius: 999, height: 10 }}
                  value={totals.completionRate}
                  variant="determinate"
                />
                <Typography variant="h4">{totals.completionRate}% complete</Typography>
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
          {projects.length ? (
            projects.map((project, index) => {
              const totalTasks = project.tasks.length;
              const completedTasks = project.tasks.filter((task) => task.completed).length;
              const progress = totalTasks ? Math.round((completedTasks / totalTasks) * 100) : 0;

              return (
                <motion.div
                  animate={{ opacity: 1, y: 0 }}
                  initial={{ opacity: 0, y: 24 }}
                  key={project.id}
                  transition={{ delay: index * 0.08, duration: 0.42 }}
                >
                  <Paper
                    onClick={() => navigate(`/project/${project.id}`)}
                    sx={{
                      cursor: "pointer",
                      height: "100%",
                      overflow: "hidden",
                      p: 0,
                      transition: "transform 180ms ease, box-shadow 180ms ease",
                      "&:hover": {
                        transform: "translateY(-4px)",
                      },
                    }}
                  >
                    <Box
                      sx={{
                        background:
                          "linear-gradient(135deg, rgba(15,118,110,0.96), rgba(234,88,12,0.92))",
                        color: "#fff",
                        p: 2.4,
                        position: "relative",
                      }}
                    >
                      <Stack direction="row" justifyContent="space-between" spacing={1.5}>
                        <Box>
                          <Typography variant="h5">{project.name}</Typography>
                          <Typography sx={{ mt: 0.8 }} variant="body2">
                            {totalTasks} tasks linked to this project
                          </Typography>
                        </Box>
                        <Stack direction="row" spacing={0.6}>
                          <IconButton
                            onClick={(event) => {
                              event.stopPropagation();
                              handleEdit(project);
                            }}
                            sx={{ color: "#fff" }}
                          >
                            <EditRounded fontSize="small" />
                          </IconButton>
                          <IconButton
                            onClick={(event) => {
                              event.stopPropagation();
                              handleDelete(project.id);
                            }}
                            sx={{ color: "#fff" }}
                          >
                            <DeleteOutlineRounded fontSize="small" />
                          </IconButton>
                        </Stack>
                      </Stack>
                    </Box>

                    <Stack spacing={2.2} sx={{ p: 2.4 }}>
                      <Typography color="text.secondary" variant="body2">
                        {project.description}
                      </Typography>
                      <Stack direction="row" spacing={1} useFlexGap flexWrap="wrap">
                        <Chip label={`${completedTasks} completed`} />
                        <Chip icon={<InsightsRounded />} label={`${progress}% progress`} />
                      </Stack>
                      <LinearProgress
                        sx={{ borderRadius: 999, height: 8 }}
                        value={progress}
                        variant="determinate"
                      />
                    </Stack>
                  </Paper>
                </motion.div>
              );
            })
          ) : (
            <Paper sx={{ gridColumn: "1 / -1", p: 4 }}>
              <Stack spacing={1.5}>
                <Typography variant="h4">No projects yet</Typography>
                <Typography color="text.secondary">
                  Start with your first project and this section will turn into a visual
                  portfolio of active work.
                </Typography>
                <Button onClick={handleAdd} sx={{ alignSelf: "flex-start" }} variant="contained">
                  Create the first project
                </Button>
              </Stack>
            </Paper>
          )}
        </Box>

        {openForm ? (
          <ProjectForm onClose={handleFormClose} project={selectedProject} />
        ) : null}
      </Stack>
    </PageTransition>
  );
};

export default Projects;
