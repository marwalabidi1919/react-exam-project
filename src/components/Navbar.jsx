import { Link } from 'react-router-dom';

export default function Navbar() {
  return (
    <nav>
      <Link to="/dashboard">Dashboard</Link> |{' '}
      <Link to="/projects">Projects</Link> |{' '}
      <Link to="/projects/add">Add Project</Link>
    </nav>
  );
}