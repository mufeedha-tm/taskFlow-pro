import React from "react";
import { Dialog, DialogTitle, DialogContent, DialogActions, Button, TextField, Box } from "@mui/material";
import { Formik } from "formik";
import * as Yup from "yup";
import { addTask, updateTask } from "../services/projectService";

const TaskForm = ({ projectId, task, onClose }) => {
  const isEdit = Boolean(task);

  const validationSchema = Yup.object({
    title: Yup.string().min(3, "Min 3 chars").required("Required"),
    description: Yup.string().min(5, "Min 5 chars").required("Required"),
  });

  const handleSubmit = (values) => {
    if (isEdit) updateTask(projectId, task.id, values);
    else addTask(projectId, values);
    onClose();
  };

  return (
    <Dialog open onClose={onClose} maxWidth="sm" fullWidth>
      <Box sx={{ p: 1 }}>
        <DialogTitle>{isEdit ? "Edit Task" : "Add Task"}</DialogTitle>
        <Formik initialValues={{ title: task?.title || "", description: task?.description || "" }} validationSchema={validationSchema} onSubmit={handleSubmit}>
          {({ handleSubmit, handleChange, values, errors, touched }) => (
            <form onSubmit={handleSubmit}>
              <DialogContent>
                <TextField fullWidth label="Task Title" name="title" value={values.title} onChange={handleChange} error={touched.title && Boolean(errors.title)} helperText={touched.title && errors.title} margin="normal" />
                <TextField fullWidth label="Description" name="description" value={values.description} onChange={handleChange} error={touched.description && Boolean(errors.description)} helperText={touched.description && errors.description} margin="normal" multiline rows={4} />
              </DialogContent>
              <DialogActions>
                <Button onClick={onClose} variant="outlined">Cancel</Button>
                <Button type="submit" variant="contained">{isEdit ? "Update" : "Add"}</Button>
              </DialogActions>
            </form>
          )}
        </Formik>
      </Box>
    </Dialog>
  );
};

export default TaskForm;
