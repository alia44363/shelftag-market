// Run with: npm run seed
// Fills your real database (MONGODB_URI in .env) with the starter products.
import mongoose from "mongoose";
import { MONGODB_URI } from "./config.js";
import { seedDatabase } from "./data/seedData.js";

if (!MONGODB_URI || !process.env.SEED_PASSWORD) {
  console.error("Missing MONGODB_URI or SEED_PASSWORD. Add both to server/.env first.");
  process.exit(1);
}

await mongoose.connect(MONGODB_URI);
await seedDatabase(process.env.SEED_PASSWORD);
await mongoose.disconnect();
