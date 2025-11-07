// backend/src/routes/admin.js
const express = require("express");
const { protect } = require("../middleware/auth");
const { allowRoles } = require("../middleware/roles");
const Membership = require("../models/Membership");
const User = require("../src/models/User");

const router = express.Router();

// Add membership (admin only)
router.post(
  "/membership/add",
  protect,
  allowRoles("admin"),
  async (req, res) => {
    try {
      const { membershipNumber, userId, durationMonths } = req.body;
      if (
        !membershipNumber ||
        !userId ||
        ![6, 12, 24].includes(Number(durationMonths))
      )
        return res.status(400).json({ msg: "Invalid input" });
      const user = await User.findById(userId);
      if (!user) return res.status(404).json({ msg: "User not found" });
      const start = new Date();
      const expiry = new Date(start);
      expiry.setMonth(expiry.getMonth() + Number(durationMonths));
      const membership = new Membership({
        membershipNumber,
        user: user._id,
        startDate: start,
        expiryDate: expiry,
        durationMonths: Number(durationMonths),
      });
      await membership.save();
      user.membership = membership._id;
      await user.save();
      res.status(201).json({ msg: "Membership added", membership });
    } catch (err) {
      console.error(err);
      res.status(500).json({ msg: "Server error" });
    }
  }
);

// Update membership (extend or cancel) admin only
router.put(
  "/membership/update",
  protect,
  allowRoles("admin"),
  async (req, res) => {
    try {
      const { membershipNumber, action, extendMonths } = req.body;
      if (!membershipNumber)
        return res.status(400).json({ msg: "membershipNumber required" });
      const mem = await Membership.findOne({ membershipNumber });
      if (!mem) return res.status(404).json({ msg: "Membership not found" });
      if (action === "cancel") {
        mem.status = "cancelled";
        await mem.save();
        return res.json({ msg: "Membership cancelled", mem });
      } else if (action === "extend") {
        const months = Number(extendMonths) || 6;
        mem.expiryDate.setMonth(mem.expiryDate.getMonth() + months);
        mem.durationMonths += months;
        await mem.save();
        return res.json({ msg: "Membership extended", mem });
      } else {
        return res.status(400).json({ msg: "Invalid action" });
      }
    } catch (err) {
      console.error(err);
      res.status(500).json({ msg: "Server error" });
    }
  }
);

module.exports = router;
