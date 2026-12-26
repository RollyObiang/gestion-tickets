import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, Send } from 'lucide-react';
import api from '../api';

export default function NewTicketPage() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    title: '',
    description: '',
    category: 'Matériel',
    priority: 'MOYENNE',
  });
  const [error, setError] = useState('');

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    try {
      const res = await api.post('/tickets', form);
      navigate(`/tickets/${res.data.ticket.id}`);
    } catch (err) {
      setError(err.response?.data?.message || 'Erreur lors de la création.');
    }
  }

  return (
    <main className="container narrow">
      <Link to="/" className="back-link">
        <ArrowLeft size={16} /> Retour aux tickets
      </Link>

      <form className="card new-ticket-form" onSubmit={handleSubmit}>
        <h2>Déclarer un incident</h2>
        <input
          type="text"
          placeholder="Titre court (ex: Imprimante bureau 2 bloquée)"
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
          required
        />
        <textarea
          placeholder="Décrivez le problème en détail..."
          rows={5}
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
          required
        />
        <div className="form-row">
          <select
            value={form.category}
            onChange={(e) => setForm({ ...form, category: e.target.value })}
          >
            <option value="Matériel">Matériel</option>
            <option value="Logiciel">Logiciel</option>
            <option value="Réseau">Réseau</option>
          </select>
          <select
            value={form.priority}
            onChange={(e) => setForm({ ...form, priority: e.target.value })}
          >
            <option value="BASSE">Priorité Basse</option>
            <option value="MOYENNE">Priorité Moyenne</option>
            <option value="HAUTE">Priorité Haute</option>
          </select>
        </div>

        {error && <p className="error">{error}</p>}
        <button type="submit" className="btn-primary btn-icon">
          <Send size={16} /> Envoyer le ticket
        </button>
      </form>
    </main>
  );
}