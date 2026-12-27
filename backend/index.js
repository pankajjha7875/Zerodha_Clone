require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const cookieParser = require("cookie-parser");

const { HoldingsSchema } = require("./schemas/HoldingsSchema");
const { PositionsSchema } = require("./schemas/PositionsSchema");
const { OrdersSchema } = require("./schemas/OrdersSchema");

const HoldingsModel =
  mongoose.models.holding || mongoose.model("holding", HoldingsSchema);
const PositionsModel =
  mongoose.models.position || mongoose.model("position", PositionsSchema);
const OrdersModel =
  mongoose.models.order || mongoose.model("order", OrdersSchema);

const authRoutes = require("./routes/authRoutes");
const adminRoutes = require("./routes/adminRoutes");
const userRoutes = require("./routes/userRoutes");

const PORT = process.env.PORT || 3002;
const MONGO_URL = process.env.MONGO_URL;

const app = express();

// Needed behind Render's proxy for secure cookies
app.set("trust proxy", 1);

const isProd = process.env.NODE_ENV === "production";
const localOriginRegex = /^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/i;

const allowedOrigins = (
  process.env.CLIENT_URL || "http://localhost:3000,http://localhost:3001"
)
  .split(",")
  .map((o) => o.trim().replace(/\/+$/, ""))
  .filter(Boolean);

// Middleware
app.use(express.json());
app.use(cookieParser());
app.use(
  cors({
    origin: (origin, callback) => {
      const normalized = origin ? origin.replace(/\/+$/, "") : "";
      if (
        !origin ||
        allowedOrigins.includes(normalized) ||
        (!isProd && localOriginRegex.test(normalized))
      ) {
        return callback(null, true);
      }
      return callback(new Error(`Not allowed by CORS: ${origin}`));
    },
    credentials: true,
  })
);

// Health check
app.get("/", (req, res) => res.json({ message: "Backend API Running" }));

// Feature routes
app.use("/api/auth", authRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/user", userRoutes);

// Dashboard data
app.get("/allHoldings", async (req, res, next) => {
  try {
    res.json(await HoldingsModel.find({}));
  } catch (err) {
    next(err);
  }
});

app.get("/allPositions", async (req, res, next) => {
  try {
    res.json(await PositionsModel.find({}));
  } catch (err) {
    next(err);
  }
});

app.post("/newOrder", async (req, res, next) => {
  try {
    const { name, qty, price, mode } = req.body;
    await new OrdersModel({ name, qty, price, mode }).save();
    res.send("Order saved!");
  } catch (err) {
    next(err);
  }
});

// Error handler (must come after all routes)
app.use((err, req, res, next) => {
  console.error(err.message || err);
  if (err.message && err.message.startsWith("Not allowed by CORS")) {
    return res.status(403).json({ message: err.message });
  }
  res.status(500).json({ message: "Something went wrong" });
});

// Connect to DB first, then start listening (once)
mongoose
  .connect(MONGO_URL)
  .then(() => {
    console.log("MongoDB connected");
    const server = app.listen(PORT, "0.0.0.0", () =>
      console.log(`Server running on port ${PORT}`)
    );
    server.on("error", (err) => {
      console.error("Server error:", err);
    });
  })
  .catch((err) => {
    console.error("MongoDB connection failed:", err.message);
    process.exit(1);
  });
