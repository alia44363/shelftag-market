# ShelfTag Market

ShelfTag Market is a supermarket product catalogue built with the MERN stack for the **Web Applications Programming and Engineering** semester project.

The application allows shoppers to browse products displayed as yellow shelf price labels and organized by aisles (categories). Users can search, filter, and sort products. Registered users can add products, while only the user who created a product can edit or delete it.

## Live Deployment

- **Website:** https://shelftag-market-1.onrender.com
- **API base URL:** https://shelftag-market-1.onrender.com/api
- **Health check:** https://shelftag-market-1.onrender.com/api/health

## Features

- Browse supermarket products.
- Search products by name.
- Filter products by aisle/category.
- Sort products by name or price.
- Register, log in, and log out.
- Add new products when logged in.
- Edit and delete only products owned by the logged-in user.
- Display loading, success, empty, and error messages.
- Responsive design for desktop and mobile devices.

## Technologies

| Part | Technology |
|---|---|
| Front end | React, React Router, Vite, CSS |
| Back end | Node.js, Express |
| Database | MongoDB with Mongoose |
| Authentication | express-session, connect-mongo, bcryptjs |
| Hosting | Render |

## Project Structure

```text
shelftag-market/
├── client/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── api.js
│   │   ├── constants.js
│   │   └── styles.css
│   ├── package.json
│   └── package-lock.json
├── server/
│   ├── src/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── middleware/
│   │   ├── data/
│   │   ├── app.js
│   │   └── index.js
│   ├── package.json
│   └── package-lock.json
├── README.md
├── AI-USE.md
└── GUIDE-AR.md
```

## Running the Project Locally

### Requirements

- Node.js 20.19+ or 22.12+
- MongoDB database

### 1. Start the Backend

```bash
cd server
npm install
npm run dev
```

Make sure the required environment variables are configured in `server/.env`.

### 2. Start the Frontend

Open another terminal:

```bash
cd client
npm install
npm run dev
```

Open the local address displayed by Vite, usually:

```text
http://localhost:5173
```

## Environment Variables

The backend uses the following environment variables:

| Variable | Description |
|---|---|
| `MONGODB_URI` | MongoDB connection string |
| `SESSION_SECRET` | Secret used to sign session cookies |
| `CLIENT_URL` | Frontend website URL |
| `NODE_ENV` | Application environment |
| `SEED_PASSWORD` | Password for the demo user created by the seed script |
| `PORT` | Server port; Render provides this automatically |

The frontend may use:

| Variable | Description |
|---|---|
| `VITE_API_URL` | API base URL, if required by the deployment configuration |

**Important:** Real credentials and passwords must never be committed to GitHub. Keep them in environment variables or local `.env` files.

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/products` | Get all products |
| GET | `/api/products/:id` | Get one product |
| POST | `/api/products` | Add a product (login required) |
| PUT | `/api/products/:id` | Update a product (owner only) |
| DELETE | `/api/products/:id` | Delete a product (owner only) |
| POST | `/api/auth/register` | Register a new account |
| POST | `/api/auth/login` | Log in |
| POST | `/api/auth/logout` | Log out |
| GET | `/api/auth/me` | Get the current user |
| GET | `/api/health` | Check API health |

## Security

- User passwords are hashed using bcryptjs.
- Sessions are stored in MongoDB.
- Authentication is required to add products.
- Only the product owner can update or delete that product.
- Sensitive environment variables are not included in the public frontend.

## Deployment

The project is deployed using Render:

- The backend runs as a Render Web Service.
- The frontend runs as a Render Static Site.
- MongoDB is used as the database.

## Demo Account

A demo account can be created using the project's seed script:

```bash
npm run seed
```

The demo username is:

```text
demo_store
```

The password is configured through the `SEED_PASSWORD` environment variable. Do not publish the actual password in this README.

## Project Information

- **Project:** ShelfTag Market
- **Course:** Web Applications Programming and Engineering
- **Student:** علياء العاصم
- **Team size:** 1

## Contribution

The project was developed individually by علياء العاصم.

The work included frontend development, backend development, database integration, authentication, product management, testing, and deployment.

## AI Use

Please refer to [AI-USE.md](AI-USE.md) for information about the use of AI tools during project development.

## Additional Documentation

- [Arabic Project Guide](GUIDE-AR.md)
- [AI Use Declaration](AI-USE.md)
