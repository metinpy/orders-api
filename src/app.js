const express = require('express');
const ordersRouter = require('./routes/orders');
const invoicesRouter = require('./routes/invoices');
const shipmentsRouter = require('./routes/shipments');

const app = express();
app.use(express.json());

app.use('/orders', ordersRouter);
app.use('/invoices', invoicesRouter);
app.use('/shipments', shipmentsRouter);

module.exports = app;
