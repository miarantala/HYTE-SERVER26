import express from 'express';
import { deleteItemById, getItemById, getItems, postNewItem, putItemById } from './items.js';
import { deleteUserById, getUserById, getUsers, postLogin, postNewUser, putUserById } from './users.js';
const hostname = '127.0.0.1';
const app = express();
const port = 3000;


// Middleware to parse JSON bodies and add request object
app.use(express.json());

// Serve static files from the 'public' directory(front-end)
app.use(express.static('public'));


// API route to test the server
app.get('/api', (req, res) => {
  res.send('Dummy API is running');
});


// EDPOINTS for 'items' resource
// GET all items route
app.get('/api/items', getItems);

// GET items based on id route
app.get('/api/items/:id', getItemById);

// PUT (update) route for items
app.put('/api/items/:id', putItemById);

// DELETE route for items
app.delete('/api/items/:id', deleteItemById)

// POST route for a new item
app.post('/api/items', postNewItem);


// Endpoint for 'users' resource
// GET all users route
app.get('/api/users', getUsers);

// POST new user
app.post('/api/users', postNewUser);

// POST user login
app.post('/api/users/login', postLogin);

// GET user by id
app.get('/api/users/:id', getUserById);

// PUT user by id
app.put('/api/users/:id', putUserById);

// DELETE user by id
app.delete('/api/users/:id', deleteUserById);

app.listen(port, hostname, () => {
  console.log(`Server running at http://${hostname}:${port}/`);
});
