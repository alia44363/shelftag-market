// Starting products, so the store is not empty on day one.
// They belong to a demo user. Its password comes from SEED_PASSWORD (never written in the code).
import bcrypt from "bcryptjs";
import User from "../models/User.js";
import Product from "../models/Product.js";

export const DEMO_USERNAME = "demo_store";

const starterProducts = [
  { name: "Bananas", category: "Fruits", price: 1.29, unit: "kg", stock: 40, emoji: "🍌", description: "Sweet and ripe, perfect for breakfast." },
  { name: "Red Apples", category: "Fruits", price: 2.49, unit: "kg", stock: 25, emoji: "🍎", description: "Crunchy red apples, freshly picked." },
  { name: "Tomatoes", category: "Vegetables", price: 1.79, unit: "kg", stock: 30, emoji: "🍅", description: "Juicy tomatoes for salads and cooking." },
  { name: "Carrots", category: "Vegetables", price: 0.99, unit: "kg", stock: 4, emoji: "🥕", description: "Fresh orange carrots." },
  { name: "Fresh Milk", category: "Dairy", price: 1.99, unit: "litre", stock: 24, emoji: "🥛", description: "Full-fat fresh milk, keep cold." },
  { name: "Cheddar Cheese", category: "Dairy", price: 4.5, unit: "pack", stock: 3, emoji: "🧀", description: "Mature cheddar, 400 g pack." },
  { name: "Brown Eggs", category: "Dairy", price: 3.1, unit: "pack", stock: 22, emoji: "🥚", description: "Pack of 12 free-range eggs." },
  { name: "Croissants", category: "Bakery", price: 3.25, unit: "pack", stock: 0, emoji: "🥐", description: "Butter croissants, pack of 4." },
  { name: "White Bread", category: "Bakery", price: 1.15, unit: "piece", stock: 35, emoji: "🍞", description: "Soft sliced bread, baked this morning." },
  { name: "Chicken Breast", category: "Meat", price: 6.99, unit: "kg", stock: 12, emoji: "🍗", description: "Boneless chicken breast." },
  { name: "Orange Juice", category: "Drinks", price: 2.75, unit: "litre", stock: 20, emoji: "🧃", description: "100% orange juice, no sugar added." },
  { name: "Chocolate Bar", category: "Snacks", price: 1.1, unit: "piece", stock: 60, emoji: "🍫", description: "Milk chocolate, 100 g." },
  { name: "Dish Soap", category: "Household", price: 2.2, unit: "piece", stock: 15, emoji: "🧴", description: "Lemon dish soap, 750 ml." },
];

export async function seedDatabase(password) {
  if (!password) {
    throw new Error("SEED_PASSWORD is missing. Add it to server/.env first.");
  }

  let owner = await User.findOne({ username: DEMO_USERNAME });
  if (!owner) {
    owner = await User.create({
      username: DEMO_USERNAME,
      passwordHash: await bcrypt.hash(password, 10),
    });
  }

  const count = await Product.countDocuments();
  if (count > 0) {
    console.log(`Seed skipped: the database already has ${count} products.`);
    return;
  }

  await Product.insertMany(starterProducts.map((product) => ({ ...product, owner: owner._id })));
  console.log(`Seeded ${starterProducts.length} products owned by "${DEMO_USERNAME}".`);
}
