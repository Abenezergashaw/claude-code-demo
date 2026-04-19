const express = require('express');

const router = express.Router();

const users = [
  { id: 1, name: 'Alice', email: 'alice@example.com' },
  { id: 2, name: 'Bob', email: 'bob@example.com' },
];

let nextId = 3;

router.get('/', (req, res) => {
  res.json({ users });
});

router.get('/:id', (req, res, next) => {
  const user = users.find((u) => u.id === parseInt(req.params.id));
  if (!user) {
    const err = new Error('User not found');
    err.status = 404;
    return next(err);
  }
  res.json({ user });
});

router.post('/', (req, res, next) => {
  const { name, email } = req.body;
  if (!name || !email) {
    const err = new Error('name and email are required');
    err.status = 400;
    return next(err);
  }
  const user = { id: nextId++, name, email };
  users.push(user);
  res.status(201).json({ user });
});

module.exports = router;
