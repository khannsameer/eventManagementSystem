// backend/routes/auth.js
const express = require("express");
const { body, validationResult } = require("express-validator");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../src/models/User");

const router = express.Router();

// signup
router.post(
  "/signup",
  [
    body("name").notEmpty(),
    body("email").isEmail(),
    body("password").isLength({ min: 6 }),
    body("role").optional().isIn(["admin", "vendor", "user"]),
  ],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty())
      return res.status(400).json({ errors: errors.array() });
    const { name, email, password, role } = req.body;
    try {
      let existing = await User.findOne({ email });
      if (existing)
        return res.status(400).json({ msg: "Email already registered" });
      const salt = await bcrypt.genSalt(10);
      const hashed = await bcrypt.hash(password, salt);
      const user = new User({ name, email, password: hashed, role });
      await user.save();
      res.status(201).json({ msg: "User registered" });
    } catch (err) {
      console.error(err);
      res.status(500).json({ msg: "Server error" });
    }
  }
);

// login
router.post(
  "/login",
  [body("email").isEmail(), body("password").notEmpty()],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty())
      return res.status(400).json({ errors: errors.array() });
    const { email, password } = req.body;
    try {
      const user = await User.findOne({ email });
      if (!user) return res.status(400).json({ msg: "Invalid credentials" });
      const match = await bcrypt.compare(password, user.password);
      if (!match) return res.status(400).json({ msg: "Invalid credentials" });
      const payload = { id: user.id, role: user.role };
      const token = jwt.sign(payload, process.env.JWT_SECRET, {
        expiresIn: process.env.JWT_EXPIRES_IN,
      });
      res
        .cookie("token", token, {
          httpOnly: true,
          secure: process.env.COOKIE_SECURE === "true",
          sameSite: "lax",
          maxAge: 24 * 60 * 60 * 1000,
        })
        .json({
          msg: "Logged in",
          user: { id: user.id, name: user.name, role: user.role },
        });
    } catch (err) {
      console.error(err);
      res.status(500).json({ msg: "Server error" });
    }
  }
);

// me (to fetch current user using cookie)
router.get("/me", async (req, res) => {
  try {
    const token = req.cookies?.token;
    if (!token) return res.status(200).json({ user: null });
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findById(decoded.id).select("-password");
    return res.json({ user });
  } catch (err) {
    return res.json({ user: null });
  }
});

// logout
router.post("/logout", (req, res) => {
  res.clearCookie("token").json({ msg: "Logged out" });
});

module.exports = router;
