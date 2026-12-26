import { Link, useNavigate } from 'react-router-dom';
import { Wrench, LogOut, Plus, LayoutDashboard, Home } from 'lucide-react';

export default function Navbar({ user, onLogout }) {
  const navigate = useNavigate();

  function handleLogout() {
    onLogout();
    navigate('/login');
  }

  return (
    <header className="topbar">
      <Link to="/" className="brand link-reset">
        <Wrench size={20} />
        <strong>FixIt</strong>
        <span className="role-badge">{user.role}</span>
      </Link>

      <nav className="topbar-right">
        <Link to="/" className="btn-nav">
          <Home size={16} /> Accueil
        </Link>
        <Link to="/dashboard" className="btn-nav">
          <LayoutDashboard size={16} /> Tickets
        </Link>
        <Link to="/tickets/new" className="btn-primary btn-icon link-reset">
          <Plus size={16} /> Nouveau ticket
        </Link>
        <span className="user-name">{user.full_name}</span>
        <button onClick={handleLogout} className="btn-outline btn-icon">
          <LogOut size={16} /> Déconnexion
        </button>
      </nav>
    </header>
  );
}