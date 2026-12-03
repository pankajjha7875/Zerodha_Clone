const express = require("express");
const User = require("../models/User");
const { protect, adminOnly } = require("../middleware/authMiddleware");

const router = express.Router();
router.use(protect, adminOnly);

router.get("/stats", async (req, res, next) => {
  try {
    const totalUsers = await User.countDocuments();
    res.json({ totalUsers, totalOrders: 0, totalRevenue: 0 }); // replace with real Order data later
  } catch (e) { next(e); }
});

router.get("/users", async (req, res, next) => {
  try {
    const users = await User.find().select("-password").sort({ createdAt: -1 }).limit(100);
    res.json({ users });
  } catch (e) { next(e); }
});

module.exports = router;
