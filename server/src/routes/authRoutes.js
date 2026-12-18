import { Router } from "express";
import { getMe, guestLogin, login } from "../controllers/authController.js";
import { requireAuth } from "../middleware/authMiddleware.js";

const router = Router();

// Bound failed attempts per client, including requests still being checked.
const attempts = new Map();
function limitSignIn(req, res, next) {
  const key = req.ip;
  const now = Date.now();
  const window = attempts.get(key);
  const bucket = window?.until > now ? window : { count: 0, until: now + 60000 };
  if (bucket.count >= 20) {
    res.set("Retry-After", String(Math.ceil((bucket.until - now) / 1000)));
    return res.status(429).json({ error: "Too many sign-in attempts. Please wait a minute." });
  }
  attempts.set(key, bucket);
  bucket.count++;
  res.once("finish", () => {
    if (res.statusCode < 400) bucket.count--;
  });
  next();
}
setInterval(() => {
  for (const [key, bucket] of attempts) if (bucket.until <= Date.now()) attempts.delete(key);
}, 60000).unref();

router.post("/login", limitSignIn, login);
router.post("/guest-login", limitSignIn, guestLogin);
router.get("/me", requireAuth, getMe);

export default router;
