// Handler functions for pages.
const path = require('path');
const { renderPage, escapeHtml } = require('./renderPage');

const viewsDir = path.join(__dirname, '..', 'views');

// GET /
function getHome(req, res) {
  res.sendFile(path.join(viewsDir, 'index.html'));
}

// GET /about
function getAbout(req, res) {
  res.sendFile(path.join(viewsDir, 'about.html'));
}

// GET /search?q=...  -> reads the query parameter from req.query
function search(req, res) {
  const q = req.query.q;

  if (!q || q.trim() === '') {
    return res
      .status(400)
      .send(renderPage('Bad Request', '    <h1>400: Bad Request</h1>\n    <p>Query parameter <code>q</code> is required. Example: <a href="/search?q=almaty">/search?q=almaty</a></p>'));
  }

  res.send(renderPage('Search', `    <h1>Search</h1>
    <p>You searched for trails: <strong>${escapeHtml(q)}</strong></p>
    <p>The real search in the trail database will be added in the next assignments.</p>`));
}

// GET /item/:id  -> reads the route parameter from req.params
function getItem(req, res) {
  const id = req.params.id;

  res.send(renderPage(`Trail ${escapeHtml(id)}`, `    <h1>Trail #${escapeHtml(id)}</h1>
    <p>Route parameter <code>id</code> = <strong>${escapeHtml(id)}</strong></p>
    <p>Trail details will be loaded from the database in the next assignments.</p>`));
}

module.exports = { getHome, getAbout, search, getItem };
