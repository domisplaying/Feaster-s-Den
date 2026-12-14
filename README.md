# Feaster's Den

A full-stack restaurant discovery and review web application where users can browse eateries, filter by cuisine or dining type, read ratings, create accounts, and publish or edit reviews.

**Live Demo:** [https://feasters-den.onrender.com/](https://feasters-den.onrender.com/)

> **Embedded Demo Database:** When `MYSQL_HOST` is not configured, [`db-connections.js`](db-connections.js) automatically boots an embedded **SQLite (`sql.js`)** database pre-seeded with 19 Singapore restaurants, sample reviews, and a demo account so the app runs cleanly out of the box.

## Context

Originally built for the Temasek Polytechnic Year 1 **CDEV (Coding and Development Project)** module to learn full-stack web fundamentals with Node.js, Express, REST APIs, and relational databases.

## Technologies Used

| Layer | Technologies |
| --- | --- |
| **Backend & API** | Node.js, Express.js (`express`), RESTful JSON endpoints |
| **Database** | MySQL (`mysql` via env vars) + embedded SQLite (`sql.js` WebAssembly fallback) |
| **Auth & Email** | `bcryptjs` password hashing, `jsonwebtoken`, `@sendgrid/mail` (optional via `SENDGRID_API_KEY`) |
| **Frontend** | HTML5, CSS3, Vanilla JavaScript (`XMLHttpRequest`), Bootstrap |
| **Deployment & Hosting** | Render (Free-tier Node Web Service via [`render.yaml`](render.yaml) Blueprint) |

## How It Works

### 1. Database Abstraction & Seeding (`db-connections.js`)
- Checks for `process.env.MYSQL_HOST` at startup; if present, connects to external MySQL using `MYSQL_HOST`, `MYSQL_PORT`, `MYSQL_USER`, `MYSQL_PASSWORD`, and `MYSQL_DATABASE`.
- Otherwise initializes an in-memory `sql.js` SQLite instance, creates the `restaurant`, `user_info`, `review`, and `favourites` tables, and seeds 19 restaurants matching the local image gallery in `public/images/restaurants/`.
- Exposes a MySQL-compatible `query(sql, params, callback)` interface so the model classes (`RestaurantsDB`, `ReviewsDB`, `UserInfosDB`, `FavouritesDB`) execute identically against both engines.

### 2. MVC Backend Routes (`server.js`, `controllers/`, `models/`)
- **Restaurants:** `GET /restaurants`, `GET /cuisines/:id`, and `GET /type/:id` serve restaurant listings and category filters.
- **Reviews:** `GET /reviews`, `POST /reviews`, `PUT /reviews/:id`, and `DELETE /reviews/:id` manage user ratings and review comments joined with user profile pictures.
- **Users & Auth:** `POST /userInfos`, `POST /login`, `POST /userInfos/:id`, `PUT /userInfos/:id`, `DELETE /userInfos/:id`, `POST /check`, `POST /email`, and `PUT /reset/:id` hash passwords with `bcryptjs` and handle profile & password reset flows.

### 3. Interactive Frontend (`public/`)
- `public/index.html` dynamically loads modular modal HTML fragments (`login-modal.html`, `register-modal.html`, `restaurants-modal.html`, `newReview-modal.html`, `updateReview-modal.html`, `sorting.html`).
- Frontend scripts (`public/js/*.js`) use relative same-origin API paths (`/restaurants`, `/reviews`, `/login`, etc.) and `sessionStorage` to track login state and active cuisine/type filters.

## Demo Credentials

- **Username:** `demo`
- **Password:** `demo123`

## Deployment on Render

This project is configured for **Render** via [`render.yaml`](render.yaml):

- **Runtime:** `node` (Render Free Web Service)
- **Build Command:** `npm install`
- **Start Command:** `npm start` (`node server.js`, binding to `0.0.0.0:$PORT`)

Want to deploy your own copy? Use Render's Blueprint deploy link:  
[Deploy to Render](https://render.com/deploy?repo=https://github.com/domisplaying/Feaster-s-Den)

## Project Structure

```text
Feaster-s-Den/
├── server.js                  # Express app, static hosting & API route registration
├── db-connections.js          # MySQL env adapter + seeded sql.js demo fallback
├── controllers/               # Request handlers (restaurant, review, userInfo, favourite)
├── models/                    # Data models and SQL query classes
├── public/                    # Static HTML pages, modals, CSS, JS, and restaurant photos
├── package.json
└── render.yaml                # Render Blueprint deployment configuration
```

## Running Locally

1. Clone the repository:
   ```bash
   git clone https://github.com/domisplaying/Feaster-s-Den.git
   cd Feaster-s-Den
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the server (uses embedded `sql.js` demo database automatically):
   ```bash
   npm start
   ```

4. Open [http://127.0.0.1:8080/](http://127.0.0.1:8080/) in your browser and sign in with `demo` / `demo123` (or register a new account).
