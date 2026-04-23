// Import the Express module
const express = require('express');
const app = express();
const port = 3000;

// Middleware to parse JSON request body
app.use(express.json());

// In-memory "database" - use let so we can modify it
let users = [
  { id: 1, name: 'Ayushmaan', email: 'ayush@test.com' },
  { id: 2, name: 'Rahul', email: 'rahul@test.com' }
];
let nextId = 3; // For creating new users

// GET - Return list of all users
app.get('/users', (req, res) => {
  res.status(200).json(users);
});

// POST - Create a new user
app.post('/users', (req, res) => {
  const newUser = {
    id: nextId++,
    name: req.body.name,
    email: req.body.email
  };
  users.push(newUser);
  res.status(201).json({ message: 'User created', user: newUser });
});

// PUT - Update user by ID
app.put('/users/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const userIndex = users.findIndex(u => u.id === id);

  if (userIndex === -1) {
    return res.status(404).json({ message: 'User not found' });
  }

  // Update only fields that are provided
  users[userIndex].name = req.body.name || users[userIndex].name;
  users[userIndex].email = req.body.email || users[userIndex].email;

  res.status(200).json({
    message: `User with ID ${id} updated`,
    user: users[userIndex]
  });
});

// DELETE - Delete user by ID
app.delete('/users/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const userExists = users.some(u => u.id === id);

  if (!userExists) {
    return res.status(404).json({ message: 'User not found' });
  }

  users = users.filter(u => u.id!== id);
  res.status(200).json({ message: `User with ID ${id} deleted` });
});

// Start the server
app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});