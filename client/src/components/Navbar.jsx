import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Wrench, LogOut, Plus, LayoutDashboard, Home, Bell, Briefcase } from 'lucide-react';
import api from '../api';

export default function Navbar({ user, onLogout }) {
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const [items, setItems] = useState([]);

  useEffect(() => {
    let active = true;
    api
      .get('/notifications')
      .then((res) => {
        if (active) setItems(res.data.notifications || []);
      })
      .catch(() => {
        // Fallback silencieux si l'API notifications n'est pas encore active
      });
    return () => {
      active = false;
    };
  }, [user?.id]);

  const unreadCount = items.filter((n) => !n.is_read).length;

  async function handleOpen() {
    const next = !open;
    setOpen(next);
    if (next && unreadCount > 0) {
      try {
        await api.patch('/notifications/read-all');
        setItems((prev) => prev.map((n) => ({ ...n, is_read: true })));
      } catch {
        // ignore
      }
    }
  }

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
        <Link to="/services" className="btn-nav">
          <Briefcase size={16} /> Services
        </Link>
        <Link to="/dashboard" className="btn-nav">
          <LayoutDashboard size={16} /> Tickets
        </Link>
        <Link to="/tickets/new" className="btn-primary btn-icon link-reset">
          <Plus size={16} /> Nouveau ticket
        </Link>

        <div className="notif-wrapper">
          <button
            type="button"
            onClick={handleOpen}
            className="btn-outline btn-icon"
            aria-label="Notifications"
          >
            <Bell size={16} />
            {unreadCount > 0 && <span className="notif-badge">{unreadCount}</span>}
          </button>

          {open && (
            <div className="notif-dropdown card">
              <strong>Notifications</strong>
              {items.length === 0 ? (
                <p className="muted">Aucune notification pour le moment.</p>
              ) : (
                <ul className="notif-list">
                  {items.slice(0, 6).map((n) => (
                    <li key={n.id}>
                      <Link
                        to={n.ticket_id ? `/tickets/${n.ticket_id}` : '/dashboard'}
                        onClick={() => setOpen(false)}
                        className="link-reset"
                      >
                        {n.message}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}
        </div>

        <span className="user-name">{user.full_name}</span>
        <button onClick={handleLogout} className="btn-outline btn-icon">
          <LogOut size={16} /> Déconnexion
        </button>
      </nav>
    </header>
  );
}