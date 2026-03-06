import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { addProject } from '../api/projectService';

const schema = z.object({
  name: z
    .string()
    .min(3, 'Le nom doit avoir au moins 3 caractères')
    .regex(/^[A-Z].*/, 'Le nom doit commencer par une majuscule'),
  deadline: z.string().min(1, 'Deadline requise'),
  priority: z.string().min(1, 'Priorité requise'),
  status: z.string().min(1, 'Statut requis'),
});

export default function AddProjectPage() {
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(schema),
  });

  const onSubmit = async (data) => {
    await addProject(data);
    navigate('/projects');
  };

  return (
    <div>
      <h1>Ajouter un projet</h1>

      <form onSubmit={handleSubmit(onSubmit)}>
        <div>
          <label>Nom</label>
          <input type="text" {...register('name')} />
          <p>{errors.name?.message}</p>
        </div>

        <div>
          <label>Deadline</label>
          <input type="date" {...register('deadline')} />
          <p>{errors.deadline?.message}</p>
        </div>

        <div>
          <label>Priorité</label>
          <select {...register('priority')}>
            <option value="">--</option>
            <option value="haute">haute</option>
            <option value="moyenne">moyenne</option>
            <option value="basse">basse</option>
          </select>
          <p>{errors.priority?.message}</p>
        </div>

        <div>
          <label>Statut</label>
          <select {...register('status')}>
            <option value="">--</option>
            <option value="en cours">en cours</option>
            <option value="terminé">terminé</option>
            <option value="en retard">en retard</option>
            <option value="archivé">archivé</option>
          </select>
          <p>{errors.status?.message}</p>
        </div>

        <button type="submit">Ajouter</button>
      </form>
    </div>
  );
}