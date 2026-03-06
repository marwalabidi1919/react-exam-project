import { useEffect } from 'react';
import useDashboardStore from '../store/dashboardStore';

export default function DashboardPage() {
  const { projects, fetchProjects } = useDashboardStore();

  useEffect(() => {
    fetchProjects();
  }, [fetchProjects]);

  useEffect(() => {
    const today = new Date();

    const lateProjects = projects.filter((project) => {
      return project.status === 'en retard' && new Date(project.deadline) < today;
    });

    if (lateProjects.length > 0) {
      alert('Attention : un ou plusieurs projets sont en retard et dépassent la deadline !');
    }
  }, [projects]);

  const enCours = projects.filter((p) => p.status === 'en cours').length;
  const termine = projects.filter((p) => p.status === 'terminé').length;
  const enRetard = projects.filter((p) => p.status === 'en retard').length;
  const archive = projects.filter((p) => p.status === 'archivé').length;

  const currentMonth = new Date().getMonth();
  const currentYear = new Date().getFullYear();

  const projetsCreesCeMois = projects.filter((project) => {
    const projectDate = new Date(project.deadline);
    return (
      projectDate.getMonth() === currentMonth &&
      projectDate.getFullYear() === currentYear
    );
  }).length;

  const projetsEnRetardCeMois = projects.filter((project) => {
    const projectDate = new Date(project.deadline);
    return (
      project.status === 'en retard' &&
      projectDate < new Date() &&
      projectDate.getMonth() === currentMonth &&
      projectDate.getFullYear() === currentYear
    );
  }).length;

  return (
    <div>
      <h1>Dashboard</h1>

      <p>en cours : {enCours}</p>
      <p>terminé : {termine}</p>
      <p>en retard : {enRetard}</p>
      <p>archivé : {archive}</p>

      <h2>Statistiques mensuelles</h2>
      <p>Projets créés ce mois-ci : {projetsCreesCeMois}</p>
      <p>Projets en retard ce mois-ci : {projetsEnRetardCeMois}</p>
    </div>
  );
}