import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Trash2, MessageSquare, Send } from 'lucide-react';
import api from '../api';

export default function TicketDetailPage({ user }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const [ticket, setTicket] = useState(null);
  const [comments, setComments] = useState([]);
  const [newComment, setNewComment] = useState('');
  const [loading, setLoading] = useState(true);

  async function loadData() {
    try {
      const [tRes, cRes] = await Promise.all([
        api.get(`/tickets/${id}`),
        api.get(`/tickets/${id}/comments`),
      ]);
      setTicket(tRes.data.ticket);
      setComments(cRes.data.comments);
    } catch {
      setTicket(null);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadData();
  }, [id]);

  async function handleStatusChange(newStatus) {
    const res = await api.put(`/tickets/${id}`, { status: newStatus });
    setTicket({ ...ticket, status: res.data.ticket.status });
  }

  async function handleDelete() {
    if (!window.confirm('Supprimer définitivement ce ticket ?')) return;
    await api.delete(`/tickets/${id}`);
    navigate('/');
  }

  async function handleAddComment(e) {
    e.preventDefault();
    if (!newComment.trim()) return;
    await api.post(`/tickets/${id}/comments`, { content: newComment });
    setNewComment('');
    const cRes = await api.get(`/tickets/${id}/comments`);
    setComments(cRes.data.comments);
  }

  if (loading) return <div className="center-msg">Chargement...</div>;
  if (!ticket) return <div className="center-msg">Ticket introuvable.</div>;

  return (
    <main className="container narrow">
      <Link to="/" className="back-link">
        <ArrowLeft size={16} /> Retour aux tickets
      </Link>

      <div className="card">
        <div className="detail-header">
          <h2>#{ticket.id} — {ticket.title}</h2>
          <button className="btn-danger btn-icon" onClick={handleDelete}>
            <Trash2 size={15} /> Supprimer
          </button>
        </div>

        <p className="ticket-meta">
          Catégorie : <strong>{ticket.category}</strong> • Priorité : <strong>{ticket.priority}</strong> • Par {ticket.author_name}
        </p>
        <p className="detail-desc">{ticket.description}</p>

        {user.role === 'ADMIN' && (
          <div className="admin-controls">
            <label>Statut (Admin) : </label>
            <select value={ticket.status} onChange={(e) => handleStatusChange(e.target.value)}>
              <option value="OUVERT">Ouvert</option>
              <option value="EN_COURS">En cours</option>
              <option value="RESOLU">Résolu</option>
            </select>
          </div>
        )}

        <hr />
        <h4 className="label-icon">
          <MessageSquare size={17} /> Commentaires ({comments.length})
        </h4>
        <div className="comments">
          {comments.length === 0 ? (
            <p className="muted">Aucun commentaire pour le moment.</p>
          ) : (
            comments.map((c) => (
              <div key={c.id} className="comment">
                <strong>
                  {c.author_name}{' '}
                  {c.author_role === 'ADMIN' && <span className="mini-badge">TECH</span>}
                </strong>
                <p>{c.content}</p>
              </div>
            ))
          )}
        </div>

        <form className="comment-form" onSubmit={handleAddComment}>
          <input
            type="text"
            placeholder="Ajouter un commentaire..."
            value={newComment}
            onChange={(e) => setNewComment(e.target.value)}
            required
          />
          <button type="submit" className="btn-primary btn-icon">
            <Send size={16} /> Envoyer
          </button>
        </form>
      </div>
    </main>
  );
}