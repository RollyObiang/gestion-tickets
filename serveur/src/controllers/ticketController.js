const pool = require('../config/db');

const ALLOWED_CATEGORIES = ['Matériel', 'Logiciel', 'Réseau'];
const ALLOWED_PRIORITIES = ['BASSE', 'MOYENNE', 'HAUTE'];
const ALLOWED_STATUSES = ['OUVERT', 'EN_COURS', 'RESOLU'];

async function listTickets(req, res) {
  try {
    const { status, priority, search } = req.query;
    const conditions = [];
    const params = [];

    if (req.user.role !== 'ADMIN') {
      params.push(req.user.id);
      conditions.push(`t.user_id = $${params.length}`);
    }

    if (status && ALLOWED_STATUSES.includes(status)) {
      params.push(status);
      conditions.push(`t.status = $${params.length}`);
    }

    if (priority && ALLOWED_PRIORITIES.includes(priority)) {
      params.push(priority);
      conditions.push(`t.priority = $${params.length}`);
    }

    if (search && search.trim()) {
      params.push(`%${search.trim()}%`);
      conditions.push(`(t.title ILIKE $${params.length} OR t.description ILIKE $${params.length})`);
    }

    const whereClause = conditions.length > 0 ? `WHERE ${conditions.join(' AND ')}` : '';

    const query = `
      SELECT
        t.*,
        u.full_name AS author_name,
        a.full_name AS assignee_name
      FROM tickets t
      JOIN users u ON u.id = t.user_id
      LEFT JOIN users a ON a.id = t.assigned_to
      ${whereClause}
      ORDER BY t.created_at DESC
    `;

    const result = await pool.query(query, params);
    return res.json({ tickets: result.rows });
  } catch (err) {
    console.error('Erreur listTickets :', err);
    return res.status(500).json({ message: 'Erreur lors du chargement des tickets.' });
  }
}

async function getTicketById(req, res) {
  try {
    const ticketId = Number(req.params.id);
    if (!Number.isInteger(ticketId)) {
      return res.status(400).json({ message: 'ID de ticket invalide.' });
    }

    const result = await pool.query(
      `SELECT t.*, u.full_name AS author_name, a.full_name AS assignee_name
       FROM tickets t
       JOIN users u ON u.id = t.user_id
       LEFT JOIN users a ON a.id = t.assigned_to
       WHERE t.id = $1`,
      [ticketId]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ message: 'Ticket introuvable.' });
    }

    const ticket = result.rows[0];
    if (req.user.role !== 'ADMIN' && ticket.user_id !== req.user.id) {
      return res.status(403).json({ message: 'Accès interdit à ce ticket.' });
    }

    return res.json({ ticket });
  } catch (err) {
    console.error('Erreur getTicketById :', err);
    return res.status(500).json({ message: 'Erreur serveur.' });
  }
}

async function createTicket(req, res) {
  try {
    const { title, description, category, priority } = req.body;

    if (!title || !description || !ALLOWED_CATEGORIES.includes(category)) {
      return res.status(400).json({
        message: 'Titre, description et catégorie valide (Matériel, Logiciel, Réseau) requis.',
      });
    }

    const chosenPriority = ALLOWED_PRIORITIES.includes(priority) ? priority : 'MOYENNE';

    const result = await pool.query(
      `INSERT INTO tickets (title, description, category, priority, status, user_id)
       VALUES ($1, $2, $3, $4, 'OUVERT', $5)
       RETURNING *`,
      [title.trim(), description.trim(), category, chosenPriority, req.user.id]
    );

    return res.status(201).json({ ticket: result.rows[0] });
  } catch (err) {
    console.error('Erreur createTicket :', err);
    return res.status(500).json({ message: 'Erreur lors de la création du ticket.' });
  }
}

async function updateTicket(req, res) {
  try {
    const ticketId = Number(req.params.id);
    if (!Number.isInteger(ticketId)) {
      return res.status(400).json({ message: 'ID de ticket invalide.' });
    }

    const currentRes = await pool.query('SELECT * FROM tickets WHERE id = $1', [ticketId]);
    if (currentRes.rows.length === 0) {
      return res.status(404).json({ message: 'Ticket introuvable.' });
    }

    const current = currentRes.rows[0];
    const isAdmin = req.user.role === 'ADMIN';
    const isOwner = current.user_id === req.user.id;

    if (!isAdmin && !isOwner) {
      return res.status(403).json({ message: 'Modification non autorisée.' });
    }

    const title = req.body.title ? req.body.title.trim() : current.title;
    const description = req.body.description ? req.body.description.trim() : current.description;
    const category =
      req.body.category && ALLOWED_CATEGORIES.includes(req.body.category)
        ? req.body.category
        : current.category;
    const priority =
      req.body.priority && ALLOWED_PRIORITIES.includes(req.body.priority)
        ? req.body.priority
        : current.priority;

    // Seul un ADMIN peut changer le statut ou l'assignation
    const status =
      isAdmin && req.body.status && ALLOWED_STATUSES.includes(req.body.status)
        ? req.body.status
        : current.status;
    const assignedTo =
      isAdmin && req.body.assigned_to !== undefined ? req.body.assigned_to : current.assigned_to;

    const updated = await pool.query(
      `UPDATE tickets
       SET title = $1,
           description = $2,
           category = $3,
           priority = $4,
           status = $5,
           assigned_to = $6,
           updated_at = CURRENT_TIMESTAMP
       WHERE id = $7
       RETURNING *`,
      [title, description, category, priority, status, assignedTo, ticketId]
    );

    return res.json({ ticket: updated.rows[0] });
  } catch (err) {
    console.error('Erreur updateTicket :', err);
    return res.status(500).json({ message: 'Erreur lors de la mise à jour.' });
  }
}

async function deleteTicket(req, res) {
  try {
    const ticketId = Number(req.params.id);
    if (!Number.isInteger(ticketId)) {
      return res.status(400).json({ message: 'ID de ticket invalide.' });
    }

    const currentRes = await pool.query('SELECT user_id FROM tickets WHERE id = $1', [ticketId]);
    if (currentRes.rows.length === 0) {
      return res.status(404).json({ message: 'Ticket introuvable.' });
    }

    const isAdmin = req.user.role === 'ADMIN';
    const isOwner = currentRes.rows[0].user_id === req.user.id;
    if (!isAdmin && !isOwner) {
      return res.status(403).json({ message: 'Suppression non autorisée.' });
    }

    await pool.query('DELETE FROM tickets WHERE id = $1', [ticketId]);
    return res.json({ message: 'Ticket supprimé.' });
  } catch (err) {
    console.error('Erreur deleteTicket :', err);
    return res.status(500).json({ message: 'Erreur lors de la suppression.' });
  }
}

module.exports = {
  listTickets,
  getTicketById,
  createTicket,
  updateTicket,
  deleteTicket,
};