import { Link } from 'react-router-dom';
import {
  Wrench,
  ArrowRight,
  Plus,
  LayoutDashboard,
  Clock,
  MessageSquare,
  CheckCircle2,
  Monitor,
  Wifi,
  AppWindow,
  HelpCircle,
  Headphones,
  LogIn,
  UserPlus,
} from 'lucide-react';
import Footer from '../components/Footer';

const WORKFLOW_STEPS = [
  {
    step: '01',
    title: 'Déclarez votre demande',
    desc: 'Indiquez la catégorie du problème, le niveau d’urgence et décrivez la situation en quelques lignes.',
  },
  {
    step: '02',
    title: 'Prise en charge par le support',
    desc: 'Un technicien prend le relais, analyse votre incident et passe votre dossier en cours de traitement.',
  },
  {
    step: '03',
    title: 'Suivi et échanges directs',
    desc: 'Répondez aux questions du technicien et suivez l’avancement directement depuis la fiche du ticket.',
  },
  {
    step: '04',
    title: 'Résolution confirmée',
    desc: 'Une fois l’intervention terminée, votre ticket est clôturé et reste consultable dans votre historique.',
  },
];

const CATEGORIES = [
  {
    title: 'Matériel & postes de travail',
    desc: 'Ordinateurs, écrans, imprimantes, claviers, périphériques ou demandes de remplacement.',
    icon: Monitor,
  },
  {
    title: 'Logiciels & accès',
    desc: 'Installation d’applications, bugs métier, licences, mots de passe ou droits d’accès.',
    icon: AppWindow,
  },
  {
    title: 'Réseau & connectivité',
    desc: 'Pannes Wi-Fi, accès au réseau interne, lenteurs de connexion ou messagerie.',
    icon: Wifi,
  },
];

const PAGE_LINKS = [
  {
    title: 'Mes tickets',
    path: '/dashboard',
    desc: 'Consultez l’état de vos demandes en cours et retrouvez votre historique.',
    icon: LayoutDashboard,
  },
  {
    title: 'Nouveau ticket',
    path: '/tickets/new',
    desc: 'Signalez une panne ou posez une question à notre équipe d’assistance.',
    icon: Plus,
  },
  {
    title: 'Connexion',
    path: '/login',
    desc: 'Accédez à votre espace personnel pour suivre vos interventions.',
    icon: LogIn,
  },
  {
    title: 'Créer un compte',
    path: '/register',
    desc: 'Inscrivez-vous en quelques secondes pour ouvrir votre première demande.',
    icon: UserPlus,
  },
];

export default function HomePage({ user }) {
  return (
    <div className="home-page">
      {/* Hero */}
      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-copy">
            <span className="eyebrow">
              <Headphones size={14} /> Centre d&apos;assistance informatique
            </span>
            <h1>Un problème informatique ? Notre équipe vous accompagne jusqu&apos;à résolution.</h1>
            <p className="hero-lead">
              Signalez vos incidents en quelques clics, suivez chaque étape de l&apos;intervention
              et échangez facilement avec nos techniciens au même endroit.
            </p>
            <div className="hero-actions">
              {user ? (
                <>
                  <Link to="/tickets/new" className="btn-primary btn-icon link-reset">
                    <Plus size={17} /> Déclarer un incident
                  </Link>
                  <Link to="/dashboard" className="btn-outline btn-icon link-reset">
                    <LayoutDashboard size={17} /> Voir mes tickets
                  </Link>
                </>
              ) : (
                <>
                  <Link to="/login" className="btn-primary btn-icon link-reset">
                    Accéder à mon espace <ArrowRight size={17} />
                  </Link>
                  <Link to="/register" className="btn-outline btn-icon link-reset">
                    Créer un compte
                  </Link>
                </>
              )}
            </div>
          </div>

          <div className="card hero-panel">
            <div className="hero-panel-header">
              <strong>Engagements du support</strong>
              <span className="badge status-resolu">Ouvert</span>
            </div>
            <div className="kpi-mini-grid">
              <div className="kpi-mini">
                <span>Première réponse</span>
                <strong>Sous 2 h</strong>
              </div>
              <div className="kpi-mini">
                <span>Horaires</span>
                <strong>Lun – Ven, 8h–18h</strong>
              </div>
              <div className="kpi-mini">
                <span>Urgences hautes</span>
                <strong>Traitement prioritaire</strong>
              </div>
              <div className="kpi-mini">
                <span>Suivi</span>
                <strong>Temps réel</strong>
              </div>
            </div>
            <ul className="hero-checklist">
              <li>
                <CheckCircle2 size={16} /> Un numéro unique pour chaque demande
              </li>
              <li>
                <CheckCircle2 size={16} /> Historique complet de vos échanges
              </li>
              <li>
                <CheckCircle2 size={16} /> Notification claire de l&apos;avancement
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Catégories prises en charge */}
      <section className="home-section">
        <div className="container">
          <div className="section-head">
            <h2>Comment pouvons-nous vous aider ?</h2>
            <p>Nos techniciens interviennent sur l&apos;ensemble de votre environnement de travail.</p>
          </div>
          <div className="features-grid">
            {CATEGORIES.map((cat) => {
              const Icon = cat.icon;
              return (
                <article key={cat.title} className="card feature-card">
                  <span className="feature-icon">
                    <Icon size={20} />
                  </span>
                  <h3>{cat.title}</h3>
                  <p>{cat.desc}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Workflow */}
      <section className="home-section section-alt">
        <div className="container">
          <div className="section-head">
            <h2>Comment fonctionne l&apos;assistance ?</h2>
            <p>Quatre étapes simples du signalement jusqu&apos;à la remise en service.</p>
          </div>
          <div className="workflow-grid">
            {WORKFLOW_STEPS.map((item) => (
              <div key={item.step} className="card workflow-card">
                <span className="step-num">{item.step}</span>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Accès rapide */}
      <section className="home-section">
        <div className="container">
          <div className="section-head">
            <h2>Accès rapide</h2>
            <p>Retrouvez directement les services dont vous avez besoin.</p>
          </div>
          <div className="pages-grid">
            {PAGE_LINKS.map((page) => {
              const Icon = page.icon;
              return (
                <Link key={page.path} to={page.path} className="card page-tile link-reset">
                  <div className="page-tile-top">
                    <Icon size={20} />
                    <ArrowRight size={16} />
                  </div>
                  <h3>{page.title}</h3>
                  <p>{page.desc}</p>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Infos utiles & FAQ */}
      <section className="home-section section-alt">
        <div className="container two-col-info">
          <div className="card">
            <h3 className="label-icon">
              <Wrench size={18} /> Bien préparer votre demande
            </h3>
            <p className="detail-desc">
              Pour une prise en charge plus rapide, précisez l&apos;équipement ou le logiciel
              concerné, ce que vous faisiez au moment de la panne et tout message d&apos;erreur
              affiché à l&apos;écran.
            </p>
            <div className="hero-checklist" style={{ marginTop: '0.75rem' }}>
              <li style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#334155' }}>
                <Clock size={16} /> Priorité Haute : activité bloquée
              </li>
              <li style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#334155' }}>
                <MessageSquare size={16} /> Priorité Moyenne : gêne partielle
              </li>
            </div>
          </div>

          <div className="card">
            <h3 className="label-icon">
              <HelpCircle size={18} /> Questions fréquentes
            </h3>
            <div className="faq-item">
              <strong>Quand vais-je obtenir une réponse ?</strong>
              <p>
                Nos équipes répondent généralement sous 2 heures ouvrées pour les demandes
                courantes, et en priorité pour les pannes bloquantes.
              </p>
            </div>
            <div className="faq-item">
              <strong>Puis-je ajouter des précisions après l&apos;envoi ?</strong>
              <p>
                Oui, ouvrez simplement votre ticket depuis votre tableau de bord pour laisser un
                commentaire au technicien en charge.
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}