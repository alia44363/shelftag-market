// Put this before any route that needs a logged-in user.
// If there is no user in the session, stop with 401 (Unauthorized).
export default function requireAuth(req, res, next) {
  if (!req.session.userId) {
    return res.status(401).json({ message: "Please log in first." });
  }
  next();
}
