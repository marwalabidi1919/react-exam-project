import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getProjects } from '../api/projectService';

export default function ProjectsPage() {
  const [projects, setProjects] = useState([]);
  const [statusFilter, setStatusFilter] = useState('');
  const [priorityFilter, setPriorityFilter] = useState('');

  useEffect(() => {
    loadProjects();
  }, []);

  const loadProjects = async () => {
    const data = await getProjects();
    setProjects(data);
  };

  const filteredProjects = projects.filter((project) => {
    const statusMatch = statusFilter ? project.status === statusFilter : true;
    const priorityMatch = priorityFilter ? project.priority === priorityFilter : true;
    return statusMatch && priorityMatch;
  });

  return (
    <div>
      <h1>Liste des projets</h1>

      <div>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
        >
          <option value="">Tous les statuts</option>
          <option value="en cours">en cours</option>
          <option value="terminé">terminé</option>
          <option value="en retard">en retard</option>
          <option value="archivé">archivé</option>
        </select>

        <select
          value={priorityFilter}
          onChange={(e) => setPriorityFilter(e.target.value)}
        >
          <option value="">Toutes les priorités</option>
          <option value="haute">haute</option>
          <option value="moyenne">moyenne</option>
          <option value="basse">basse</option>
        </select>
      </div>

      {filteredProjects.length === 0 ? (
        <p>Aucun projet ne correspond aux filtres.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Nom</th>
              <th>Statut</th>
              <th>Priorité</th>
              <th>Deadline</th>
            </tr>
          </thead>
          <tbody>
            {filteredProjects.map((project) => (
              <tr key={project.id}>
                <td>
                  <Link to={`/projects/${project.id}`}>{project.name}</Link>
                </td>
                <td>{project.status}</td>
                <td>{project.priority}</td>
                <td>{project.deadline}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}