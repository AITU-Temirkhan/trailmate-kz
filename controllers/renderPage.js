// Helper that builds a simple HTML page with the shared navigation and CSS.
// Used for dynamic responses (search, item, form result, errors).
function renderPage(title, body) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${title} | TrailMate KZ</title>
  <link rel="stylesheet" href="/style.css">
</head>
<body>
  <header>
    <a class="logo" href="/">⛰ TrailMate KZ</a>
    <nav>
      <a href="/">Home</a>
      <a href="/about">About</a>
      <a href="/contact">Contact</a>
    </nav>
  </header>
  <main>
${body}
  </main>
  <footer>
    <p>TrailMate KZ · Web Technologies 2 (Back End) · Astana IT University, 2026</p>
  </footer>
</body>
</html>`;
}

// Escapes user input before putting it into HTML (protection against XSS).
function escapeHtml(text) {
  return String(text)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

module.exports = { renderPage, escapeHtml };
