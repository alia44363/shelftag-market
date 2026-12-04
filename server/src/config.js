// Every setting that comes from environment variables (.env file or Render) lives here.
import "dotenv/config";

export const isProduction = process.env.NODE_ENV === "production";

export const PORT = process.env.PORT || 4000;
export const MONGODB_URI = process.env.MONGODB_URI;
export const SESSION_SECRET = process.env.SESSION_SECRET;

// The React site's address. Only this site may call the API with cookies (CORS).
export const CLIENT_URL = (process.env.CLIENT_URL || "http://localhost:5173").replace(/\/$/, "");

// Session cookie settings.
// In production the site and the API are on different addresses, so the cookie
// must be "secure" (HTTPS only) and "sameSite: none" to be sent with API requests.
export const SESSION_COOKIE_NAME = "shelftag.sid";
export const sessionCookieOptions = {
  httpOnly: true, // JavaScript in the browser cannot read the cookie
  secure: isProduction,
  sameSite: isProduction ? "none" : "lax",
};
