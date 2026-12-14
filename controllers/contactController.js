// Handler functions for the contact form.
const fs = require('fs');
const path = require('path');
const { renderPage, escapeHtml } = require('./renderPage');

const viewsDir = path.join(__dirname, '..', 'views');
const messagesFile = path.join(__dirname, '..', 'data', 'messages.json');

// GET /contact -> page with the HTML form
function getContactForm(req, res) {
  res.sendFile(path.join(viewsDir, 'contact.html'));
}

// Reads all saved messages. If the file is missing or broken, starts with [].
function readMessages() {
  try {
    const data = fs.readFileSync(messagesFile, 'utf-8');
    const messages = JSON.parse(data);
    return Array.isArray(messages) ? messages : [];
  } catch (err) {
    return [];
  }
}

// POST /contact -> validates form data from req.body and saves it
function submitContact(req, res) {
  const name = (req.body.name || '').trim();
  const email = (req.body.email || '').trim();
  const message = (req.body.message || '').trim();

  // Server-side validation: all fields are required
  const missing = [];
  if (!name) missing.push('name');
  if (!email) missing.push('email');
  if (!message) missing.push('message');

  if (missing.length > 0) {
    return res
      .status(400)
      .send(renderPage('Bad Request', `    <h1>400: Bad Request</h1>
    <p>Missing required fields: <strong>${missing.join(', ')}</strong></p>
    <p><a href="/contact">Back to the form</a></p>`));
  }

  // Read old messages, add the new one, write everything back
  // (so earlier messages are not lost)
  const messages = readMessages();
  messages.push({
    id: messages.length + 1,
    name,
    email,
    message,
    createdAt: new Date().toISOString(),
  });

  try {
    fs.writeFileSync(messagesFile, JSON.stringify(messages, null, 2));
  } catch (err) {
    console.error('Write error:', err.message);
    return res.status(500).send(renderPage('Server Error', '    <h1>500: Internal Server Error</h1>\n    <p>Could not save your message.</p>'));
  }

  res.send(renderPage('Thank you', `    <h1>Thank you, ${escapeHtml(name)}!</h1>
    <p>Your message has been received. We will reply to <strong>${escapeHtml(email)}</strong>.</p>
    <p><a href="/">Back to Home</a></p>`));
}

module.exports = { getContactForm, submitContact };
