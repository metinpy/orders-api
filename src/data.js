// In-memory data store.
const users = [
  { id: 'u1', name: 'Alice', token: 'token-alice' },
  { id: 'u2', name: 'Bob', token: 'token-bob' },
];

const orders = [
  { id: 'o1', ownerId: 'u1', item: 'Mechanical keyboard', total: 149.9 },
  { id: 'o2', ownerId: 'u2', item: 'USB-C dock', total: 89.0 },
];

const invoices = [
  { id: 'i1', ownerId: 'u1', orderId: 'o1', amount: 149.9, taxId: 'TR-1111111111' },
  { id: 'i2', ownerId: 'u2', orderId: 'o2', amount: 89.0, taxId: 'TR-2222222222' },
];

const shipments = [
  { id: 's1', ownerId: 'u1', orderId: 'o1', address: 'Kadikoy, Istanbul', status: 'in_transit' },
  { id: 's2', ownerId: 'u2', orderId: 'o2', address: 'Cankaya, Ankara', status: 'delivered' },
];

module.exports = { users, orders, invoices, shipments };
