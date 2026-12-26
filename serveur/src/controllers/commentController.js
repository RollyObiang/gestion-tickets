const pool = require('../config/db');

async function canAccessTicket(ticketId, user) {
  const res = await pool.query('SELECT user_id FROM tickets WHERE id = $1', [ticketId]);
  if (res.rows.length === 0) return { exists: false, allowed: false };
  const allowed = user.role === 'ADMIN' || res.rows[0].user_id === user.id;
  return { exists: true, allowed };
}

async function listComments(req, res) {
  try {
    const ticketId = Number(req.params.id);
    if (!Number.isInteger(ticketId)) {
      return res.status(400).json({ message: 'ID de ticket invalide.' });
    }

    const access = await canAccessTicket(ticketId, req.user);
    if (!access.exists) return res.status(404).json({ message: 'Ticket introuvable.' });
    if (!access.allowed) return res.status(403).json({ message: 'Accès interdit.' });

    const result = await pool.query(
      `SELECT c.*, u.full_name AS author_name, u.role AS author_role
       FROM comments c
       JOIN users u ON u.id = c.user_id
       WHERE c.ticket_id = $1
       ORDER BY c.created_at ASC`,
      [ticketId]
    );

    return res.json({ comments: result.rows });
  } catch (err) {
    console.error('Erreur listComments :', err);
    return res.status(500).json({ message: 'Erreur lors du chargement des commentaires.' });
  }
}

async function addComment(req, res) {
  try {
    const ticketId = Number(req.params.id);
    const { content } = req.body;

    if (!Number.isInteger(ticketId)) {
      return res.status(400).json({ message: 'ID de ticket invalide.' });
    }
    if (!content || !content.trim()) {
      return res.status(400).json({ message: 'Le commentaire ne peut pas être vide.' });
    }

    const access = await canAccessTicket(ticketId, req.user);
    if (!access.exists) return res.status(404).json({ message: 'Ticket introuvable.' });
    if (!access.allowed) return res.status(403).json({ message: 'Accès interdit.' });

    const result = await pool.query(
      `INSERT INTO comments (content, ticket_id, user_id)
       VALUES ($1, $2, $3)
       RETURNING *`,
      [content.trim(), ticketId, req.user.id]
    );

    return res.status(201).json({ comment: result.rows[0] });
  } catch (err) {
    console.error('Erreur addComment :', err);
    return res.status(500).json({ message: 'Erreur lors de l’ajout du commentaire.' });
  }
}

module.exports = { listComments, addComment };