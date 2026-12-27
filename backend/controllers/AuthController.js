const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/User");

const isProd = process.env.NODE_ENV === "production";

const cookieOptions = {
  httpOnly: true,
  secure: isProd,
  sameSite: isProd ? "none" : "lax",
  maxAge: 24 * 60 * 60 * 1000,
};

// Valid bcrypt hash generated once at startup. Used so login takes the same
// time whether or not the email exists (prevents email enumeration by timing).
const DUMMY_HASH = bcrypt.hashSync("not-a-real-password", 12);

const publicUser = (u) => ({
  id: u._id,
  name: u.name,
  email: u.email,
  role: u.role,
});

const emailOk = (e) => typeof e === "string" && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e);

exports.signup = async (req, res, next) => {
  try {
    const name = typeof req.body.name === "string" ? req.body.name.trim() : "";
    const email = typeof req.body.email === "string" ? req.body.email.trim().toLowerCase() : "";
    const { password } = req.body;

    if (
      !name ||
      !emailOk(email) ||
      typeof password !== "string" ||
      password.length < 8 ||
      password.length > 72 // bcrypt only uses the first 72 bytes
    ) {
      return res.status(400).json({
        message: "Valid name, email and a password of 8-72 characters are required",
      });
    }

    if (await User.findOne({ email })) {
      return res.status(400).json({ message: "Email already registered" });
    }

    const hashed = await bcrypt.hash(password, 12);

    // role is never taken from the request: everyone signs up as "user"
    const user = await User.create({ name, email, password: hashed });

    res.status(201).json({
      message: "Account created successfully",
      user: publicUser(user),
    });
  } catch (e) {
    // Duplicate key from the unique index (covers the race between findOne and create)
    if (e && e.code === 11000) {
      return res.status(400).json({ message: "Email already registered" });
    }
    next(e);
  }
};

exports.login = async (req, res, next) => {
  try {
    const { password } = req.body;
    const email = typeof req.body.email === "string" ? req.body.email.trim().toLowerCase() : "";

    if (!email || typeof password !== "string" || password.length > 72) {
      return res.status(400).json({ message: "Email and password required" });
    }

    // select("+password") keeps this working even if the schema has `select: false` on password
    const user = await User.findOne({ email }).select("+password");

    const ok = await bcrypt.compare(password, user ? user.password : DUMMY_HASH);
    if (!user || !ok) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    const token = jwt.sign(
      { id: user._id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: "1d", algorithm: "HS256" }
    );

    res.cookie("token", token, cookieOptions);
    res.json({ message: "Login successful", user: publicUser(user), token });
  } catch (e) {
    next(e);
  }
};

exports.logout = (req, res) => {
  // clearCookie needs the same options (minus maxAge) the cookie was set with
  const { maxAge, ...clearOpts } = cookieOptions;
  res.clearCookie("token", clearOpts);
  res.json({ message: "Logged out" });
};

// Requires an auth middleware that sets req.user from the cookie JWT
exports.me = async (req, res, next) => {
  try {
    const user = await User.findById(req.user.id);
    if (!user) return res.status(401).json({ message: "User no longer exists" });
    res.json({ user: publicUser(user) });
  } catch (e) {
    next(e);
  }
};