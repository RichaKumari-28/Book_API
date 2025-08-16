const express = require('express');
const { v4: uuidv4 } = require('uuid');
const bookService = require('./services/bookService');
const bookEvents = require('./services/logger');

const app = express();
const port = 3000;

app.use(express.json());

// Root route
app.get('/', (req, res) => {
  res.json({ message: "Welcome to Book Management API" });
});

// GET all books
app.get('/books', async (req, res) => {
  const books = await bookService.getAllBooks();
  res.json(books);
});

// GET book by ID (string-safe comparison)
app.get('/books/:id', async (req, res) => {
  const id = String(req.params.id).trim();
  const books = await bookService.getAllBooks();
  const book = books.find(b => String(b.id).trim() === id);
  if (book) {
    res.json(book);
  } else {
    res.status(404).json({ error: 'Book not found' });
  }
});

// POST add new book
app.post('/books', async (req, res) => {
  const { title, author } = req.body;
  if (!title || !author) {
    return res.status(400).json({ error: 'Title and author are required' });
  }
  const newBook = { id: uuidv4(), title, author };
  await bookService.addBook(newBook);
  bookEvents.emit('bookAdded');
  res.status(201).json(newBook);
});

// PUT update book
app.put('/books/:id', async (req, res) => {
  const id = String(req.params.id).trim();
  console.log("ID received in PUT request:", id); // Debug log
  const updated = await bookService.updateBook(id, req.body);
  if (updated) {
    bookEvents.emit('bookUpdated');
    res.json({ message: 'Book updated' });
  } else {
    res.status(404).json({ error: 'Book not found' });
  }
});

// DELETE book
app.delete('/books/:id', async (req, res) => {
  const id = String(req.params.id).trim();
  const deleted = await bookService.deleteBook(id);
  if (deleted) {
    bookEvents.emit('bookDeleted');
    res.json({ message: 'Book deleted' });
  } else {
    res.status(404).json({ error: 'Book not found' });
  }
});

// Start server
app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});