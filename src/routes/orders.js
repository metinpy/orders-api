const express = require('express');
const { requireAuth } = require('../auth');
const { orders } = require('../data');

const router = express.Router();

router.get('/:id', requireAuth, (req, res) => {
  const order = orders.find((o) => o.id === req.params.id);

  if (!order) {
    return res.status(404).json({ error: 'Order not found' });
  }

  if (order.ownerId !== req.user.id) {
    return res.status(403).json({ error: 'Forbidden' });
  }

  res.json(order);
});

module.exports = router;
