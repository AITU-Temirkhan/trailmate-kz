# TrailMate KZ

TrailMate KZ is a web platform for finding hiking trails in Kazakhstan and joining group hikes.
Users will be able to browse trails by region and difficulty, create group hikes and join hikes created by others.

This repository is the final project for **Web Technologies 2 (Back End)**.
- Assignment 1: server with built-in Node.js modules (`http`, `fs`, `path`).
- **Assignment 2 (current): the project is rewritten with Express** using routes, controllers and middleware (MVC-style structure).

## Author
- Temirkhan Sagat, group IT-2510 (individual project)

## Requirements
- Node.js (LTS)
- Express 5 (installed with `npm install`)

## Install and run
```bash
git clone https://github.com/AITU-Temirkhan/trailmate-kz.git
cd trailmate-kz
npm install        # installs express into node_modules
npm start          # runs: node app.js
npm run dev        # runs: node --watch app.js (restart on changes)
```
Open http://localhost:3000 in the browser.

## Project structure
```
trailmate-kz/
├── public/style.css              static files (served by express.static)
├── views/                        HTML pages
│   ├── index.html
│   ├── about.html
│   ├── contact.html              includes the contact form
│   └── 404.html
├── routes/
│   ├── pageRoutes.js             GET /, /about, /search, /item/:id
│   └── contactRoutes.js          GET and POST /contact
├── controllers/
│   ├── pageController.js         handlers for pages, search and item
│   ├── contactController.js      form handling, validation, saving to JSON
│   └── renderPage.js             helper: HTML template + escaping user input
├── middleware/logger.js          custom logger (method + URL)
├── data/messages.json            saved contact messages
├── app.js                        app setup: middleware, routes, 404
├── package.json
└── README.md
```

`app.js` only sets up the application. Route definitions are in `routes/`, handler functions are in `controllers/`.

## Middleware
| Middleware | Purpose |
|---|---|
| `logger` (custom, `middleware/logger.js`) | logs time, HTTP method and URL of every request |
| `express.static('public')` | serves `style.css` and other static files |
| `express.urlencoded({ extended: true })` | parses form data into `req.body` |
| 404 handler (`app.use` at the end) | returns `views/404.html` with status 404 for unknown routes |

## Routes
| Method | Path | Description | Status |
|---|---|---|---|
| GET | `/` | Home page | 200 |
| GET | `/about` | About the project and the author | 200 |
| GET | `/contact` | Contact info and HTML form (name, email, message) | 200 |
| POST | `/contact` | Handles the form: validates fields, saves message to `data/messages.json` | 200 / 400 |
| GET | `/search?q=almaty` | Shows the value of query parameter `q` (`req.query.q`) | 200 / 400 if `q` is missing |
| GET | `/item/:id` | Shows the value of route parameter `id` (`req.params.id`), e.g. `/item/5` | 200 |
| any | other paths | 404 page | 404 |

### Validation
- `POST /contact` with an empty `name`, `email` or `message` → **400 Bad Request**, the message is not saved.
- `GET /search` without `q` (or with empty `q`) → **400 Bad Request**.
- Valid messages are appended to `data/messages.json`: the file is read, the new message is added to the array, and the whole array is written back, so earlier messages are not lost.
- User input is escaped before it is inserted into HTML (protection against XSS).

### Testing with Postman
`POST http://localhost:3000/contact`, Body → `x-www-form-urlencoded`, keys `name`, `email`, `message`.

## Contributions
Temirkhan Sagat: the whole project (Express setup, routes, controllers, middleware, form handling, views, documentation).

## Planned features
- Trail catalog with filters (region, difficulty, distance)
- Group hikes: create and join
- Registration, login with JWT, roles (hiker, guide, admin)
- Reviews and ratings for trails
- Weather forecast from an external API
- Documented REST API with a database

## Use of AI tools
Claude (Anthropic) was used to help generate the server code, the page content and this README, and to explain Express routing, middleware and form handling.
All code was reviewed, tested and is fully understood by the author.
