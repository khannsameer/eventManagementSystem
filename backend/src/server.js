// backend/routes/admin.js
const express = require("express");
const User = require("../models/User");

const router = express.Router();

// ✅ Example route to check admin route works
router.get("/", (req, res) => {
  res.send("Admin route is working 🚀");
});

// ✅ Example route to get all users (only for demonstration)
router.get("/users", async (req, res) => {
  try {
    const users = await User.find().select("-password");
    res.json(users);
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Server error" });
  }
});

module.exports = router;
