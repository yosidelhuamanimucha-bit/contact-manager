import { NavLink } from 'react-router-dom';

export default function Navbar() {
  return (
    <nav className="navbar" aria-label="Navegación principal">
      <NavLink to="/" end className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
        🏠 Inicio
      </NavLink>
      <NavLink to="/about" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
        ℹ️ Acerca de
      </NavLink>
    </nav>
  );
}
