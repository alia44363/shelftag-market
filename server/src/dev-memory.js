// LOCAL TESTING ONLY: run with "npm run dev:memory".
// Starts a temporary MongoDB inside your computer's memory, so you can try
// the whole site without an Atlas account. All data is lost when you stop it.
import { MongoMemoryServer } from "mongodb-memory-server-core";

// MongoDB 4.4 is the smallest download (~280 MB) that works with this code.
const MONGO_VERSION = process.env.MONGOMS_VERSION || "4.4.29";

console.log(`Starting a temporary MongoDB ${MONGO_VERSION} (the first run downloads it, please wait)...`);
const mongo = await MongoMemoryServer.create({ binary: { version: MONGO_VERSION } });

process.env.MONGODB_URI = mongo.getUri("shelftag");
// These values are for this temporary local database only. Never use them online.
process.env.SESSION_SECRET ||= "local-testing-secret-only";
process.env.SEED_PASSWORD ||= "demo12345";
process.env.SEED_ON_START = "true";

await import("./index.js");
