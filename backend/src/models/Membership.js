// backend/src/models/Membership.js
const mongoose = require("mongoose");

const MembershipSchema = new mongoose.Schema({
  membershipNumber: { type: String, required: true, unique: true },
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  startDate: { type: Date, required: true },
  expiryDate: { type: Date, required: true },
  durationMonths: { type: Number, enum: [6, 12, 24], required: true },
  status: {
    type: String,
    enum: ["active", "cancelled", "expired"],
    default: "active",
  },
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model("Membership", MembershipSchema);
