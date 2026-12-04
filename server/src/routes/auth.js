// Register, log in, log out, and "who am I?"
import { Router } from "express";
import bcrypt from "bcryptjs";
import User from "../models/User.js";
import { SESSION_COOKIE_NAME, sessionCookieOptions } from "../config.js";

const router = Router();

// Only these fields are ever sent back. Never the password hash.
function publicUser(user) {
  return { id: user._id.toString(), username: user.username };
}

// Start a fresh session for this user (new id = safer), then save it.
function logUserIn(req, user) {
  return new Promise((resolve, reject) => {
    req.session.regenerate((err) => {
      if (err) return reject(err);
      req.session.userId = user._id.toString();
      req.session.save((saveErr) => (saveErr ? reject(saveErr) : resolve()));
    });
  });
}

// POST /api/auth/register
router.post("/register", async (req, res) => {
  const { username = "", password = "" } = req.body ?? {};
  const cleanUsername = String(username).trim().toLowerCase();

  if (String(password).length < 8 || String(password).length > 72) {
    return res.status(400).json({ message: "Password must be 8–72 characters." });
  }

  const taken = await User.exists({ username: cleanUsername });
  if (taken) {
    return res.status(409).json({ message: "That username is already taken." });
  }

  // Hash the password (10 = how much work bcrypt does; slower = harder to crack).
  const passwordHash = await bcrypt.hash(String(password), 10);
  const user = await User.create({ username: cleanUsername, passwordHash });

  await logUserIn(req, user);
  res.status(201).json({ user: publicUser(user) });
});

// POST /api/auth/login
router.post("/login", async (req, res) => {
  const { username = "", password = "" } = req.body ?? {};

  // We asked for passwordHash with "+passwordHash" because it is hidden by default.
  const user = await User.findOne({ username: String(username).trim().toLowerCase() }).select(
    "+passwordHash"
  );
  const passwordMatches = user ? await bcrypt.compare(String(password), user.passwordHash) : false;

  // Same message for "no user" and "wrong password", so attackers learn nothing.
  if (!passwordMatches) {
    return res.status(401).json({ message: "Wrong username or password." });
  }

  await logUserIn(req, user);
  res.json({ user: publicUser(user) });
});

// POST /api/auth/logout
router.post("/logout", (req, res, next) => {
  req.session.destroy((err) => {
    if (err) return next(err);
    res.clearCookie(SESSION_COOKIE_NAME, sessionCookieOptions);
    res.json({ message: "Logged out." });
  });
});

// GET /api/auth/me  → who is logged in right now (or null)
router.get("/me", async (req, res) => {
  if (!req.session.userId) {
    return res.json({ user: null });
  }
  const user = await User.findById(req.session.userId);
  res.json({ user: user ? publicUser(user) : null });
});

export default router;
