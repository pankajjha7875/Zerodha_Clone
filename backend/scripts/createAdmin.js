// Creates the first admin. Admins can never be created through public signup.
require("dotenv").config();
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const User = require("../models/User");

(async () => {
  const { ADMIN_NAME, ADMIN_EMAIL, ADMIN_PASSWORD, MONGO_URL } = process.env;
  if (!ADMIN_EMAIL || !ADMIN_PASSWORD) throw new Error("Set ADMIN_EMAIL and ADMIN_PASSWORD in .env");
  await mongoose.connect(MONGO_URL);
  const email = ADMIN_EMAIL.toLowerCase();
  const existing = await User.findOne({ email });
  if (existing) { existing.role = "admin"; await existing.save(); console.log("Existing user promoted to admin"); }
  else {
    await User.create({ name: ADMIN_NAME || "Admin", email, password: await bcrypt.hash(ADMIN_PASSWORD, 12), role: "admin" });
    console.log("Admin created");
  }
  await mongoose.disconnect();
})().catch((e) => { console.error(e.message); process.exit(1); });
