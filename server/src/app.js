// Builds the Express app: middleware first, then routes, then error handling.
import express from "express";
import cors from "cors";
import session from "express-session";
import MongoStore from "connect-mongo";
import mongoose from "mongoose";
import authRoutes from "./routes/auth.js";
import productRoutes from "./routes/products.js";
import errorHandler from "./middleware/errorHandler.js";
import {
  CLIENT_URL,
  SESSION_SECRET,
  SESSION_COOKIE_NAME,
  sessionCookieOptions,
} from "./config.js";

const ONE_WEEK = 1000 * 60 * 60 * 24 * 7;

export function createApp() {
  const app = express();

  // Render sits in front of our server (a proxy). This lets secure cookies work there.
  app.set("trust proxy", 1);

  // Allow the React site to call this API and send its cookie.
  app.use(cors({ origin: CLIENT_URL, credentials: true }));

  // Read JSON bodies (req.body) sent by React.
  app.use(express.json());

  // Sessions: the browser keeps only a cookie with a random id;
  // the session data (who is logged in) is saved in MongoDB.
  app.use(
    session({
      name: SESSION_COOKIE_NAME,
      secret: SESSION_SECRET,
      resave: false,
      saveUninitialized: false,
      store: MongoStore.create({ client: mongoose.connection.getClient() }),
      cookie: { ...sessionCookieOptions, maxAge: ONE_WEEK },
    })
  );

  app.get("/api/health", (req, res) => {
    res.json({ status: "ok" });
  });

  app.use("/api/auth", authRoutes);
  app.use("/api/products", productRoutes);

  // Any other /api address does not exist.
  app.use((req, res) => {
    res.status(404).json({ message: "Route not found." });
  });

  app.use(errorHandler);

  return app;
}
