const jwt = require("jsonwebtoken");
const User = require("../models/User");

// Verifies the JWT cookie, then loads the user so that a deleted user or a
// changed role takes effect immediately instead of waiting for the token to expire.
// Sets req.user = { id, role }.
exports.protect = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;
    const bearerToken =
      authHeader && authHeader.startsWith("Bearer ")
        ? authHeader.slice(7).trim()
        : null;
    const token = (req.cookies && req.cookies.token) || bearerToken;
    if (!token) {
      return res.status(401).json({ message: "Not authenticated" });
    }

    let payload;
    try {
      payload = jwt.verify(token, process.env.JWT_SECRET, { algorithms: ["HS256"] });
    } catch {
      return res.status(401).json({ message: "Invalid or expired token" });
    }

    const user = await User.findById(payload.id).select("role");
    if (!user) {
      return res.status(401).json({ message: "User no longer exists" });
    }

    req.user = { id: user._id.toString(), role: user.role };
    next();
  } catch (e) {
    next(e);
  }
};

// Use after protect: router.use(protect, requireRole("admin"))
exports.requireRole = (...roles) => (req, res, next) => {
  if (!req.user) {
    return res.status(401).json({ message: "Not authenticated" });
  }
  if (!roles.includes(req.user.role)) {
    return res.status(403).json({ message: "Forbidden" });
  }
  next();
};

exports.adminOnly = exports.requireRole("admin");