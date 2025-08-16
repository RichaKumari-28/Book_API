const fs = require('fs').promises;
const path = require('path');

const filePath = path.join(__dirname, '../data/books.json');

// Read the books file
async function readBooks() {
  const data = await fs.readFile(filePath, 'utf8');
  return JSON.parse(data);
}

// Write to the books file
async function writeBooks(books) {
  await fs.writeFile(filePath, JSON.stringify(books, null, 2));
}

// Get all books
async function getAllBooks() {
  return await readBooks();
}

// Add a new book
async function addBook(book) {
  const books = await readBooks();
  books.push(book);
  await writeBooks(books);
}

// Update a book by ID (string-safe comparison)
async function updateBook(id, updatedBook) {
  const books = await readBooks();
  const index = books.findIndex(b => String(b.id).trim() === String(id).trim());
  if (index === -1) return false;
  books[index] = { ...books[index], ...updatedBook };
  await writeBooks(books);
  return true;
}

// Delete a book by ID (string-safe comparison)
async function deleteBook(id) {
  const books = await readBooks();
  const filtered = books.filter(b => String(b.id).trim() !== String(id).trim());
  if (filtered.length === books.length) return false;
  await writeBooks(filtered);
  return true;
}

module.exports = { getAllBooks, addBook, updateBook, deleteBook };