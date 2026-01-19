import express from 'express';
import { deleteItemById, getItemById, getItems, postNewItem, putItemById } from './items.js';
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
// GET all items
app.get('/items', getItems);

// GET items based on id
app.get('/items/:id', getItemById);

// PUT (update) route for items
app.put('/items/:id', putItemById);

// DELETE route for items
app.delete('/items/:id', deleteItemById)

//POST route for a new item
app.post('/items', postNewItem);

app.listen(port, hostname, () => {
  console.log(`Server running at http://${hostname}:${port}/`);
});
