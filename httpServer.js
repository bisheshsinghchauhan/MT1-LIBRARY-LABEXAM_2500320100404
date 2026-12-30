// Part A: Library server using only Node's built-in modules
import http from 'node:http';
import { readFile } from 'node:fs/promises';

const PORT = 3000;
const INDEX_FILE = new URL('./public/index.html', import.meta.url);

const books = [
  { id: 1, title: 'Eloquent JavaScript', author: 'Marijn Haverbeke', status: 'Available' },
  { id: 2, title: 'Clean Code', author: 'Robert C. Martin', status: 'Issued' },
  { id: 3, title: 'The Pragmatic Programmer', author: 'Andrew Hunt', status: 'Available' }
];

// Send a response with the correct Content-Type
const send = (res, statusCode, contentType, body) => {
  res.writeHead(statusCode, { 'Content-Type': `${contentType}; charset=utf-8` });
  res.end(body);
};

const sendJson = (res, statusCode, data) =>
  send(res, statusCode, 'application/json', JSON.stringify(data, null, 2));

// Collect the request body chunk by chunk
const readBody = (req) =>
  new Promise((resolve, reject) => {
    let body = '';
    req.setEncoding('utf8');
    req.on('data', (chunk) => (body += chunk));
    req.on('end', () => resolve(body));
    req.on('error', reject);
  });

const isText = (value) => typeof value === 'string' && value.trim() !== '';

const addBook = async (req, res) => {
  if (!req.headers['content-type']?.includes('application/json')) {
    return sendJson(res, 415, { message: 'Content-Type must be application/json' });
  }

  let data;
  try {
    data = JSON.parse(await readBody(req));
  } catch {
    return sendJson(res, 400, { message: 'Invalid JSON body' });
  }

  const { id, title, author, status } = data ?? {};

  if (!Number.isInteger(id) || id <= 0 || ![title, author, status].every(isText)) {
    return sendJson(res, 400, {
      message: 'id (positive integer), title, author and status are required'
    });
  }

  if (books.some((book) => book.id === id)) {
    return sendJson(res, 409, { message: `A book with id ${id} already exists` });
  }

  const newBook = { id, title, author, status };
  books.push(newBook);
  return sendJson(res, 201, { message: 'Book added successfully', book: newBook });
};

const serveHomePage = async (res) => {
  try {
    const html = await readFile(INDEX_FILE);
    send(res, 200, 'text/html', html);
  } catch (error) {
    console.error('File reading error:', error.message);
    send(res, 500, 'text/plain', '500 - Unable to read the home page');
  }
};

const server = http.createServer(async (req, res) => {
  const path = req.url.split('?')[0];
  const { method } = req;

  try {
    if (method === 'GET' && path === '/') {
      return send(res, 200, 'text/html', '<h1>Welcome to the Library Book Management System</h1>');
    }
    if (method === 'GET' && path === '/books') {
      return sendJson(res, 200, books);
    }
    if (method === 'GET' && path === '/about') {
      return sendJson(res, 200, {
        application: 'Library Book Management',
        version: '1.0.0',
        description: 'Manages library books using the Node.js HTTP module'
      });
    }
    if (method === 'GET' && path === '/home') {
      return await serveHomePage(res);
    }
    if (method === 'POST' && path === '/add-book') {
      return await addBook(req, res);
    }
    return sendJson(res, 404, { message: `Route not found: ${method} ${path}` });
  } catch (error) {
    console.error(error);
    return sendJson(res, 500, { message: 'Internal server error' });
  }
});

server.listen(PORT, () => {
  console.log(`HTTP server running at http://localhost:${PORT}`);
});
