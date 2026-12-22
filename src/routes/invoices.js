const express = require('express');
const { requireAuth } = require('../auth');
const { invoices } = require('../data');

const router = express.Router();

router.get('/:id', requireAuth, (req, res) => {
  const invoice = invoices.find((i) => i.id === req.params.id);

  if (!invoice) {
    return res.status(404).json({ error: 'Invoice not found' });
  }

  res.json(invoice);
});

module.exports = router;
