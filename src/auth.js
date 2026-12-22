const { users } = require('./data');

// Authentication only: identifies who is calling.
// It does NOT decide what that user is allowed to read.
function requireAuth(req, res, next) {
  const header = req.get('authorization') || '';
  const token = header.startsWith('Bearer ') ? header.slice(7) : null;
  const user = users.find((u) => u.token === token);

  if (!user) {
    return res.status(401).json({ error: 'Unauthorized' });
  }

  req.user = user;
  next();
}

module.exports = { requireAuth };
