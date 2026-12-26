const express = require('express');
const router = express.Router();
const {
  listTickets,
  getTicketById,
  createTicket,
  updateTicket,
  deleteTicket,
} = require('../controllers/ticketController');
const { listComments, addComment } = require('../controllers/commentController');
const { authenticateToken } = require('../middlewares/authMiddleware');

router.use(authenticateToken);

router.get('/', listTickets);
router.get('/:id', getTicketById);
router.post('/', createTicket);
router.put('/:id', updateTicket);
router.delete('/:id', deleteTicket);

router.get('/:id/comments', listComments);
router.post('/:id/comments', addComment);

module.exports = router;