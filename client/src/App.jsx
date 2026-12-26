import { Component, useEffect, useState } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import api from './api';
import Navbar from './components/Navbar';
import HomePage from './pages/HomePage';
import ServicesPage from './pages/ServicesPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import DashboardPage from './pages/DashboardPage';
import NewTicketPage from './pages/NewTicketPage';
import TicketDetailPage from './pages/TicketDetailPage';
import './App.css';

class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { error: null };
  }
  static getDerivedStateFromError(error) {
    return { error };
  }
  render() {
    if (this.state.error) {
      return (
        <div className="card" style={{ margin: '2rem', color: '#991b1b' }}>
          <h2>Erreur de rendu React</h2>
          <pre style={{ marginTop: '0.75rem', whiteSpace: 'pre-wrap' }}>
            {this.state.error.message}
          </pre>
        </div>
      );
    }
    return this.props.children;
  }
}

export default function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('fixit_token');
    if (!token) {
      setLoading(false);
      return;
    }
    api
      .get('/auth/me')
      .then((res) => setUser(res.data.user))
      .catch(() => localStorage.removeItem('fixit_token'))
      .finally(() => setLoading(false));
  }, []);

  function handleLogout() {
    localStorage.removeItem('fixit_token');
    setUser(null);
  }

  if (loading) return <div className="center-msg">Chargement...</div>;

  return (
    <ErrorBoundary>
      <BrowserRouter>
        <div className="page-shell">
          {user && <Navbar user={user} onLogout={handleLogout} />}

          <div className="page-content">
            <Routes>
              <Route path="/" element={<HomePage user={user} />} />
              <Route path="/services" element={<ServicesPage />} />
              <Route
                path="/dashboard"
                element={user ? <DashboardPage /> : <Navigate to="/login" />}
              />
              <Route
                path="/login"
                element={user ? <Navigate to="/dashboard" /> : <LoginPage onLogin={setUser} />}
              />
              <Route
                path="/register"
                element={user ? <Navigate to="/dashboard" /> : <RegisterPage onLogin={setUser} />}
              />
              <Route
                path="/tickets/new"
                element={user ? <NewTicketPage /> : <Navigate to="/login" />}
              />
              <Route
                path="/tickets/:id"
                element={user ? <TicketDetailPage user={user} /> : <Navigate to="/login" />}
              />
              <Route path="*" element={<Navigate to="/" />} />
            </Routes>
          </div>
        </div>
      </BrowserRouter>
    </ErrorBoundary>
  );
}