// One place that turns errors into clear JSON answers with the right status code.
// Express knows this is an error handler because it has 4 parameters.
// eslint-disable-next-line no-unused-vars
export default function errorHandler(err, req, res, next) {
  // Mongoose schema rules failed (e.g. missing name, negative price)
  if (err.name === "ValidationError") {
    const message = Object.values(err.errors)
      .map((error) => error.message)
      .join(" ");
    return res.status(400).json({ message });
  }

  // The id in the URL is not a valid MongoDB id
  if (err.name === "CastError") {
    return res.status(400).json({ message: "That id is not valid." });
  }

  // Unique field already used (username)
  if (err.code === 11000) {
    return res.status(409).json({ message: "That username is already taken." });
  }

  // The request body was broken JSON
  if (err.type === "entity.parse.failed") {
    return res.status(400).json({ message: "Request body must be valid JSON." });
  }

  console.error(err);
  res.status(500).json({ message: "Something went wrong on the server." });
}
