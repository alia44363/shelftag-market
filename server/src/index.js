// Starting point of the server: connect to MongoDB, then start listening.
import mongoose from "mongoose";
import { createApp } from "./app.js";
import { MONGODB_URI, PORT, SESSION_SECRET } from "./config.js";
import { seedDatabase } from "./data/seedData.js";

if (!MONGODB_URI || !SESSION_SECRET) {
  console.error("Missing MONGODB_URI or SESSION_SECRET. Copy .env.example to .env and fill it in.");
  process.exit(1);
}

await mongoose.connect(MONGODB_URI);
console.log("Connected to MongoDB");

// Used by "npm run dev:memory" to fill the empty test database.
if (process.env.SEED_ON_START === "true") {
  await seedDatabase(process.env.SEED_PASSWORD);
}

const app = createApp();

app.listen(PORT, () => {
  console.log(`API running on http://localhost:${PORT}`);
});
