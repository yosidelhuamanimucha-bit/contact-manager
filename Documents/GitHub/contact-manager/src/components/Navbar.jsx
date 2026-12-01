import { NavLink } from 'react-router-dom';

const navClass = ({ isActive }) => `nav-link${isActive ? ' active' : ''}`;

export default function Navbar() {
  return (
    <nav className="navbar" aria-label="Navegación principal">
      <NavLink to="/" end className={navClass}>🏠 Inicio</NavLink>
      <NavLink to="/search" className={navClass}>🔎 Buscar</NavLink>
      <NavLink to="/about" className={navClass}>ℹ️ Acerca de</NavLink>
    </nav>
  );
}
