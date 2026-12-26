# FixIt — Portail de gestion de tickets d'assistance informatique

Application web full-stack de déclaration, suivi, qualification et résolution d'incidents informatiques (`Matériel`, `Logiciel`, `Réseau`), conçue avec une séparation claire entre l'API REST et l'interface utilisateur.

## Fonctionnalités principales

- **Authentification & rôles (`USER` / `ADMIN`)** : inscription, connexion, récupération du profil courant, hachage des mots de passe avec `bcryptjs` et protection des routes par jeton JWT.
- **Portail d'accueil éditorial** : présentation métier du centre d'assistance, engagements de service, cycle de vie d'un incident, FAQ et footer dédié uniquement à la page d'accueil.
- **Tableau de bord des tickets** : compteurs par statut (`OUVERT`, `EN_COURS`, `RESOLU`), recherche textuelle et filtres par statut et priorité.
- **Création et suivi de tickets** : déclaration d'incidents, consultation détaillée, commentaires horodatés (avec distinction des réponses techniques) et gestion du statut réservée aux administrateurs.

## Stack technique

- **Front-end (`client/`)** : React 19, Vite, `react-router-dom`, `axios`, `lucide-react`, CSS modulaire (`App.css`).
- **Back-end (`serveur/`)** : Node.js, Express, `pg` (pool PostgreSQL), `jsonwebtoken`, `bcryptjs`, `dotenv`, `cors`.
- **Base de données** : PostgreSQL (`users`, `tickets`, `comments`).

## Architecture du dépôt

```text
gestion_tickets_assistance/
├── client/
│   ├── index.html
│   ├── package.json
│   └── src/
│       ├── api.js
│       ├── App.jsx
│       ├── App.css
│       ├── main.jsx
│       ├── components/
│       │   ├── Navbar.jsx
│       │   └── Footer.jsx
│       └── pages/
│           ├── HomePage.jsx
│           ├── LoginPage.jsx
│           ├── RegisterPage.jsx
│           ├── DashboardPage.jsx
│           ├── NewTicketPage.jsx
│           └── TicketDetailPage.jsx
├── serveur/
│   ├── package.json
│   └── src/
│       ├── server.js
│       ├── config/
│       │   └── db.js
│       ├── middlewares/
│       ├── routes/
│       └── controllers/
└── README.md