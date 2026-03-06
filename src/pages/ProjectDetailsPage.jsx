import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { deleteProject, getProjectById } from '../api/projectService';

export default function ProjectDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [project, setProject] = useState(null);
  const [timeLeft, setTimeLeft] = useState('');

  useEffect(() => {
    loadProject();
  }, [id]);

  useEffect(() => {
    if (!project) return;

    const updateTimeLeft = () => {
      const now = new Date();
      const deadline = new Date(project.deadline);
      const diff = deadline - now;

      if (diff < 0) {
        const daysPassed = Math.floor(Math.abs(diff) / (1000 * 60 * 60 * 24));
        setTimeLeft(`Deadline dépassée depuis ${daysPassed} jours`);
      } else {
        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
        const minutes = Math.floor((diff / (1000 * 60)) % 60);
        setTimeLeft(`${days} jours, ${hours} heures, ${minutes} minutes restantes`);
      }
    };

    updateTimeLeft();
    const interval = setInterval(updateTimeLeft, 60000);

    return () => clearInterval(interval);
  }, [project]);

  const loadProject = async () => {
    const data = await getProjectById(id);
    setProject(data);
  };

  const handleDelete = async () => {
    const ok = window.confirm('Confirmer la suppression ?');
    if (!ok) return;

    await deleteProject(id);
    navigate('/projects');
  };

  if (!project) {
    return <p>Chargement...</p>;
  }

  return (
    <div>
      <h1>Détails du projet</h1>
      <p><strong>Nom :</strong> {project.name}</p>
      <p><strong>Statut :</strong> {project.status}</p>
      <p><strong>Priorité :</strong> {project.priority}</p>
      <p><strong>Deadline :</strong> {project.deadline}</p>
      <p><strong>Temps restant :</strong> {timeLeft}</p>

      <button onClick={handleDelete}>Supprimer</button>
    </div>
  );
}