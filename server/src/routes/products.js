// CRUD for products: list, get one, create, update, delete.
import { Router } from "express";
import Product from "../models/Product.js";
import requireAuth from "../middleware/requireAuth.js";

const router = Router();

// The only fields a user may set. "owner" is never taken from the request.
const EDITABLE_FIELDS = ["name", "category", "price", "unit", "stock", "emoji", "description"];

function pickEditableFields(body = {}) {
  const data = {};
  for (const field of EDITABLE_FIELDS) {
    if (body[field] !== undefined) data[field] = body[field];
  }
  return data;
}

// When update/delete finds nothing, tell apart "doesn't exist" (404) and "not yours" (403).
async function sendNotFoundOrForbidden(req, res) {
  const exists = await Product.exists({ _id: req.params.id });
  if (!exists) {
    return res.status(404).json({ message: "Product not found." });
  }
  return res.status(403).json({ message: "You can only change products you added." });
}

// GET /api/products  → all products (anyone can see them)
router.get("/", async (req, res) => {
  const products = await Product.find().populate("owner", "username").sort({ createdAt: -1 });
  res.json(products);
});

// GET /api/products/:id  → one product (used by the Edit page)
router.get("/:id", async (req, res) => {
  const product = await Product.findById(req.params.id).populate("owner", "username");
  if (!product) {
    return res.status(404).json({ message: "Product not found." });
  }
  res.json(product);
});

// POST /api/products  → create (logged-in users only)
router.post("/", requireAuth, async (req, res) => {
  const product = await Product.create({
    ...pickEditableFields(req.body),
    owner: req.session.userId, // the owner is always the logged-in user
  });
  await product.populate("owner", "username");
  res.status(201).json(product);
});

// PUT /api/products/:id  → update (owner only)
// Ownership is checked INSIDE the database query: { _id, owner: me }.
router.put("/:id", requireAuth, async (req, res) => {
  const product = await Product.findOneAndUpdate(
    { _id: req.params.id, owner: req.session.userId },
    pickEditableFields(req.body),
    { returnDocument: "after", runValidators: true }
  ).populate("owner", "username");

  if (!product) {
    return sendNotFoundOrForbidden(req, res);
  }
  res.json(product);
});

// DELETE /api/products/:id  → delete (owner only)
router.delete("/:id", requireAuth, async (req, res) => {
  const product = await Product.findOneAndDelete({
    _id: req.params.id,
    owner: req.session.userId,
  });

  if (!product) {
    return sendNotFoundOrForbidden(req, res);
  }
  res.json({ message: "Product deleted.", id: product._id });
});

export default router;
