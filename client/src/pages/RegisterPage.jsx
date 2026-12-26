import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Wrench, UserPlus } from 'lucide-react';
import api from '../api';

export default function RegisterPage({ onLogin }) {
  const navigate = useNavigate();
  const [form, setForm] = useState({ full_name: '', email: '', password: '' });
  const [error, setError] = useState('');

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    try {
      const res = await api.post('/auth/register', form);
      localStorage.setItem('fixit_token', res.data.token);
      onLogin(res.data.user);
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Erreur lors de l’inscription.');
    }
  }

  return (
    <div className="auth-container">
      <div className="card auth-card">
        <h1 className="brand center">
          <Wrench size={26} /> FixIt
        </h1>
        <p className="subtitle">Créer un compte utilisateur</p>

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Nom complet"
            value={form.full_name}
            onChange={(e) => setForm({ ...form, full_name: e.target.value })}
            required
          />
          <input
            type="email"
            placeholder="Adresse email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            required
          />
          <input
            type="password"
            placeholder="Mot de passe (min. 6 caractères)"
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
            minLength={6}
            required
          />
          {error && <p className="error">{error}</p>}
          <button type="submit" className="btn-primary full btn-icon center">
            <UserPlus size={16} /> S&apos;inscrire
          </button>
        </form>

        <p className="auth-switch">
          Déjà inscrit ? <Link to="/login">Se connecter</Link>
        </p>
      </div>
    </div>
  );
}