const express = require("express");
const rateLimit = require("express-rate-limit");
const { signup, login, logout, me } = require("../controllers/AuthController");
const { protect } = require("../middleware/authMiddleware");

const router = express.Router();
const limiter = rateLimit({ windowMs: 15 * 60 * 1000, max: 50, standardHeaders: true, legacyHeaders: false });

router.post("/signup", limiter, signup);
router.post("/login", limiter, login);
router.post("/logout", logout);
router.get("/me", protect, me);

module.exports = router;
