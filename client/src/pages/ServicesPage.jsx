import { Link } from 'react-router-dom';
import {
  Monitor,
  AppWindow,
  Wifi,
  Plus,
  Clock,
  CheckCircle2,
  ArrowRight,
  Headphones,
  FileText,
} from 'lucide-react';
import Footer from '../components/Footer';

const SERVICES = [
  {
    id: 'materiel',
    categoryValue: 'MATERIEL',
    badge: 'Priorité selon blocage',
    sla: 'Première réponse sous 2 h ouvrées',
    title: 'Support matériel & postes',
    subtitle:
      'Diagnostic, maintenance et remise en service de vos équipements physiques au bureau ou en télétravail.',
    image:
      'https://images.unsplash.com/photo-1587831990711-23ca6441447b?auto=format&fit=crop&w=900&q=80',
    fallbackGradient: 'linear-gradient(135deg, #dbeafe 0%, #eff6ff 100%)',
    Icon: Monitor,
    items: [
      'Ordinateurs portables et fixes qui ne démarrent plus ou chauffent anormalement',
      'Écrans, stations d’accueil, claviers, souris, casques et webcams',
      'Imprimantes réseau, scanners, bourrages papier et remplacement de consommables',
      'Demandes de remplacement, ajout de mémoire ou préparation de poste',
    ],
    prepTip:
      'Notez le numéro d’inventaire ou le modèle du poste, ainsi que le bâtiment/bureau.',
  },
  {
    id: 'logiciels',
    categoryValue: 'LOGICIEL',
    badge: 'Traitement guidé',
    sla: 'Première réponse sous 2 h ouvrées',
    title: 'Assistance logiciels & accès',
    subtitle:
      'Déblocage applicatif, gestion des comptes, licences et autorisations pour travailler sans interruption.',
    image:
      'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=900&q=80',
    fallbackGradient: 'linear-gradient(135deg, #e0e7ff 0%, #f5f3ff 100%)',
    Icon: AppWindow,
    items: [
      'Installation, mise à jour ou réparation de suites bureautiques et outils métiers',
      'Réinitialisation de mots de passe, double authentification et comptes verrouillés',
      'Ouverture ou modification de droits d’accès aux dossiers partagés et applications',
      'Messages d’erreur, plantages répétitifs, macros ou modules complémentaires',
    ],
    prepTip:
      'Joignez dans votre ticket le nom exact de l’application et le message d’erreur affiché.',
  },
  {
    id: 'reseau',
    categoryValue: 'RESEAU',
    badge: 'Escalade rapide si panne globale',
    sla: 'Prise en charge prioritaire si coupure',
    title: 'Dépannage réseau & Wi-Fi',
    subtitle:
      'Résolution des coupures, lenteurs et problèmes d’accès aux ressources partagées ou à la messagerie.',
    image:
      'https://images.unsplash.com/photo-1544197150-b99a5445e7bb?auto=format&fit=crop&w=900&q=80',
    fallbackGradient: 'linear-gradient(135deg, #ccfbf1 0%, #f0fdfa 100%)',
    Icon: Wifi,
    items: [
      'Déconnexions Wi-Fi, signal faible, refus d’authentification ou câble réseau défectueux',
      'Accès impossible aux lecteurs réseau, VPN, intranet ou outils en ligne',
      'Lenteurs inhabituelles lors des visioconférences ou transferts de fichiers',
      'Configuration de messagerie sur ordinateur ou smartphone professionnel',
    ],
    prepTip:
      'Précisez si d’autres collègues de votre zone subissent la même coupure.',
  },
];

export default function ServicesPage() {
  return (
    <div className="home-page">
      <section className="hero services-hero">
        <div className="container">
          <span className="eyebrow">
            <Headphones size={14} /> Catalogue d&apos;assistance FixIt
          </span>
          <h1>Nos services informatique</h1>
          <p className="hero-lead">
            Découvrez le périmètre de prise en charge de notre équipe support et ouvrez un ticket
            directement dans la bonne catégorie pour accélérer le diagnostic.
          </p>
          <div className="hero-actions">
            <Link to="/tickets/new" className="btn-primary btn-icon link-reset">
              <Plus size={17} /> Ouvrir une demande d&apos;assistance
            </Link>
            <Link to="/dashboard" className="btn-outline btn-icon link-reset">
              Suivre mes tickets en cours
            </Link>
          </div>
        </div>
      </section>

      <section className="home-section">
        <div className="container services-stack">
          {SERVICES.map((service, index) => {
            const Icon = service.Icon;
            const reversed = index % 2 === 1;

            return (
              <article
                key={service.id}
                id={service.id}
                className={`card service-detail-card ${reversed ? 'is-reversed' : ''}`}
              >
                <div
                  className="service-media"
                  style={{ background: service.fallbackGradient }}
                >
                  <img
                    src={service.image}
                    alt={service.title}
                    className="service-img"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    onError={(e) => {
                      e.currentTarget.style.display = 'none';
                    }}
                  />
                  <div className="service-media-overlay" aria-hidden="true">
                    <Icon size={40} />
                    <span>{service.title}</span>
                  </div>
                </div>

                <div className="service-body">
                  <div className="service-meta-row">
                    <span className="badge status-ouvert">{service.badge}</span>
                    <span className="service-sla">
                      <Clock size={14} /> {service.sla}
                    </span>
                  </div>

                  <h2 className="label-icon" style={{ marginTop: '0.65rem' }}>
                    <Icon size={22} /> {service.title}
                  </h2>
                  <p className="detail-desc">{service.subtitle}</p>

                  <ul className="service-list">
                    {service.items.map((item) => (
                      <li key={item}>
                        <CheckCircle2 size={16} />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="service-tip">
                    <FileText size={16} />
                    <span>
                      <strong>Conseil :</strong> {service.prepTip}
                    </span>
                  </div>

                  <div className="service-actions">
                    <Link
                      to={`/tickets/new?category=${service.categoryValue}`}
                      className="btn-primary btn-icon link-reset"
                    >
                      Déclarer un incident <ArrowRight size={16} />
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <Footer />
    </div>
  );
}