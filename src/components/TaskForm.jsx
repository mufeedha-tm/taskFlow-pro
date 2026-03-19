import React from "react";
import {
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import { AssignmentTurnedInRounded } from "@mui/icons-material";
import { alpha, useTheme } from "@mui/material/styles";
import { Formik } from "formik";
import * as Yup from "yup";
import { addTask, updateTask } from "../services/projectService";

const TaskForm = ({ onClose, projectId, task }) => {
  const theme = useTheme();
  const isEdit = Boolean(task);

  const validationSchema = Yup.object({
    title: Yup.string().min(3, "Min 3 chars").required("Required"),
    description: Yup.string().min(5, "Min 5 chars").required("Required"),
  });

  const handleSubmit = (values) => {
    if (isEdit) {
      updateTask(projectId, task.id, values);
    } else {
      addTask(projectId, values);
    }

    onClose();
  };

  return (
    <Dialog fullWidth maxWidth="sm" onClose={onClose} open>
      <Box sx={{ p: { sm: 2, xs: 1 } }}>
        <DialogTitle sx={{ px: { sm: 2, xs: 1.5 } }}>
          <Stack alignItems="center" direction="row" spacing={1.5}>
            <Box
              sx={{
                alignItems: "center",
                backgroundColor: alpha(theme.palette.secondary.main, 0.12),
                borderRadius: 3,
                color: theme.palette.secondary.main,
                display: "grid",
                height: 46,
                placeItems: "center",
                width: 46,
              }}
            >
              <AssignmentTurnedInRounded />
            </Box>
            <Box>
              <Typography variant="h5">
                {isEdit ? "Update Task" : "Add Task"}
              </Typography>
              <Typography color="text.secondary" variant="body2">
                Capture what needs to happen next with enough detail to keep it moving.
              </Typography>
            </Box>
          </Stack>
        </DialogTitle>

        <Formik
          initialValues={{
            description: task?.description || "",
            title: task?.title || "",
          }}
          onSubmit={handleSubmit}
          validationSchema={validationSchema}
        >
          {({ errors, handleChange, handleSubmit, touched, values }) => (
            <form onSubmit={handleSubmit}>
              <DialogContent sx={{ px: { sm: 2, xs: 1.5 } }}>
                <TextField
                  error={touched.title && Boolean(errors.title)}
                  fullWidth
                  helperText={touched.title && errors.title}
                  label="Task Title"
                  margin="normal"
                  name="title"
                  onChange={handleChange}
                  value={values.title}
                />
                <TextField
                  error={touched.description && Boolean(errors.description)}
                  fullWidth
                  helperText={touched.description && errors.description}
                  label="Description"
                  margin="normal"
                  multiline
                  name="description"
                  onChange={handleChange}
                  rows={5}
                  value={values.description}
                />
              </DialogContent>
              <DialogActions sx={{ px: { sm: 2, xs: 1.5 } }}>
                <Button onClick={onClose} variant="outlined">
                  Cancel
                </Button>
                <Button type="submit" variant="contained">
                  {isEdit ? "Save Task" : "Add Task"}
                </Button>
              </DialogActions>
            </form>
          )}
        </Formik>
      </Box>
    </Dialog>
  );
};

export default TaskForm;
