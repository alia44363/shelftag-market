# ShelfTag Market

A small supermarket catalogue built with the MERN stack for the *Web Applications Programming and Engineering* semester project.

Shoppers browse products as **yellow shelf price labels**, grouped into **aisles** (categories). Search, aisle filter and sort all work together. Registered users can add products, and only the user who added a product can edit or delete it.

> Arabic step-by-step guide (code explanation, deployment, demo questions): [GUIDE-AR.md](GUIDE-AR.md)

---

## Steps in priority order

### Priority 1 — needed to submit (deadline: Wednesday, December 23, 2026, 11:59 PM)

| # | Step | Details |
| --- | --- | --- |
| 1 | Run it on your computer and check it works | [Run it on your computer](#run-it-on-your-computer) |
| 2 | Push the project to a **public** GitHub repository. Every member commits real work from **their own** account | [What goes to GitHub](#what-goes-to-github) |
| 3 | Create a free MongoDB Atlas database | [Deployment](#deployment-render--mongodb-atlas) |
| 4 | Deploy the API on Render (Web Service) | [Deployment](#deployment-render--mongodb-atlas) |
| 5 | Add the starter products: `npm run seed` | [Deployment](#deployment-render--mongodb-atlas) |
| 6 | Deploy the site on Render (Static Site), then set `CLIENT_URL` on the API | [Deployment](#deployment-render--mongodb-atlas) |
| 7 | Fill in: team names (`client/src/pages/AboutPage.jsx`), [Deployed URLs](#deployed-urls), [Contributions](#contributions), the team part of `AI-USE.md`, and `submission-links.txt` | — |
| 8 | On GitHub: **Code → Download ZIP** (no `node_modules`, no `.env`). Submit the ZIP + `submission-links.txt` on Moodle | — |

### Priority 2 — before the demo / code review

| # | Step |
| --- | --- |
| 9 | Every member reads [GUIDE-AR.md](GUIDE-AR.md) and can explain and change any part of the code (sections 9 and 10 have likely questions and small changes) |

---

## What goes to GitHub

**Uploaded:**

```
shelftag-market/
├── .gitignore
├── README.md
├── AI-USE.md
├── GUIDE-AR.md
├── client/
│   ├── .env.example        (placeholders only, no secrets)
│   ├── index.html
│   ├── package.json
│   ├── package-lock.json
│   ├── vite.config.js
│   └── src/                (all React code)
└── server/
    ├── .env.example        (placeholders only, no secrets)
    ├── package.json
    ├── package-lock.json
    └── src/                (all Express code)
```

**Never uploaded** (blocked by `.gitignore`):

| File / folder | Why |
| --- | --- |
| `.env` (in `server/` or `client/`) | Real passwords and the database connection string |
| `node_modules/` | Huge; rebuilt with `npm install` |
| `dist/` | Build output; Render builds it |
| `submission-links.txt` | Has student names and IDs; submit it on Moodle only |

**Before every commit**, run `git status` and make sure no `.env` file is listed.

---

## How secrets are protected

| Secret | Where it lives | Where it never goes |
| --- | --- | --- |
| `MONGODB_URI` (database password) | `server/.env` on your PC, **Environment** tab on Render | GitHub, the code, the React site |
| `SESSION_SECRET` | `server/.env` on your PC, **Environment** tab on Render | GitHub, the code, the React site |
| `SEED_PASSWORD` | `server/.env` on your PC | GitHub, the code |
| User passwords | Saved only as a **bcrypt hash** in MongoDB | Never saved as plain text, never sent back to the browser |

- `.env.example` files contain **placeholders only**. Copy them to `.env` and put real values there.
- `VITE_...` values are built into the public website: **never put a secret in them**.
- The session cookie only holds a random id. It is `httpOnly` (JavaScript can't read it) and `secure` in production.
- Only the owner can edit or delete a product. This is checked **on the server** inside the database query, not only by hiding buttons.
- If a secret is ever leaked: change the database user's password in Atlas, make a new `SESSION_SECRET`, and update both on Render.

---

## Features

- Products page with **search by name + aisle filter + sort** (name or price), all applied at the same time with `filter()` and `sort()`
- Register, log in, log out (bcrypt password hashing, session cookie)
- Add, edit, delete products (create needs login; edit/delete only for the owner, checked on the server)
- Loading, success, empty and error messages
- Responsive layout for desktop and mobile
- Pages: Products, Add product, Edit product, Log in, Register, About

## Technologies

| Part | Technology |
| --- | --- |
| Front end | React 19, React Router 7, Vite, plain CSS |
| Back end | Node.js, Express 5 |
| Database | MongoDB (Atlas) with Mongoose |
| Auth | express-session, connect-mongo (sessions saved in MongoDB), bcryptjs |
| Hosting | Render (Static Site + Web Service) |

## Project structure

```
shelftag-market/
├── client/                 React single-page app
│   └── src/
│       ├── components/     Header, FilterBar, ProductCard, ProductForm, ...
│       ├── pages/          ProductsPage, LoginPage, RegisterPage, ...
│       ├── api.js          one helper for all API calls
│       ├── constants.js    aisles, units, sort options
│       └── styles.css
└── server/                 Express API
    └── src/
        ├── models/         User.js, Product.js (Mongoose schemas)
        ├── routes/         auth.js, products.js
        ├── middleware/     requireAuth.js, errorHandler.js
        ├── data/           seedData.js (starter products)
        ├── app.js          middleware + routes
        └── index.js        connects to MongoDB and starts the server
```

## Run it on your computer

You need **Node.js 20.19+ or 22.12+**.

### Quick test (no database account needed)

Uses a temporary MongoDB in memory. The first run downloads MongoDB 4.4 (~280 MB) once. Data is lost when you stop it.

```bash
# terminal 1
cd server
npm install
npm run dev:memory

# terminal 2
cd client
npm install
npm run dev
```

Open http://localhost:5173 — local test account: `demo_store` / `demo12345` (only for this temporary database).

### With your MongoDB Atlas database

```bash
cd server
copy .env.example .env      # (Mac/Linux: cp .env.example .env) then put your real values in .env
npm install
npm run seed                # adds the starter products (only if the database is empty)
npm run dev
```

Then start the client the same way (`cd client`, `npm install`, `npm run dev`).

## Environment variables

**server/.env**

| Name | What it is |
| --- | --- |
| `MONGODB_URI` | MongoDB Atlas connection string |
| `SESSION_SECRET` | Long random text used to sign the session cookie |
| `CLIENT_URL` | Address of the React site, e.g. `https://shelftag.onrender.com` (no `/` at the end) |
| `NODE_ENV` | `production` on Render, `development` locally |
| `SEED_PASSWORD` | Password of the `demo_store` user created by `npm run seed` (choose your own) |
| `PORT` | Set automatically by Render (defaults to 4000 locally) |

**client/.env** (optional, public — no secrets)

| Name | What it is |
| --- | --- |
| `VITE_API_URL` | Leave empty when Render rewrites `/api/*` to the API. Otherwise the API address. |

## API

| Method | Path | Who | What |
| --- | --- | --- | --- |
| GET | `/api/products` | anyone | all products |
| GET | `/api/products/:id` | anyone | one product |
| POST | `/api/products` | logged in | create (owner = you) |
| PUT | `/api/products/:id` | owner only | update |
| DELETE | `/api/products/:id` | owner only | delete |
| POST | `/api/auth/register` | anyone | create account and log in |
| POST | `/api/auth/login` | anyone | log in |
| POST | `/api/auth/logout` | anyone | log out |
| GET | `/api/auth/me` | anyone | current user or `null` |
| GET | `/api/health` | anyone | health check |

Status codes: `200/201` success, `400` invalid data, `401` not logged in, `403` not the owner, `404` not found, `409` username taken, `500` server error.

## Deployment (Render + MongoDB Atlas)

1. **Atlas:** create a free **M0** cluster, a database user, allow network access from `0.0.0.0/0` (Render's address changes), and copy the connection string. Add `shelftag` after `.net/`.
2. **API — Render Web Service:** root directory `server`, build `npm install`, start `npm start`, instance **Free**. In **Environment** add `MONGODB_URI`, `SESSION_SECRET`, `NODE_ENV=production`. Check `https://YOUR-API.onrender.com/api/health`.
3. **Starter products:** on your PC, put `MONGODB_URI` and `SEED_PASSWORD` in `server/.env`, then `npm run seed`.
4. **Site — Render Static Site:** root directory `client`, build `npm install && npm run build`, publish directory `dist`. Add two **Rewrite** rules, in this order:
   - `/api/*` → `https://YOUR-API.onrender.com/api/*`
   - `/*` → `/index.html`
5. On the API, set `CLIENT_URL` to the site's address and save (it redeploys).

## Deployed URLs

- Site: `https://...onrender.com` *(fill in)*
- API base URL: `https://...onrender.com/api` *(fill in)*

## Demo account

`npm run seed` creates the user **demo_store**, which owns the starter products. Its password is the `SEED_PASSWORD` you chose (not stored in the code).

## Contributions

| Student | Contribution |
| --- | --- |
| Student 1 *(name)* | *(fill in)* |
| Student 2 *(name)* | *(fill in)* |
| Student 3 *(name)* | *(fill in)* |

## AI use

See [AI-USE.md](AI-USE.md).
