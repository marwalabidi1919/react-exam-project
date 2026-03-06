import { create } from 'zustand';
import { getProjects } from '../api/projectService';

const useDashboardStore = create((set) => ({
  projects: [],
  fetchProjects: async () => {
    const data = await getProjects();
    set({ projects: data });
  },
}));

export default useDashboardStore;