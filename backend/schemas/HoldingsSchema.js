const { Schema } = require("mongoose");

const HoldingsSchema = new Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  qty: {
    type: Number,
    required: true,
    min: 0
  },
  avg: {
    type: Number,
    required: true,
    min: 0
  },
  price: {
    type: Number,
    required: true,
    min: 0
  },
  net: {
    type: Number,  // Change to Number for profit/loss calculations
    default: 0
  },
  day: {
    type: String,  // Or Date if storing timestamps
    default: () => new Date().toISOString()
  },
  userId: {  // Link holdings to a user
    type: Schema.Types.ObjectId,
    ref: "User",
    required: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
}, { timestamps: true });

module.exports = { HoldingsSchema };