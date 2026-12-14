// Custom middleware: logs the HTTP method and URL of every request.
// next() passes control to the next middleware or route.
function logger(req, res, next) {
  const time = new Date().toLocaleString();
  console.log(`[${time}] ${req.method} ${req.url}`);
  next();
}

module.exports = logger;
