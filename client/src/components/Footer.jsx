import { Link } from 'react-router-dom';
import {
  Wrench,
  Clock,
  Mail,
  Phone,
  MapPin,
  Headphones,
  CheckCircle2,
} from 'lucide-react';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-grid">
          <div className="footer-brand-col">
            <div className="footer-brand">
              <span className="brand-mark">
                <Wrench size={18} />
              </span>
              <div>
                <strong>FixIt</strong>
                <span className="footer-tagline">Portail d&apos;assistance informatique</span>
              </div>
            </div>
            <p className="footer-desc">
              Votre point d&apos;entrée unique pour signaler une panne, suivre vos demandes en
              cours et échanger avec notre équipe support.
            </p>
            <div className="health-pill online">
              <Headphones size={14} />
              <span>Support disponible du lundi au vendredi</span>
            </div>
          </div>

          <div className="footer-col">
            <h4>Espace client</h4>
            <ul className="footer-links">
              <li>
                <Link to="/services">Nos services</Link>
              </li>
              <li>
                <Link to="/dashboard">Mes tickets</Link>
              </li>
              <li>
                <Link to="/tickets/new">Déclarer un incident</Link>
              </li>
              <li>
                <Link to="/login">Connexion</Link>
              </li>
              <li>
                <Link to="/register">Créer un compte</Link>
              </li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Nos services</h4>
            <ul className="footer-links">
              <li>
                <Link to="/services#materiel" className="footer-service-link">
                  <CheckCircle2 size={15} />
                  <span>Support matériel &amp; postes</span>
                </Link>
              </li>
              <li>
                <Link to="/services#logiciels" className="footer-service-link">
                  <CheckCircle2 size={15} />
                  <span>Assistance logiciels &amp; accès</span>
                </Link>
              </li>
              <li>
                <Link to="/services#reseau" className="footer-service-link">
                  <CheckCircle2 size={15} />
                  <span>Dépannage réseau &amp; Wi-Fi</span>
                </Link>
              </li>
              <li className="footer-meta-inline">
                <Clock size={15} />
                <span>Lun – Ven : 08h00 à 18h00</span>
              </li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Contact support</h4>
            <ul className="footer-meta-list">
              <li>
                <Mail size={15} />
                <span>support@fixit-assistance.com</span>
              </li>
              <li>
                <Phone size={15} />
                <span>+241 74 00 18 35</span>
              </li>
              <li>
                <MapPin size={15} />
                <span>Service Informatique — Accueil Bât. A</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} FixIt — Portail d&apos;assistance informatique</span>
          <span className="footer-badges">
            <span>Confidentialité des échanges</span>
            <span>•</span>
            <span>Suivi de bout en bout</span>
          </span>
        </div>
      </div>
    </footer>
  );
}