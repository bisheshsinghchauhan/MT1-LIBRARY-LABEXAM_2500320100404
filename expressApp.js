// Part B: Library REST API using Express.js
import express from 'express';

const app = express();
const PORT = 4000;
const FIELDS = ['title', 'author', 'status', 'category'];

app.use(express.json());

let books = [
  { id: 1, title: 'Eloquent JavaScript', author: 'Marijn Haverbeke', status: 'Available', category: 'Programming' },
  { id: 2, title: 'Clean Code', author: 'Robert C. Martin', status: 'Issued', category: 'Programming' },
  { id: 3, title: 'Wings of Fire', author: 'A. P. J. Abdul Kalam', status: 'Available', category: 'Autobiography' }
];

const isText = (value) => typeof value === 'string' && value.trim() !== '';
const isValidId = (value) => Number.isInteger(value) && value > 0;

// Runs for every route that has :id
app.param('id', (req, res, next, value) => {
  const id = Number(value);
  if (!isValidId(id)) {
    return res.status(400).json({ message: 'Book id must be a positive integer' });
  }
  req.bookIndex = books.findIndex((book) => book.id === id);
  if (req.bookIndex === -1) {
    return res.status(404).json({ message: 'Book not found' });
  }
  next();
});

// Retrieve all books
app.get('/books', (req, res) => {
  res.json(books);
});

// Retrieve one book
app.get('/books/:id', (req, res) => {
  res.json(books[req.bookIndex]);
});

// Add a book
app.post('/books', (req, res) => {
  const body = req.body ?? {};
  const missing = FIELDS.filter((field) => !isText(body[field]));

  if (missing.length > 0) {
    return res.status(400).json({ message: `Missing or invalid fields: ${missing.join(', ')}` });
  }

  // Use the given id, or generate the next one
  const id = body.id ?? Math.max(0, ...books.map((book) => book.id)) + 1;

  if (!isValidId(id)) {
    return res.status(400).json({ message: 'id must be a positive integer' });
  }
  if (books.some((book) => book.id === id)) {
    return res.status(409).json({ message: `A book with id ${id} already exists` });
  }

  const { title, author, status, category } = body;
  const newBook = { id, title, author, status, category };
  books.push(newBook);
  res.status(201).json({ message: 'Book added successfully', book: newBook });
});

// Update a book (send one or more fields)
app.put('/books/:id', (req, res) => {
  const body = req.body ?? {};
  const provided = FIELDS.filter((field) => body[field] !== undefined);

  if (provided.length === 0 || !provided.every((field) => isText(body[field]))) {
    return res.status(400).json({ message: 'Send valid title, author, status or category values' });
  }

  provided.forEach((field) => {
    books[req.bookIndex][field] = body[field];
  });
  res.json({ message: 'Book updated successfully', book: books[req.bookIndex] });
});

// Delete a book
app.delete('/books/:id', (req, res) => {
  const [deletedBook] = books.splice(req.bookIndex, 1);
  res.json({ message: 'Book deleted successfully', book: deletedBook });
});

// Invalid routes
app.use((req, res) => {
  res.status(404).json({ message: `Route not found: ${req.method} ${req.path}` });
});

// Invalid JSON and other errors
app.use((error, req, res, next) => {
  const status = error.status || 500;
  const message = error.type === 'entity.parse.failed' ? 'Invalid JSON body' : 'Request could not be processed';
  res.status(status).json({ message });
});

app.listen(PORT, (error) => {
  if (error) throw error;
  console.log(`Express server running at http://localhost:${PORT}`);
});
