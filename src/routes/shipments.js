const express = require('express');
const { requireAuth } = require('../auth');
const { shipments } = require('../data');

const router = express.Router();

router.get('/:id', requireAuth, (req, res) => {
  const shipment = shipments.find((s) => s.id === req.params.id);

  if (!shipment) {
    return res.status(404).json({ error: 'Shipment not found' });
  }

  res.json(shipment);
});

module.exports = router;
