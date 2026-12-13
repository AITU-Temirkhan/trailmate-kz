# TrailMate KZ

TrailMate KZ is a web platform for finding hiking trails in Kazakhstan and joining group hikes.
Users will be able to browse trails by region and difficulty, create group hikes and join hikes created by others.

This repository is the start of the final project for **Web Technologies 2 (Back End)**.
Assignment 1 implements a Node.js server using only built-in modules.

## Author
- Temirkhan Sagat, group IT-2510

## Requirements
- Node.js (LTS)
- No external dependencies: only built-in modules `http`, `fs`, `path`

## Install and run
```bash
git clone https://github.com/AITU-Temirkhan/trailmate-kz.git
cd trailmate-kz
npm start          # runs: node server.js
npm run dev        # runs: node --watch server.js (restart on changes)
```
Open http://localhost:3000 in the browser.

## Project structure
```
trailmate-kz/
├── public/style.css       shared stylesheet
├── views/                 HTML pages
│   ├── index.html
│   ├── about.html
│   ├── contact.html
│   └── 404.html
├── server.js              HTTP server and routing
├── package.json
└── README.md
```

## Routes
| Method | Path | Response |
|---|---|---|
| GET | `/` | Home page: project name, description, author, planned features (200) |
| GET | `/about` | About the project and the author (200) |
| GET | `/contact` | Author contacts: email and GitHub (200) |
| GET | `/style.css` | Shared stylesheet, `text/css` (200) |
| GET | any other path | 404 page (404) |
| POST, PUT, DELETE, ... | any path | 405 Method Not Allowed |

If a file cannot be read, the server returns **500 Internal Server Error**.
Every request is logged to the console as `METHOD URL`.

## Planned features
- Trail catalog with filters (region, difficulty, distance)
- Group hikes: create and join
- Registration, login with JWT, roles (hiker, guide, admin)
- Reviews and ratings for trails
- Weather forecast from an external API
- Documented REST API with MongoDB

## Use of AI tools
Claude (Anthropic) was used to help generate the page content and the server code, and to explain how the `http`, `fs` and `path` modules work.
All code was reviewed, tested and is fully understood by the author.
