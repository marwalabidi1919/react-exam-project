import axios from 'axios';

const API = 'http://localhost:3001/projects';

export const getProjects = async () => {
  const response = await axios.get(API);
  return response.data;
};

export const getProjectById = async (id) => {
  const response = await axios.get(`${API}/${id}`);
  return response.data;
};

export const addProject = async (project) => {
  const response = await axios.post(API, project);
  return response.data;
};

export const deleteProject = async (id) => {
  await axios.delete(`${API}/${id}`);
};