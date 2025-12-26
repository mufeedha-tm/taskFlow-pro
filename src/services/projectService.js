const KEY = "projects";

// ----projects--------
export const getProjects = () => JSON.parse(localStorage.getItem(KEY)) || [];

export const createProject = (project) => {
  const projects = getProjects();
  projects.push({ ...project, id: Date.now().toString(), tasks: [] });
  localStorage.setItem(KEY, JSON.stringify(projects));
};

export const updateProject = (id, updatedProject) => {
  const projects = getProjects().map((p) => (p.id === id ? { ...p, ...updatedProject } : p));
  localStorage.setItem(KEY, JSON.stringify(projects));
};

export const deleteProject = (id) => {
  const projects = getProjects().filter((p) => p.id !== id);
  localStorage.setItem(KEY, JSON.stringify(projects));
};

export const getProjectById = (id) => getProjects().find((p) => p.id === id);

// --- ----Tasks ---------
export const addTask = (projectId, task) => {
  const projects = getProjects();
  const project = projects.find((p) => p.id === projectId);
  if (!project) return;
  project.tasks.push({ ...task, id: Date.now().toString(), completed: false });
  localStorage.setItem(KEY, JSON.stringify(projects));
};

export const updateTask = (projectId, taskId, updatedTask) => {
  const projects = getProjects();
  const project = projects.find((p) => p.id === projectId);
  if (!project) return;
  project.tasks = project.tasks.map((t) => (t.id === taskId ? { ...t, ...updatedTask } : t));
  localStorage.setItem(KEY, JSON.stringify(projects));
};

export const deleteTask = (projectId, taskId) => {
  const projects = getProjects();
  const project = projects.find((p) => p.id === projectId);
  if (!project) return;
  project.tasks = project.tasks.filter((t) => t.id !== taskId);
  localStorage.setItem(KEY, JSON.stringify(projects));
};

// --------- Toggle task completion --------
export const toggleTaskCompleted = (projectId, taskId) => {
  const projects = getProjects();
  const project = projects.find((p) => p.id === projectId);
  if (!project) return;
  project.tasks = project.tasks.map((t) => (t.id === taskId ? { ...t, completed: !t.completed } : t));
  localStorage.setItem(KEY, JSON.stringify(projects));
};
