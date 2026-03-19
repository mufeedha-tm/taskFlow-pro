import React, { useEffect, useMemo, useState } from "react";
import {
  Box,
  Button,
  Chip,
  LinearProgress,
  Paper,
  Stack,
  Typography,
} from "@mui/material";
import {
  AutoGraphRounded,
  BoltRounded,
  DoneAllRounded,
  FolderOpenRounded,
  ScheduleRounded,
  SouthEastRounded,
} from "@mui/icons-material";
import { alpha, useTheme } from "@mui/material/styles";
import { Link as RouterLink } from "react-router-dom";
import { motion } from "framer-motion";
import PageTransition from "../components/PageTransition";
import { getProjects } from "../services/projectService";

const reveal = {
  hidden: { opacity: 0, y: 28 },
  show: (index) => ({
    opacity: 1,
    transition: { delay: index * 0.08, duration: 0.45 },
    y: 0,
  }),
};

const Dashboard = () => {
  const theme = useTheme();
  const [stats, setStats] = useState({
    completed: 0,
    pending: 0,
    projects: 0,
    tasks: 0,
  });

  useEffect(() => {
    const projects = getProjects();
    const tasks = projects.flatMap((project) => project.tasks);
    const completed = tasks.filter((task) => task.completed).length;

    setStats({
      completed,
      pending: tasks.length - completed,
      projects: projects.length,
      tasks: tasks.length,
    });
  }, []);

  const completionRate = useMemo(() => {
    if (!stats.tasks) {
      return 0;
    }

    return Math.round((stats.completed / stats.tasks) * 100);
  }, [stats.completed, stats.tasks]);

  const statCards = [
    {
      icon: <FolderOpenRounded />,
      label: "Active Projects",
      value: stats.projects,
    },
    {
      icon: <ScheduleRounded />,
      label: "Open Tasks",
      value: stats.pending,
    },
    {
      icon: <DoneAllRounded />,
      label: "Completed",
      value: stats.completed,
    },
    {
      icon: <AutoGraphRounded />,
      label: "Execution Rate",
      value: `${completionRate}%`,
    },
  ];

  const pulseCards = [
    {
      accent: theme.palette.primary.main,
      body: `${stats.tasks || 0} total tasks mapped across your workspace.`,
      title: "Team Rhythm",
    },
    {
      accent: theme.palette.secondary.main,
      body:
        stats.projects > 0
          ? "Projects are ready for deeper planning, updates, and delivery tracking."
          : "Spin up your first project to unlock dashboards, task boards, and progress views.",
      title: "Momentum Signal",
    },
  ];

  return (
    <PageTransition>
      <Stack spacing={3.5}>
        <Paper
          sx={{
            overflow: "hidden",
            p: { md: 4.5, xs: 3 },
            position: "relative",
          }}
        >
          <Box
            sx={{
              background:
                "linear-gradient(135deg, rgba(15,118,110,0.18), rgba(234,88,12,0.14))",
              borderRadius: "50%",
              height: 280,
              position: "absolute",
              right: -80,
              top: -120,
              width: 280,
            }}
          />
          <Stack
            direction={{ md: "row", xs: "column" }}
            spacing={3}
            sx={{ position: "relative", zIndex: 1 }}
          >
            <Stack spacing={2} sx={{ flex: 1.1 }}>
              <Chip
                label="Premium project workspace"
                sx={{ alignSelf: "flex-start" }}
              />
              <Typography variant="h2">
                Build faster with a dashboard that feels executive, not generic.
              </Typography>
              <Typography color="text.secondary" sx={{ maxWidth: 700 }}>
                Track delivery, spot bottlenecks, and move from scattered tasks to a
                polished command center. The interface now prioritizes clarity,
                rhythm, and visual hierarchy.
              </Typography>
              <Stack direction={{ sm: "row", xs: "column" }} spacing={1.5}>
                <Button
                  component={RouterLink}
                  to="/projects"
                  variant="contained"
                >
                  Explore Projects
                </Button>
                <Button
                  component={RouterLink}
                  endIcon={<SouthEastRounded />}
                  to="/contact"
                  variant="outlined"
                >
                  Contact Team
                </Button>
              </Stack>
            </Stack>

            <Paper
              sx={{
                background: alpha(theme.palette.background.default, 0.42),
                flex: 0.85,
                p: 3,
              }}
            >
              <Stack spacing={2}>
                <Typography variant="h5">Workspace Snapshot</Typography>
                <Stack direction="row" justifyContent="space-between">
                  <Typography color="text.secondary">Completion Focus</Typography>
                  <Typography variant="h4">{completionRate}%</Typography>
                </Stack>
                <LinearProgress
                  sx={{ borderRadius: 999, height: 10 }}
                  value={completionRate}
                  variant="determinate"
                />
                <Stack direction="row" spacing={1} useFlexGap flexWrap="wrap">
                  <Chip label={`${stats.projects} projects`} />
                  <Chip label={`${stats.tasks} tasks`} />
                  <Chip label={`${stats.pending} pending`} />
                </Stack>
                <Box
                  sx={{
                    borderTop: `1px solid ${alpha(theme.palette.divider, 0.8)}`,
                    pt: 2,
                  }}
                >
                  <Typography color="text.secondary" variant="body2">
                    Clean navigation, stronger contrast, richer motion, and more
                    intentional card design make this feel like a polished product.
                  </Typography>
                </Box>
              </Stack>
            </Paper>
          </Stack>
        </Paper>

        <Box
          sx={{
            display: "grid",
            gap: 2,
            gridTemplateColumns: {
              lg: "repeat(4, minmax(0, 1fr))",
              sm: "repeat(2, minmax(0, 1fr))",
              xs: "1fr",
            },
          }}
        >
          {statCards.map((card, index) => (
            <motion.div
              animate="show"
              custom={index}
              initial="hidden"
              key={card.label}
              variants={reveal}
            >
              <Paper sx={{ p: 2.5 }}>
                <Stack direction="row" justifyContent="space-between" spacing={2}>
                  <Box>
                    <Typography color="text.secondary" variant="body2">
                      {card.label}
                    </Typography>
                    <Typography sx={{ mt: 1 }} variant="h3">
                      {card.value}
                    </Typography>
                  </Box>
                  <Box
                    sx={{
                      alignItems: "center",
                      backgroundColor: alpha(theme.palette.primary.main, 0.12),
                      borderRadius: 4,
                      color: theme.palette.primary.main,
                      display: "grid",
                      height: 52,
                      placeItems: "center",
                      width: 52,
                    }}
                  >
                    {card.icon}
                  </Box>
                </Stack>
              </Paper>
            </motion.div>
          ))}
        </Box>

        <Box
          sx={{
            display: "grid",
            gap: 2,
            gridTemplateColumns: { md: "1.1fr 0.9fr", xs: "1fr" },
          }}
        >
          <Paper sx={{ p: 3 }}>
            <Stack spacing={2}>
              <Stack
                alignItems="center"
                direction="row"
                justifyContent="space-between"
              >
                <Typography variant="h5">Performance Arc</Typography>
                <Chip color="primary" icon={<BoltRounded />} label="High visibility" />
              </Stack>
              {pulseCards.map((item) => (
                <Box
                  key={item.title}
                  sx={{
                    border: `1px solid ${alpha(item.accent, 0.24)}`,
                    borderRadius: 4,
                    p: 2.2,
                  }}
                >
                  <Typography variant="h6">{item.title}</Typography>
                  <Typography color="text.secondary" sx={{ mt: 0.8 }}>
                    {item.body}
                  </Typography>
                </Box>
              ))}
            </Stack>
          </Paper>

          <Paper sx={{ p: 3 }}>
            <Stack spacing={2}>
              <Typography variant="h5">Execution Notes</Typography>
              <Typography color="text.secondary">
                This redesign leans into a more premium visual system: layered
                surfaces, softened borders, stronger hero storytelling, and
                navigation that stays focused at the top instead of consuming
                side space.
              </Typography>
              <Typography color="text.secondary">
                Use the project section to create entries, drill into tasks, and
                keep the dashboard metrics live from local storage.
              </Typography>
            </Stack>
          </Paper>
        </Box>
      </Stack>
    </PageTransition>
  );
};

export default Dashboard;
