import React from "react";
import { Dialog, DialogTitle, DialogContent, DialogActions, Button, TextField, Box } from "@mui/material";
import { Formik } from "formik";
import * as Yup from "yup";
import { createProject, updateProject } from "../services/projectService";

const ProjectForm = ({ project, onClose }) => {
  const isEdit = Boolean(project);

  const validationSchema = Yup.object({
    name: Yup.string().min(3, "Min 3 chars").required("Required"),
    description: Yup.string().min(10, "Min 10 chars").required("Required"),
  });

  const handleSubmit = (values) => {
    isEdit ? updateProject(project.id, values) : createProject(values);
    onClose();
  };

  return (
    <Dialog open onClose={onClose} maxWidth="sm" fullWidth>
      <Box sx={{ p: 1 }}>
        <DialogTitle>{isEdit ? "Edit Project" : "Add Project"}</DialogTitle>
        <Formik initialValues={{ name: project?.name || "", description: project?.description || "" }} validationSchema={validationSchema} onSubmit={handleSubmit}>
          {({ handleSubmit, handleChange, values, errors, touched }) => (
            <form onSubmit={handleSubmit}>
              <DialogContent>
                <TextField fullWidth label="Project Name" name="name" value={values.name} onChange={handleChange} error={touched.name && Boolean(errors.name)} helperText={touched.name && errors.name} margin="normal" />
                <TextField fullWidth label="Description" name="description" value={values.description} onChange={handleChange} error={touched.description && Boolean(errors.description)} helperText={touched.description && errors.description} margin="normal" multiline rows={4} />
              </DialogContent>
              <DialogActions>
                <Button onClick={onClose} variant="outlined">Cancel</Button>
                <Button type="submit" variant="contained">{isEdit ? "Update" : "Create"}</Button>
              </DialogActions>
            </form>
          )}
        </Formik>
      </Box>
    </Dialog>
  );
};

export default ProjectForm;
