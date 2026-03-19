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
import { FolderOpenRounded } from "@mui/icons-material";
import { alpha, useTheme } from "@mui/material/styles";
import { Formik } from "formik";
import * as Yup from "yup";
import { createProject, updateProject } from "../services/projectService";

const ProjectForm = ({ project, onClose }) => {
  const theme = useTheme();
  const isEdit = Boolean(project);

  const validationSchema = Yup.object({
    name: Yup.string().min(3, "Min 3 chars").required("Required"),
    description: Yup.string().min(10, "Min 10 chars").required("Required"),
  });

  const handleSubmit = (values) => {
    if (isEdit) {
      updateProject(project.id, values);
    } else {
      createProject(values);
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
                backgroundColor: alpha(theme.palette.primary.main, 0.12),
                borderRadius: 3,
                color: theme.palette.primary.main,
                display: "grid",
                height: 46,
                placeItems: "center",
                width: 46,
              }}
            >
              <FolderOpenRounded />
            </Box>
            <Box>
              <Typography variant="h5">
                {isEdit ? "Refine Project" : "Create Project"}
              </Typography>
              <Typography color="text.secondary" variant="body2">
                Shape the workspace with a clear title and goal-focused summary.
              </Typography>
            </Box>
          </Stack>
        </DialogTitle>

        <Formik
          initialValues={{
            description: project?.description || "",
            name: project?.name || "",
          }}
          onSubmit={handleSubmit}
          validationSchema={validationSchema}
        >
          {({ errors, handleChange, handleSubmit, touched, values }) => (
            <form onSubmit={handleSubmit}>
              <DialogContent sx={{ px: { sm: 2, xs: 1.5 } }}>
                <TextField
                  error={touched.name && Boolean(errors.name)}
                  fullWidth
                  helperText={touched.name && errors.name}
                  label="Project Name"
                  margin="normal"
                  name="name"
                  onChange={handleChange}
                  value={values.name}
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
                  {isEdit ? "Save Changes" : "Create Project"}
                </Button>
              </DialogActions>
            </form>
          )}
        </Formik>
      </Box>
    </Dialog>
  );
};

export default ProjectForm;
