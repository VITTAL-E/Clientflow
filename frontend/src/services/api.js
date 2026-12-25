import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

export const getProjects = (status = 'All') =>
  api.get('/projects', {
    params: status && status !== 'All' ? { status } : {},
  });

export const getProjectStats = () => api.get('/projects/stats');

export const createProject = (data) => api.post('/projects', data);

export const updateProject = (id, data) => api.put(`/projects/${id}`, data);

export const deleteProject = (id) => api.delete(`/projects/${id}`);

export default api;