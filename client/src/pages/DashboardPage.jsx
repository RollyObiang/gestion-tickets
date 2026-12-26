import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AlertCircle, Clock, CheckCircle2, Filter, Plus } from 'lucide-react';
import api from '../api';

const STATUS_LABELS = {
  OUVERT: 'Ouvert',
  EN_COURS: 'En cours',
  RESOLU: 'Résolu',
};

export default function DashboardPage() {
  const [tickets, setTickets] = useState([]);
  const [filters, setFilters] = useState({ status: '', priority: '', search: '' });

  async function fetchTickets(searchOverride) {
    const params = {};
    if (filters.status) params.status = filters.status;
    if (filters.priority) params.priority = filters.priority;
    const searchVal = searchOverride !== undefined ? searchOverride : filters.search;
    if (searchVal.trim()) params.search = searchVal.trim();

    const res = await api.get('/tickets', { params });
    setTickets(res.data.tickets);
  }

  useEffect(() => {
    fetchTickets();
  }, [filters.status, filters.priority]);

  const countOpen = tickets.filter((t) => t.status === 'OUVERT').length;
  const countProgress = tickets.filter((t) => t.status === 'EN_COURS').length;
  const countResolved = tickets.filter((t) => t.status === 'RESOLU').length;

  return (
    <main className="container">
      <section className="stats">
        <div className="stat-card open">
          <span className="label-icon"><AlertCircle size={18} /> Ouverts</span>
          <strong>{countOpen}</strong>
        </div>
        <div className="stat-card progress">
          <span className="label-icon"><Clock size={18} /> En cours</span>
          <strong>{countProgress}</strong>
        </div>
        <div className="stat-card resolved">
          <span className="label-icon"><CheckCircle2 size={18} /> Résolus</span>
          <strong>{countResolved}</strong>
        </div>
      </section>

      <section className="toolbar">
        <div className="filters">
          <input
            type="text"
            placeholder="Rechercher un ticket..."
            value={filters.search}
            onChange={(e) => setFilters({ ...filters, search: e.target.value })}
            onKeyDown={(e) => e.key === 'Enter' && fetchTickets(e.target.value)}
          />
          <select
            value={filters.status}
            onChange={(e) => setFilters({ ...filters, status: e.target.value })}
          >
            <option value="">Tous les statuts</option>
            <option value="OUVERT">Ouvert</option>
            <option value="EN_COURS">En cours</option>
            <option value="RESOLU">Résolu</option>
          </select>
          <select
            value={filters.priority}
            onChange={(e) => setFilters({ ...filters, priority: e.target.value })}
          >
            <option value="">Toutes priorités</option>
            <option value="BASSE">Basse</option>
            <option value="MOYENNE">Moyenne</option>
            <option value="HAUTE">Haute</option>
          </select>
          <button className="btn-outline btn-icon" onClick={() => fetchTickets()}>
            <Filter size={16} /> Filtrer
          </button>
        </div>
        <Link to="/tickets/new" className="btn-primary btn-icon link-reset">
          <Plus size={16} /> Nouveau ticket
        </Link>
      </section>

      <div className="ticket-list">
        {tickets.length === 0 ? (
          <div className="card empty">Aucun ticket trouvé.</div>
        ) : (
          tickets.map((t) => (
            <Link key={t.id} to={`/tickets/${t.id}`} className="card ticket-item link-reset">
              <div className="ticket-header">
                <h4>{t.title}</h4>
                <span className={`badge status-${t.status.toLowerCase()}`}>
                  {STATUS_LABELS[t.status]}
                </span>
              </div>
              <p className="ticket-meta">
                #{t.id} • {t.category} • Priorité : <strong>{t.priority}</strong> • Par {t.author_name}
              </p>
            </Link>
          ))
        )}
      </div>
    </main>
  );
}