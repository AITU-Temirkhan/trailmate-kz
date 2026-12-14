// Assignment 2: TrailMate KZ rewritten with Express.
// app.js only sets up the app: middleware, routes, 404, start.
const express = require('express');
const path = require('path');

const logger = require('./middleware/logger');
const pageRoutes = require('./routes/pageRoutes');
const contactRoutes = require('./routes/contactRoutes');

const app = express();
const PORT = 3000;

// 1. Custom middleware: logs HTTP method + URL of every request
app.use(logger);

// 2. Built-in middleware: serves files from public/ (style.css)
app.use(express.static(path.join(__dirname, 'public')));

// 3. Built-in middleware: parses form data into req.body
app.use(express.urlencoded({ extended: true }));

// 4. Routes
app.use('/', pageRoutes);
app.use('/contact', contactRoutes);

// 5. 404: runs only if no route above matched
app.use((req, res) => {
  res.status(404).sendFile(path.join(__dirname, 'views', '404.html'));
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
